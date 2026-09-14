import { z } from "zod";

const aiConfigSchema = z.object({
  XKIRO_API_KEY: z.string().optional(),
  XKIRO_BASE_URL: z.string().default("https://api.xkiro.com/v1"),
  XKIRO_DEFAULT_MODEL: z.string().default("vendor/model"),
  
  NVIDIA_API_KEY: z.string().optional(),
  NVIDIA_BASE_URL: z.string().default("https://integrate.api.nvidia.com/v1"),
  NVIDIA_DEFAULT_MODEL: z.string().default("meta/llama-3.1-405b-instruct"),
  
  AI_PROVIDER: z.enum(["auto", "xkiro", "gemini", "groq", "openrouter", "openai", "nvidia", "mock"]).default("auto"),
});

export type AIConfig = z.infer<typeof aiConfigSchema>;

/**
 * Validates and exports the AI configuration.
 */
function getAIConfig(): AIConfig {
  const envConfig = {
    XKIRO_API_KEY: process.env.XKIRO_API_KEY,
    XKIRO_BASE_URL: process.env.XKIRO_BASE_URL || "https://api.xkiro.com/v1",
    XKIRO_DEFAULT_MODEL: process.env.XKIRO_DEFAULT_MODEL || "vendor/model",
    
    NVIDIA_API_KEY: process.env.NVIDIA_API_KEY,
    NVIDIA_BASE_URL: process.env.NVIDIA_BASE_URL || "https://integrate.api.nvidia.com/v1",
    NVIDIA_DEFAULT_MODEL: process.env.NVIDIA_DEFAULT_MODEL || "meta/llama-3.1-405b-instruct",
    
    AI_PROVIDER: process.env.AI_PROVIDER || "auto",
  };

  const parsed = aiConfigSchema.safeParse(envConfig);

  if (!parsed.success) {
    console.warn("⚠️ Invalid AI configuration, falling back to mock provider.");
    return {
      XKIRO_BASE_URL: "https://api.xkiro.com/v1",
      XKIRO_DEFAULT_MODEL: "vendor/model",
      NVIDIA_BASE_URL: "https://integrate.api.nvidia.com/v1",
      NVIDIA_DEFAULT_MODEL: "meta/llama-3.1-405b-instruct",
      AI_PROVIDER: "mock",
    };
  }

  return parsed.data;
}

export const aiConfig = getAIConfig();
