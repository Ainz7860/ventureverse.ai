import { AIProvider } from "./types";
import { z } from "zod";
import { aiLogger } from "./logger";
import { aiConfig } from "./config";
import { 
  AIAuthenticationError, 
  AINetworkError, 
  AIRateLimitError, 
  AIProviderError 
} from "./errors";

export class OpenRouterProvider implements AIProvider {
  name = "openrouter" as const;

  private async fetchOpenRouter(messages: any[], isJsonObject: boolean = false): Promise<string> {
    const apiKey = aiConfig.OPENROUTER_API_KEY;
    if (!apiKey) {
      throw new AIAuthenticationError("OpenRouter API Key is missing.");
    }

    try {
      const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`,
          "HTTP-Referer": process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
          "X-Title": "VentureVerse AI"
        },
        body: JSON.stringify({
          model: aiConfig.AI_MODEL === "gpt-4o" ? "openai/gpt-4o-mini" : aiConfig.AI_MODEL,
          messages,
          response_format: isJsonObject ? { type: "json_object" } : { type: "text" },
          temperature: 0.7,
        }),
      });

      if (!response.ok) {
        if (response.status === 401) throw new AIAuthenticationError("Invalid OpenRouter API Key.");
        if (response.status === 429) throw new AIRateLimitError();
        if (response.status >= 500) throw new AINetworkError(`OpenRouter Server Error: ${response.status}`);
        
        const errorText = await response.text();
        throw new AIProviderError(`OpenRouter Error: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      if (error instanceof TypeError) {
        throw new AINetworkError("Network failure connecting to OpenRouter.");
      }
      throw error;
    }
  }

  async generateText(prompt: string, systemMessage?: string): Promise<string> {
    aiLogger.debug("OpenRouterProvider: generateText called");
    const messages = [];
    if (systemMessage) messages.push({ role: "system", content: systemMessage });
    messages.push({ role: "user", content: prompt });
    return this.fetchOpenRouter(messages, false);
  }

  async generateTextStream(
    prompt: string,
    systemMessage?: string,
    onChunk?: (chunk: string) => void
  ): Promise<string> {
    aiLogger.debug("OpenRouterProvider: generateTextStream called");
    const fullText = await this.generateText(prompt, systemMessage);
    if (onChunk) {
      const words = fullText.split(" ");
      for (const word of words) {
        onChunk(word + " ");
        await new Promise(resolve => setTimeout(resolve, 20));
      }
    }
    return fullText;
  }

  async generateObject<T>(prompt: string, schema: z.ZodSchema<T>, systemMessage?: string): Promise<T> {
    aiLogger.debug("OpenRouterProvider: generateObject called");
    const enhancedSystemMessage = `${systemMessage || ''}\n\nYou MUST return your response as a valid JSON object matching the requested schema.`;
    const messages = [
      { role: "system", content: enhancedSystemMessage },
      { role: "user", content: prompt }
    ];
    const rawContent = await this.fetchOpenRouter(messages, true);
    return JSON.parse(rawContent) as T;
  }
}
