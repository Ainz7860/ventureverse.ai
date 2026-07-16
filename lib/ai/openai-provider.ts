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

/**
 * Concrete implementation for OpenAI API.
 */
export class OpenAIProvider implements AIProvider {
  name = "openai" as const;

  private async fetchOpenAI(messages: any[], isJsonObject: boolean = false): Promise<string> {
    const apiKey = aiConfig.OPENAI_API_KEY;
    if (!apiKey) {
      throw new AIAuthenticationError("OpenAI API Key is missing.");
    }

    try {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: aiConfig.AI_MODEL,
          messages,
          response_format: isJsonObject ? { type: "json_object" } : { type: "text" },
          temperature: 0.7,
        }),
      });

      if (!response.ok) {
        if (response.status === 401) throw new AIAuthenticationError("Invalid OpenAI API Key.");
        if (response.status === 429) throw new AIRateLimitError();
        if (response.status >= 500) throw new AINetworkError(`OpenAI Server Error: ${response.status}`);
        
        const errorText = await response.text();
        throw new AIProviderError(`OpenAI Error: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      if (error instanceof TypeError) {
        throw new AINetworkError("Network failure connecting to OpenAI.");
      }
      throw error;
    }
  }

  async generateText(prompt: string, systemMessage?: string): Promise<string> {
    aiLogger.debug("OpenAIProvider: generateText called");
    
    const messages = [];
    if (systemMessage) {
      messages.push({ role: "system", content: systemMessage });
    }
    messages.push({ role: "user", content: prompt });

    return this.fetchOpenAI(messages, false);
  }

  async generateTextStream(
    prompt: string,
    systemMessage?: string,
    onChunk?: (chunk: string) => void
  ): Promise<string> {
    aiLogger.debug("OpenAIProvider: generateTextStream called");
    
    // As a foundational step for streaming, we mock the streaming API behavior
    // If the API supports actual streaming, we can switch to `stream: true` in fetch.
    // We fetch the full response and simulate chunks for UI responsiveness,
    // or directly pass through if we use the stream.
    // For Phase 8A, we will await the full response and yield it as one chunk if we don't have the full streaming parser.
    const fullText = await this.generateText(prompt, systemMessage);
    if (onChunk) {
      // simulate streaming by chunking words (or just return full for now as a fallback)
      const words = fullText.split(" ");
      for (const word of words) {
        onChunk(word + " ");
        // Small delay to simulate streaming effect for the UI
        await new Promise(resolve => setTimeout(resolve, 20));
      }
    }
    return fullText;
  }

  async generateObject<T>(prompt: string, schema: z.ZodSchema<T>, systemMessage?: string): Promise<T> {
    aiLogger.debug("OpenAIProvider: generateObject called");
    
    // We enforce JSON output in the prompt as well
    const enhancedSystemMessage = `${systemMessage || ''}\n\nYou MUST return your response as a valid JSON object matching the requested schema.`;
    
    const messages = [
      { role: "system", content: enhancedSystemMessage },
      { role: "user", content: prompt }
    ];

    const rawResponse = await this.fetchOpenAI(messages, true);
    
    // The parser layer will handle the actual string-to-object validation
    // We just return it as unknown here (or parsed JSON)
    return JSON.parse(rawResponse) as T;
  }
}
