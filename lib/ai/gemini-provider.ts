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

export class GeminiProvider implements AIProvider {
  name = "gemini" as const;

  private async fetchGemini(prompt: string, systemMessage: string | undefined, isJsonObject: boolean = false): Promise<string> {
    const apiKey = aiConfig.GEMINI_API_KEY;
    if (!apiKey) {
      throw new AIAuthenticationError("Gemini API Key is missing.");
    }

    const modelName = aiConfig.AI_MODEL === "gpt-4o" ? "gemini-1.5-flash" : (aiConfig.AI_MODEL.includes("gemini") ? aiConfig.AI_MODEL : "gemini-1.5-flash");
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`;

    const body: any = {
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }]
        }
      ],
      generationConfig: {
        temperature: 0.7,
      }
    };

    if (systemMessage) {
      body.systemInstruction = {
        parts: [{ text: systemMessage }]
      };
    }

    if (isJsonObject) {
      body.generationConfig.responseMimeType = "application/json";
    }

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        if (response.status === 400) throw new AIAuthenticationError("Invalid Gemini API Key or Request.");
        if (response.status === 429) throw new AIRateLimitError();
        if (response.status >= 500) throw new AINetworkError(`Gemini Server Error: ${response.status}`);
        
        const errorText = await response.text();
        throw new AIProviderError(`Gemini Error: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      
      if (!data.candidates || data.candidates.length === 0) {
         throw new AIProviderError("Gemini returned empty response");
      }
      return data.candidates[0].content.parts[0].text;
    } catch (error) {
      if (error instanceof TypeError) {
        throw new AINetworkError("Network failure connecting to Gemini.");
      }
      throw error;
    }
  }

  async generateText(prompt: string, systemMessage?: string): Promise<string> {
    aiLogger.debug("GeminiProvider: generateText called");
    return this.fetchGemini(prompt, systemMessage, false);
  }

  async generateTextStream(
    prompt: string,
    systemMessage?: string,
    onChunk?: (chunk: string) => void
  ): Promise<string> {
    aiLogger.debug("GeminiProvider: generateTextStream called");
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
    aiLogger.debug("GeminiProvider: generateObject called");
    const enhancedSystemMessage = `${systemMessage || ''}\n\nYou MUST return your response as a valid JSON object matching the requested schema.`;
    const rawContent = await this.fetchGemini(prompt, enhancedSystemMessage, true);
    return JSON.parse(rawContent) as T;
  }
}
