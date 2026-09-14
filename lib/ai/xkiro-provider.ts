import { AIProvider } from "./types";
import { z } from "zod";
import { aiLogger } from "./logger";
import {
  AIAuthenticationError,
  AINetworkError,
  AIRateLimitError,
  AIProviderError,
} from "./errors";

const XKIRO_BASE_URL = "https://api.xkiro.com/v1";

/**
 * xKiro free models (updated Sep 2026).
 * Model IDs must match xKiro's API slug exactly.
 */
const XKIRO_MODELS = [
  "mistral-large-3",
  "mistral-medium-3.5",
  "mistral-small-4",
  "codestral",
  "devstral-2",
  "ministral-3-14b",
  "ministral-3-8b",
  "ministral-3-3b",
  "sensenova-6.8-flash-lite",
  "sensenova-6.7-flash-lite",
  "gpt-5.3-codex-spark",
];

export class XKiroProvider implements AIProvider {
  name = "xkiro" as const;

  private async fetchXKiro(
    messages: any[],
    isJsonObject: boolean = false,
    stream: boolean = false,
    model?: string
  ): Promise<Response> {
    const apiKey = process.env.XKIRO_API_KEY;
    if (!apiKey) throw new AIAuthenticationError("xKiro API Key is missing.");

    const selectedModel = model || process.env.XKIRO_DEFAULT_MODEL || XKIRO_MODELS[0];

    try {
      const response = await fetch(`${XKIRO_BASE_URL}/chat/completions`, {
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
        if (response.status === 401) throw new AIAuthenticationError("Invalid xKiro API Key.");
        if (response.status === 429) throw new AIRateLimitError();
        if (response.status >= 500) throw new AINetworkError(`xKiro Server Error: ${response.status}`);
        const errorText = await response.text();
        throw new AIProviderError(`xKiro Error: ${response.status} - ${errorText}`);
      }

      return response;
    } catch (error) {
      if (error instanceof TypeError) {
        throw new AINetworkError("Network failure connecting to xKiro.");
      }
      throw error;
    }
  }

  async generateText(prompt: string, systemMessage?: string): Promise<string> {
    aiLogger.debug("XKiroProvider: generateText called");

    for (const model of XKIRO_MODELS) {
      try {
        const messages: any[] = [];
        if (systemMessage) messages.push({ role: "system", content: systemMessage });
        messages.push({ role: "user", content: prompt });

        const response = await this.fetchXKiro(messages, false, false, model);
        const data = await response.json();
        return data.choices[0].message.content;
      } catch (err: any) {
        aiLogger.debug(`xKiro model ${model} failed, trying next`, { reason: err.message });
      }
    }
    throw new AIProviderError("All xKiro models failed.");
  }

  async generateTextStream(
    prompt: string,
    systemMessage?: string,
    onChunk?: (chunk: string) => void
  ): Promise<string> {
    aiLogger.debug("XKiroProvider: generateTextStream called");
    const messages: any[] = [];
    if (systemMessage) messages.push({ role: "system", content: systemMessage });
    messages.push({ role: "user", content: prompt });

    const response = await this.fetchXKiro(messages, false, true, XKIRO_MODELS[0]);
    if (!response.body) throw new AIProviderError("xKiro stream response is empty.");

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
              aiLogger.debug("Failed to parse xKiro stream chunk", { line: trimmed });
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
    aiLogger.debug("XKiroProvider: generateObject called");
    const enhancedSystem = `${systemMessage || ""}\n\nYou MUST return your response as a valid JSON object matching the requested schema.`;

    for (const model of XKIRO_MODELS) {
      try {
        const messages = [
          { role: "system", content: enhancedSystem },
          { role: "user", content: prompt },
        ];
        const response = await this.fetchXKiro(messages, true, false, model);
        const data = await response.json();
        const rawContent = data.choices[0].message.content;
        return JSON.parse(rawContent) as T;
      } catch (err: any) {
        aiLogger.debug(`xKiro model ${model} failed for object, trying next`, { reason: err.message });
      }
    }
    throw new AIProviderError("All xKiro models failed for object generation.");
  }
}
