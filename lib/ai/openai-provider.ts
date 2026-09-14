import { AIProvider } from "./types";
import { z } from "zod";
import { aiLogger } from "./logger";
import {
  AIAuthenticationError,
  AINetworkError,
  AIRateLimitError,
  AIProviderError,
} from "./errors";

const OPENAI_BASE_URL = "https://api.openai.com/v1";

export class OpenAIProvider implements AIProvider {
  name = "openai" as const;

  private async fetchOpenAI(
    messages: any[],
    isJsonObject: boolean = false,
    stream: boolean = false
  ): Promise<Response> {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) throw new AIAuthenticationError("OpenAI API Key is missing.");

    try {
      const response = await fetch(`${OPENAI_BASE_URL}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: process.env.OPENAI_DEFAULT_MODEL || "gpt-4o-mini",
          messages,
          ...(isJsonObject ? { response_format: { type: "json_object" } } : {}),
          temperature: 0.7,
          stream,
        }),
      });

      if (!response.ok) {
        if (response.status === 401) throw new AIAuthenticationError("Invalid OpenAI API Key.");
        if (response.status === 429) throw new AIRateLimitError();
        if (response.status >= 500) throw new AINetworkError(`OpenAI Server Error: ${response.status}`);
        const errorText = await response.text();
        throw new AIProviderError(`OpenAI Error: ${response.status} - ${errorText}`);
      }

      return response;
    } catch (error) {
      if (error instanceof TypeError) {
        throw new AINetworkError("Network failure connecting to OpenAI.");
      }
      throw error;
    }
  }

  async generateText(prompt: string, systemMessage?: string): Promise<string> {
    aiLogger.debug("OpenAIProvider: generateText called");
    const messages: any[] = [];
    if (systemMessage) messages.push({ role: "system", content: systemMessage });
    messages.push({ role: "user", content: prompt });

    const response = await this.fetchOpenAI(messages, false, false);
    const data = await response.json();
    return data.choices[0].message.content;
  }

  async generateTextStream(
    prompt: string,
    systemMessage?: string,
    onChunk?: (chunk: string) => void
  ): Promise<string> {
    aiLogger.debug("OpenAIProvider: generateTextStream called");
    const messages: any[] = [];
    if (systemMessage) messages.push({ role: "system", content: systemMessage });
    messages.push({ role: "user", content: prompt });

    const response = await this.fetchOpenAI(messages, false, true);
    if (!response.body) throw new AIProviderError("OpenAI stream response is empty.");

    const reader = response.body.getReader();
    const decoder = new TextDecoder("utf-8");
    let fullText = "";
    let buffer = "";

    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          const trimmed = line.trim();
          if (trimmed.startsWith("data: ") && trimmed !== "data: [DONE]") {
            try {
              const parsed = JSON.parse(trimmed.slice(6));
              const content = parsed.choices?.[0]?.delta?.content || "";
              if (content) {
                fullText += content;
                if (onChunk) onChunk(content);
              }
            } catch (e) {
              aiLogger.debug("Failed to parse OpenAI stream chunk", { line: trimmed });
            }
          }
        }
      }
    } finally {
      reader.releaseLock();
    }

    return fullText;
  }

  async generateObject<T>(prompt: string, schema: z.ZodSchema<T>, systemMessage?: string): Promise<T> {
    aiLogger.debug("OpenAIProvider: generateObject called");
    const enhancedSystem = `${systemMessage || ""}\n\nYou MUST return your response as a valid JSON object matching the requested schema.`;
    const messages = [
      { role: "system", content: enhancedSystem },
      { role: "user", content: prompt },
    ];

    const response = await this.fetchOpenAI(messages, true, false);
    const data = await response.json();
    const rawContent = data.choices[0].message.content;
    return JSON.parse(rawContent) as T;
  }
}
