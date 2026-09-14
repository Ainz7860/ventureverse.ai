import { AIProvider, AIAction, AIRequestPayload } from "./types";
import { MockProvider } from "./mock";
import { XKiroProvider } from "./xkiro-provider";
import { NvidiaProvider } from "./nvidia-provider";
import { GeminiProvider } from "./gemini-provider";
import { OpenRouterProvider } from "./openrouter-provider";
import { OpenAIProvider } from "./openai-provider";
import { GroqProvider } from "./groq-provider";
import { aiConfig } from "./config";
import { SYSTEM_PROMPTS } from "./prompts";
import { aiLogger } from "./logger";
import { parseAIResponse } from "./parser";
import { AIError, AIProviderError } from "./errors";
import { z } from "zod";
import { buildSystemPrompt } from "./prompt-builder";

const PROVIDER_TIMEOUT_MS = 25_000;

function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error(`${label} timed out after ${ms}ms`));
    }, ms);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        clearTimeout(timer);
        reject(error);
      }
    );
  });
}

class AIService {
  private providers: AIProvider[] = [];

  constructor() {
    this.initializeProviders();
  }

  private initializeProviders() {
    // Priority order: fastest / most capable first, mock last as ultimate fallback.
    
    // 1. xKiro — 40 models (primary gateway)
    if (process.env.XKIRO_API_KEY) {
      this.providers.push(new XKiroProvider());
      console.log("✓ xKiro initialized (40 models)");
    } else {
      console.log("✗ xKiro skipped (missing XKIRO_API_KEY)");
    }

    // 2. Gemini — Google's fastest free model
    if (process.env.GEMINI_API_KEY) {
      this.providers.push(new GeminiProvider());
      console.log("✓ Gemini initialized");
    } else {
      console.log("✗ Gemini skipped (missing GEMINI_API_KEY)");
    }

    // 3. Groq — ultra-fast free inference
    if (process.env.GROQ_API_KEY) {
      this.providers.push(new GroqProvider());
      console.log("✓ Groq initialized (4 free models)");
    } else {
      console.log("✗ Groq skipped (missing GROQ_API_KEY)");
    }

    // 4. OpenRouter — access to 100s of free/paid models
    if (process.env.OPENROUTER_API_KEY) {
      this.providers.push(new OpenRouterProvider());
      console.log("✓ OpenRouter initialized (5 free models)");
    } else {
      console.log("✗ OpenRouter skipped (missing OPENROUTER_API_KEY)");
    }

    // 5. OpenAI — GPT-4o-mini
    if (process.env.OPENAI_API_KEY) {
      this.providers.push(new OpenAIProvider());
      console.log("✓ OpenAI initialized");
    } else {
      console.log("✗ OpenAI skipped (missing OPENAI_API_KEY)");
    }

    // 6. NVIDIA NIM — 38 free models
    if (process.env.NVIDIA_API_KEY) {
      this.providers.push(new NvidiaProvider());
      console.log("✓ NVIDIA NIM initialized (10 free models)");
    } else {
      console.log("✗ NVIDIA skipped (missing NVIDIA_API_KEY)");
    }
    
    // Always add Mock as ultimate fallback
    if (aiConfig.AI_PROVIDER === "mock") {
      this.providers = [new MockProvider()];
      console.log("✓ MockProvider explicitly initialized");
    } else {
      this.providers.push(new MockProvider());
      console.log("✓ MockProvider initialized (ultimate fallback)");
    }

    aiLogger.info(`AI Router ready with ${this.providers.length} providers: ${this.providers.map(p => p.name).join(" → ")}`);
  }

  /**
   * Generates a structured response based on the requested action.
   */
  async processRequest<T>(
    action: AIAction,
    prompt: string,
    schema: z.ZodSchema<T>
  ): Promise<T> {
    const systemPrompt = SYSTEM_PROMPTS[action];
    if (!systemPrompt) {
      throw new AIError(`System prompt for action '${action}' not found.`, 400);
    }

    let lastError: any = null;
    let retryCount = 0;

    for (let i = 0; i < this.providers.length; i++) {
      const provider = this.providers[i];
      aiLogger.info(`Provider selected for Request: ${action}`, { 
        provider: provider.name,
        retryCount
      });
      
      try {
        const rawResponse = await provider.generateObject<unknown>(
          prompt,
          schema,
          systemPrompt.template
        );

        const validatedData = parseAIResponse(rawResponse, schema);
        aiLogger.info(`Successfully processed AI Request: ${action} via ${provider.name}`);
        return validatedData;
      } catch (error: any) {
        aiLogger.warn(`Provider failed`, { 
          provider: provider.name, 
          action,
          reason: error.message || "Unknown error",
          retryCount
        });
        lastError = error;
        retryCount++;
        
        if (i < this.providers.length - 1) {
          aiLogger.info(`Fallback selected`, { 
            nextProvider: this.providers[i + 1].name 
          });
        }
      }
    }
    throw new AIError(`All AI providers failed. Last error: ${lastError?.message || "Unknown"}`, 500);
  }

