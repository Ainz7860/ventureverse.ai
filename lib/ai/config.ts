import { z } from "zod";

const aiConfigSchema = z.object({
  OPENAI_API_KEY: z.string().optional(),
  GEMINI_API_KEY: z.string().optional(),
  OPENROUTER_API_KEY: z.string().optional(),
  GROQ_API_KEY: z.string().optional(),
  AI_PROVIDER: z.enum(["auto", "gemini", "openrouter", "openai", "groq", "mock"]).default("auto"),
  AI_MODEL: z.string().default("gpt-4o"),
});

export type AIConfig = z.infer<typeof aiConfigSchema>;

/**
 * Validates and exports the AI configuration.
 * Fallbacks to mock provider if API key is missing and openai was requested.
 */
function getAIConfig(): AIConfig {
  const envConfig = {
    OPENAI_API_KEY: process.env.OPENAI_API_KEY,
    GEMINI_API_KEY: process.env.GEMINI_API_KEY,
    OPENROUTER_API_KEY: process.env.OPENROUTER_API_KEY,
    GROQ_API_KEY: process.env.GROQ_API_KEY,
    AI_PROVIDER: process.env.AI_PROVIDER || "auto",
    AI_MODEL: process.env.AI_MODEL || "gpt-4o",
  };

  const parsed = aiConfigSchema.safeParse(envConfig);

  if (!parsed.success) {
    console.warn("⚠️ Invalid AI configuration, falling back to mock provider.");
    return {
      AI_PROVIDER: "mock",
      AI_MODEL: "mock-model",
    };
  }

  const config = parsed.data;

  // We let the router handle fallback logic.

  return config;
}

export const aiConfig = getAIConfig();
