import { AIProvider } from "./types";
import { z } from "zod";
import { aiLogger } from "./logger";
import {
  AIAuthenticationError,
  AINetworkError,
  AIRateLimitError,
  AIProviderError,
} from "./errors";

const GROQ_BASE_URL = "https://api.groq.com/openai/v1";

// Groq has super-fast free inference on these models
const GROQ_FREE_MODELS = [
  "llama-3.3-70b-versatile",
  "llama-3.1-8b-instant",
  "gemma2-9b-it",
  "mixtral-8x7b-32768",
];

export class GroqProvider implements AIProvider {
  name = "groq" as const;

  private async fetchGroq(
    messages: any[],
    isJsonObject: boolean = false,
    stream: boolean = false,
    model?: string
  ): Promise<Response> {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) throw new AIAuthenticationError("Groq API Key is missing.");

    const selectedModel = model || process.env.GROQ_DEFAULT_MODEL || GROQ_FREE_MODELS[0];

    try {
      const response = await fetch(`${GROQ_BASE_URL}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: selectedModel,
          messages,
          ...(isJsonObject ? { response_format: { type: "json_object" } } : {}),
          temperature: 0.7,
          stream,
        }),
      });

      if (!response.ok) {
        if (response.status === 401) throw new AIAuthenticationError("Invalid Groq API Key.");
        if (response.status === 429) throw new AIRateLimitError();
        if (response.status >= 500) throw new AINetworkError(`Groq Server Error: ${response.status}`);
        const errorText = await response.text();
        throw new AIProviderError(`Groq Error: ${response.status} - ${errorText}`);
      }

      return response;
    } catch (error) {
      if (error instanceof TypeError) {
        throw new AINetworkError("Network failure connecting to Groq.");
      }
      throw error;
    }
  }

  async generateText(prompt: string, systemMessage?: string): Promise<string> {
    aiLogger.debug("GroqProvider: generateText called");

    for (const model of GROQ_FREE_MODELS) {
      try {
        const messages: any[] = [];
        if (systemMessage) messages.push({ role: "system", content: systemMessage });
        messages.push({ role: "user", content: prompt });

        const response = await this.fetchGroq(messages, false, false, model);
        const data = await response.json();
        return data.choices[0].message.content;
      } catch (err: any) {
        aiLogger.debug(`Groq model ${model} failed, trying next`, { reason: err.message });
      }
    }
    throw new AIProviderError("All Groq models failed.");
  }

  async generateTextStream(
    prompt: string,
    systemMessage?: string,
    onChunk?: (chunk: string) => void
  ): Promise<string> {
    aiLogger.debug("GroqProvider: generateTextStream called");
    const messages: any[] = [];
    if (systemMessage) messages.push({ role: "system", content: systemMessage });
    messages.push({ role: "user", content: prompt });

    const response = await this.fetchGroq(messages, false, true, GROQ_FREE_MODELS[0]);
    if (!response.body) throw new AIProviderError("Groq stream response is empty.");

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
              aiLogger.debug("Failed to parse Groq stream chunk", { line: trimmed });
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
    aiLogger.debug("GroqProvider: generateObject called");
    const enhancedSystem = `${systemMessage || ""}\n\nYou MUST return your response as a valid JSON object matching the requested schema.`;

    for (const model of GROQ_FREE_MODELS) {
      try {
        const messages = [
          { role: "system", content: enhancedSystem },
          { role: "user", content: prompt },
        ];
        const response = await this.fetchGroq(messages, true, false, model);
        const data = await response.json();
        const rawContent = data.choices[0].message.content;
        return JSON.parse(rawContent) as T;
      } catch (err: any) {
        aiLogger.debug(`Groq model ${model} failed for object, trying next`, { reason: err.message });
      }
    }
    throw new AIProviderError("All Groq models failed for object generation.");
  }
}
