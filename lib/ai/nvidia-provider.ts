import { AIProvider } from "./types";
import { z } from "zod";
import { aiLogger } from "./logger";
import {
  AIAuthenticationError,
  AINetworkError,
  AIRateLimitError,
  AIProviderError,
} from "./errors";

const NVIDIA_BASE_URL = "https://integrate.api.nvidia.com/v1";

/**
 * NVIDIA NIM provides 38 free API models.
 * We rotate through the best ones for resilience.
 */
const NVIDIA_FREE_MODELS = [
  "meta/llama-3.1-405b-instruct",
  "meta/llama-3.1-70b-instruct",
  "meta/llama-3.1-8b-instruct",
  "meta/llama-3.3-70b-instruct",
  "mistralai/mixtral-8x7b-instruct-v0.1",
  "mistralai/mistral-7b-instruct-v0.3",
  "google/gemma-2-9b-it",
  "deepseek-ai/deepseek-r1",
  "qwen/qwen2.5-72b-instruct",
  "microsoft/phi-3-medium-128k-instruct",
];

export class NvidiaProvider implements AIProvider {
  name = "nvidia" as const;

  private async fetchNvidia(
    messages: any[],
    isJsonObject: boolean = false,
    stream: boolean = false,
    model?: string
  ): Promise<Response> {
    const apiKey = process.env.NVIDIA_API_KEY;
    if (!apiKey) throw new AIAuthenticationError("NVIDIA API Key is missing.");

    const selectedModel = model || process.env.NVIDIA_DEFAULT_MODEL || NVIDIA_FREE_MODELS[0];

    try {
      const response = await fetch(`${NVIDIA_BASE_URL}/chat/completions`, {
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
          max_tokens: 4096,
          stream,
        }),
      });

      if (!response.ok) {
        if (response.status === 401) throw new AIAuthenticationError("Invalid NVIDIA API Key.");
        if (response.status === 429) throw new AIRateLimitError();
        if (response.status >= 500) throw new AINetworkError(`NVIDIA Server Error: ${response.status}`);
        const errorText = await response.text();
        throw new AIProviderError(`NVIDIA Error: ${response.status} - ${errorText}`);
      }

      return response;
    } catch (error) {
      if (error instanceof TypeError) {
        throw new AINetworkError("Network failure connecting to NVIDIA hosted API.");
      }
      throw error;
    }
  }

  async generateText(prompt: string, systemMessage?: string): Promise<string> {
    aiLogger.debug("NvidiaProvider: generateText called");

    for (const model of NVIDIA_FREE_MODELS) {
      try {
        const messages: any[] = [];
        if (systemMessage) messages.push({ role: "system", content: systemMessage });
        messages.push({ role: "user", content: prompt });

        const response = await this.fetchNvidia(messages, false, false, model);
        const data = await response.json();
        return data.choices[0].message.content;
      } catch (err: any) {
        aiLogger.debug(`NVIDIA model ${model} failed, trying next`, { reason: err.message });
      }
    }
    throw new AIProviderError("All NVIDIA models failed.");
  }

  async generateTextStream(
    prompt: string,
    systemMessage?: string,
    onChunk?: (chunk: string) => void
  ): Promise<string> {
    aiLogger.debug("NvidiaProvider: generateTextStream called");
    const messages: any[] = [];
    if (systemMessage) messages.push({ role: "system", content: systemMessage });
    messages.push({ role: "user", content: prompt });

    const response = await this.fetchNvidia(messages, false, true, NVIDIA_FREE_MODELS[0]);
    if (!response.body) throw new AIProviderError("NVIDIA stream response is empty.");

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
              aiLogger.debug("Failed to parse NVIDIA stream chunk", { line: trimmed });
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
    aiLogger.debug("NvidiaProvider: generateObject called");
    const enhancedSystem = `${systemMessage || ""}\n\nYou MUST return your response as a valid JSON object matching the requested schema.`;

    for (const model of NVIDIA_FREE_MODELS) {
      try {
        const messages = [
          { role: "system", content: enhancedSystem },
          { role: "user", content: prompt },
        ];
        const response = await this.fetchNvidia(messages, true, false, model);
        const data = await response.json();
        const rawContent = data.choices[0].message.content;
        return JSON.parse(rawContent) as T;
      } catch (err: any) {
        aiLogger.debug(`NVIDIA model ${model} failed for object, trying next`, { reason: err.message });
      }
    }
    throw new AIProviderError("All NVIDIA models failed for object generation.");
  }
}
