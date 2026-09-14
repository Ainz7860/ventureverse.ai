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

export class XKiroProvider implements AIProvider {
  name = "xkiro" as const;

  private async fetchXKiro(messages: any[], isJsonObject: boolean = false, stream: boolean = false): Promise<Response> {
    const apiKey = aiConfig.XKIRO_API_KEY;
    const baseUrl = aiConfig.XKIRO_BASE_URL || "https://api.xkiro.com/v1";
    
    if (!apiKey) {
      throw new AIAuthenticationError("xKiro API Key is missing.");
    }

    try {
      const response = await fetch(`${baseUrl}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: aiConfig.XKIRO_DEFAULT_MODEL || "vendor/model",
          messages,
          response_format: isJsonObject ? { type: "json_object" } : { type: "text" },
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
    
    const messages = [];
    if (systemMessage) {
      messages.push({ role: "system", content: systemMessage });
    }
    messages.push({ role: "user", content: prompt });

    const response = await this.fetchXKiro(messages, false, false);
    const data = await response.json();
    return data.choices[0].message.content;
  }

  async generateTextStream(
    prompt: string,
    systemMessage?: string,
    onChunk?: (chunk: string) => void
  ): Promise<string> {
    aiLogger.debug("XKiroProvider: generateTextStream called");
    
    const messages = [];
    if (systemMessage) {
      messages.push({ role: "system", content: systemMessage });
    }
    messages.push({ role: "user", content: prompt });

    const response = await this.fetchXKiro(messages, false, true);
    
    if (!response.body) {
      throw new AIProviderError("xKiro stream response is empty.");
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder("utf-8");
    let fullText = "";
    let buffer = "";

    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        
        buffer = lines.pop() || "";
        
        for (const line of lines) {
          const trimmed = line.trim();
          if (trimmed.startsWith('data: ') && trimmed !== 'data: [DONE]') {
            try {
              const parsed = JSON.parse(trimmed.slice(6));
              const content = parsed.choices?.[0]?.delta?.content || "";
              if (content) {
                fullText += content;
                if (onChunk) onChunk(content);
              }
            } catch (e) {
              aiLogger.debug("Failed to parse stream chunk", { error: String(e), line: trimmed });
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
    
    const enhancedSystemMessage = `${systemMessage || ''}\n\nYou MUST return your response as a valid JSON object matching the requested schema.`;
    
    const messages = [
      { role: "system", content: enhancedSystemMessage },
      { role: "user", content: prompt }
    ];

    const response = await this.fetchXKiro(messages, true, false);
    const data = await response.json();
    const rawContent = data.choices[0].message.content;
    
    return JSON.parse(rawContent) as T;
  }
}
