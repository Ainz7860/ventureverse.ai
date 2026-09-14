import { AIProvider } from "./types";
import { z } from "zod";
import { aiLogger } from "./logger";
import {
  AIAuthenticationError,
  AINetworkError,
  AIRateLimitError,
  AIProviderError,
} from "./errors";

const OPENROUTER_BASE_URL = "https://openrouter.ai/api/v1";

// OpenRouter gives access to hundreds of free and paid models.
// We cycle through free text/chat ones for maximum resilience.
// Image/video models (FLUX, Recraft, Muse, Wan) are excluded - not usable for chat.
const FREE_MODELS = [
  "google/gemini-2.0-flash-exp:free",
  "meta-llama/llama-3.3-70b-instruct:free",
  "deepseek/deepseek-r1:free",
  "microsoft/phi-4-reasoning:free",
  "qwen/qwen3-235b-a22b:free",
  "ling/ling-3.0-flash-vl:free",
  "nex/nex-n2.5-mini:free",
  "nex/nex-n2.5-pro:free",
  "ling/ling-3.0-flash-sante:free",
  "ling/ling-3.0-flash-fin:free",
];

export class OpenRouterProvider implements AIProvider {
  name = "openrouter" as const;

  private async fetchOpenRouter(
    messages: any[],
    isJsonObject: boolean = false,
    stream: boolean = false,
    model?: string
  ): Promise<Response> {
    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) throw new AIAuthenticationError("OpenRouter API Key is missing.");

    const selectedModel = model || process.env.OPENROUTER_DEFAULT_MODEL || FREE_MODELS[0];

    try {
      const response = await fetch(`${OPENROUTER_BASE_URL}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
          "HTTP-Referer": process.env.NEXT_PUBLIC_APP_URL || "https://ventureverse.ai",
          "X-Title": "VentureVerse AI",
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
        if (response.status === 401) throw new AIAuthenticationError("Invalid OpenRouter API Key.");
        if (response.status === 429) throw new AIRateLimitError();
        if (response.status >= 500) throw new AINetworkError(`OpenRouter Server Error: ${response.status}`);
        const errorText = await response.text();
        throw new AIProviderError(`OpenRouter Error: ${response.status} - ${errorText}`);
      }

      return response;
    } catch (error) {
      if (error instanceof TypeError) {
        throw new AINetworkError("Network failure connecting to OpenRouter.");
      }
      throw error;
    }
  }

  async generateText(prompt: string, systemMessage?: string): Promise<string> {
    aiLogger.debug("OpenRouterProvider: generateText called");

    // Try each free model in sequence
    for (const model of FREE_MODELS) {
      try {
        const messages: any[] = [];
        if (systemMessage) messages.push({ role: "system", content: systemMessage });
        messages.push({ role: "user", content: prompt });

        const response = await this.fetchOpenRouter(messages, false, false, model);
        const data = await response.json();
        return data.choices[0].message.content;
      } catch (err: any) {
        aiLogger.debug(`OpenRouter model ${model} failed, trying next`, { reason: err.message });
      }
    }
    throw new AIProviderError("All OpenRouter free models failed.");
  }

  async generateTextStream(
    prompt: string,
    systemMessage?: string,
    onChunk?: (chunk: string) => void
  ): Promise<string> {
    aiLogger.debug("OpenRouterProvider: generateTextStream called");
    const messages: any[] = [];
    if (systemMessage) messages.push({ role: "system", content: systemMessage });
    messages.push({ role: "user", content: prompt });

    const response = await this.fetchOpenRouter(messages, false, true, FREE_MODELS[0]);
    if (!response.body) throw new AIProviderError("OpenRouter stream response is empty.");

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
              aiLogger.debug("Failed to parse OpenRouter stream chunk", { line: trimmed });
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
    aiLogger.debug("OpenRouterProvider: generateObject called");
    const enhancedSystem = `${systemMessage || ""}\n\nYou MUST return your response as a valid JSON object matching the requested schema.`;

    for (const model of FREE_MODELS) {
      try {
        const messages = [
          { role: "system", content: enhancedSystem },
          { role: "user", content: prompt },
        ];
        const response = await this.fetchOpenRouter(messages, true, false, model);
        const data = await response.json();
        const rawContent = data.choices[0].message.content;
        return JSON.parse(rawContent) as T;
      } catch (err: any) {
        aiLogger.debug(`OpenRouter model ${model} failed for object, trying next`, { reason: err.message });
      }
    }
    throw new AIProviderError("All OpenRouter free models failed for object generation.");
  }
}
