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

export class NvidiaProvider implements AIProvider {
  name = "nvidia" as const;

  private async fetchNvidia(messages: any[], isJsonObject: boolean = false, stream: boolean = false): Promise<Response> {
    const apiKey = aiConfig.NVIDIA_API_KEY;
    const baseUrl = aiConfig.NVIDIA_BASE_URL || "https://integrate.api.nvidia.com/v1";
    
    if (!apiKey) {
      throw new AIAuthenticationError("NVIDIA API Key is missing.");
    }

    try {
      const response = await fetch(`${baseUrl}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: aiConfig.NVIDIA_DEFAULT_MODEL || "meta/llama-3.1-405b-instruct", // default to a known working model
          messages,
          response_format: isJsonObject ? { type: "json_object" } : { type: "text" },
          temperature: 0.7,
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
    
    const messages = [];
    if (systemMessage) {
      messages.push({ role: "system", content: systemMessage });
    }
    messages.push({ role: "user", content: prompt });

    const response = await this.fetchNvidia(messages, false, false);
    const data = await response.json();
    return data.choices[0].message.content;
  }

  async generateTextStream(
    prompt: string,
    systemMessage?: string,
    onChunk?: (chunk: string) => void
  ): Promise<string> {
    aiLogger.debug("NvidiaProvider: generateTextStream called");
    
    const messages = [];
    if (systemMessage) {
      messages.push({ role: "system", content: systemMessage });
    }
    messages.push({ role: "user", content: prompt });

    const response = await this.fetchNvidia(messages, false, true);
    
    if (!response.body) {
      throw new AIProviderError("NVIDIA stream response is empty.");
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
    aiLogger.debug("NvidiaProvider: generateObject called");
    
    const enhancedSystemMessage = `${systemMessage || ''}\n\nYou MUST return your response as a valid JSON object matching the requested schema.`;
    
    const messages = [
      { role: "system", content: enhancedSystemMessage },
      { role: "user", content: prompt }
    ];

    const response = await this.fetchNvidia(messages, true, false);
    const data = await response.json();
    const rawContent = data.choices[0].message.content;
    
    return JSON.parse(rawContent) as T;
  }
}