  /**
   * Allows fetching raw text from AI.
   */
  async generateRawText(prompt: string, systemMessage?: string): Promise<string> {
    let lastError: any = null;
    let retryCount = 0;

    for (let i = 0; i < this.providers.length; i++) {
      const provider = this.providers[i];
      aiLogger.info(`Provider selected for raw text generation`, { 
        provider: provider.name, 
        retryCount 
      });
      try {
        const result = await provider.generateText(prompt, systemMessage);
        aiLogger.info(`Successfully generated raw text via ${provider.name}`);
        return result;
      } catch (error: any) {
        aiLogger.warn(`Provider failed`, { 
          provider: provider.name, 
          reason: error.message || "Unknown error",
          retryCount
        });
        lastError = error;
        retryCount++;
        
        if (i < this.providers.length - 1) {
          aiLogger.info(`Fallback selected`, { 
            nextProvider: this.providers[i + 1].name 
          });
        }
      }
    }
    throw new AIError(`All AI providers failed. Last error: ${lastError?.message || "Unknown"}`, 500);
  }

  /**
   * Streams chat text from the AI.
   */
  async chatStream(
    prompt: string,
    context: Record<string, any>,
    messages: {role: string, content: string}[],
    onChunk?: (chunk: string) => void
  ): Promise<string> {
    const action: AIAction = "mentor_chat";
    aiLogger.info(`Processing AI Chat Stream`, { context });
    
    const systemPrompt = SYSTEM_PROMPTS[action]?.template || "You are a helpful business mentor. Answer concisely and use Markdown formatting.";
    
    const isPreview = prompt.includes("[PREVIEW_ONLY]");
    const cleanPrompt = prompt.replace("[PREVIEW_ONLY]", "").trim();
    
    // Format conversation history to fit within a standard LLM system message
    const formattedHistory = isPreview ? "" : messages
      .slice(-10) // Keep only the last 10 messages for context window safety
      .map(m => `${m.role === 'user' ? 'User' : 'Mentor'}: ${m.content}`)
      .join('\n\n');

    const enhancedSystemMessage = buildSystemPrompt({
      baseSystemPrompt: systemPrompt,
      mentorId: context.activeMentorId || "tony-stark",
      trustLevel: context.trustLevel || 50,
      personalityOverrides: context.personalityOverrides || {},
      businessContext: context.decisionData || context,
      mentorMemory: context.mentorMemory || [],
      sessionMemory: context.sessionMemory || [],
      isPreview
    }) + (!isPreview && formattedHistory ? `\n\n## Conversation History (Last 10 messages):\n${formattedHistory}` : "");

    // Re-assign prompt to cleanPrompt to remove the tag
    prompt = cleanPrompt;

    let lastError: any = null;
    let retryCount = 0;

    for (let i = 0; i < this.providers.length; i++) {
      const provider = this.providers[i];
      aiLogger.info(`Provider selected for Chat Stream`, { 
        provider: provider.name, 
        retryCount 
      });
      
      try {
        if (provider.generateTextStream) {
          const result = await withTimeout(
            provider.generateTextStream(prompt, enhancedSystemMessage, onChunk),
            PROVIDER_TIMEOUT_MS,
            provider.name
          );
          if (result && result.trim()) {
            aiLogger.info(`Successfully finished Chat Stream via ${provider.name}`);
            return result;
          }
          throw new AIError(`${provider.name} returned an empty stream.`, 502);
        } else {
          const full = await withTimeout(
            provider.generateText(prompt, enhancedSystemMessage),
            PROVIDER_TIMEOUT_MS,
            provider.name
          );
          if (onChunk) onChunk(full);
          aiLogger.info(`Successfully finished Chat Request via ${provider.name}`);
          return full;
        }
      } catch (error: any) {
        aiLogger.warn(`Provider failed`, { 
          provider: provider.name, 
          reason: error.message || "Unknown error",
          retryCount
        });
        lastError = error;
        retryCount++;
        
        if (i < this.providers.length - 1) {
          aiLogger.info(`Fallback selected`, { 
            nextProvider: this.providers[i + 1].name 
          });
        }
      }
    }

    throw new AIError(`All AI providers failed for stream. Last error: ${lastError?.message || "Unknown"}`, 500);
  }
}

// Export a singleton instance
export const aiService = new AIService();
