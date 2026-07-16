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

export class GroqProvider implements AIProvider {
  name = "groq" as const;

  private async fetchGroq(messages: any[], isJsonObject: boolean = false): Promise<string> {
    const apiKey = aiConfig.GROQ_API_KEY;
    if (!apiKey) {
      throw new AIAuthenticationError("Groq API Key is missing.");
    }

    try {
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: aiConfig.AI_MODEL === "gpt-4o" ? "llama-3.1-8b-instant" : aiConfig.AI_MODEL,
          messages,
          response_format: isJsonObject ? { type: "json_object" } : { type: "text" },
          temperature: 0.7,
        }),
      });

      if (!response.ok) {
        if (response.status === 401) throw new AIAuthenticationError("Invalid Groq API Key.");
        if (response.status === 429) throw new AIRateLimitError();
        if (response.status >= 500) throw new AINetworkError(`Groq Server Error: ${response.status}`);
        
        const errorText = await response.text();
        throw new AIProviderError(`Groq Error: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      if (error instanceof TypeError) {
        throw new AINetworkError("Network failure connecting to Groq.");
      }
      throw error;
    }
  }

  async generateText(prompt: string, systemMessage?: string): Promise<string> {
    aiLogger.debug("GroqProvider: generateText called");
    const messages = [];
    if (systemMessage) messages.push({ role: "system", content: systemMessage });
    messages.push({ role: "user", content: prompt });
    return this.fetchGroq(messages, false);
  }

  async generateTextStream(
    prompt: string,
    systemMessage?: string,
    onChunk?: (chunk: string) => void
  ): Promise<string> {
    aiLogger.debug("GroqProvider: generateTextStream called");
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
    aiLogger.debug("GroqProvider: generateObject called");
    const enhancedSystemMessage = `${systemMessage || ''}\n\nYou MUST return your response as a valid JSON object matching the requested schema.`;
    const messages = [
      { role: "system", content: enhancedSystemMessage },
      { role: "user", content: prompt }
    ];
    const rawContent = await this.fetchGroq(messages, true);
    return JSON.parse(rawContent) as T;
  }
}
