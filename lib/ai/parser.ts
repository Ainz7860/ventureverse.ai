import { z } from "zod";
import { AIValidationError } from "./errors";
import { aiLogger } from "./logger";

/**
 * Parses and validates an unknown response against a Zod schema.
 */
export function parseAIResponse<T>(response: unknown, schema: z.ZodSchema<T>): T {
  try {
    // If response is a string, try to parse it as JSON first
    let dataToValidate = response;
    
    if (typeof response === "string") {
      try {
        // Remove potential markdown code blocks if the AI returned them
        const cleaned = response.replace(/^\s*```json/m, '').replace(/```\s*$/m, '').trim();
        dataToValidate = JSON.parse(cleaned);
      } catch (e) {
        aiLogger.error("Failed to parse string as JSON in AI Parser", e);
        throw new AIValidationError("AI response is not valid JSON.");
      }
    }

    const parsed = schema.safeParse(dataToValidate);

    if (!parsed.success) {
      aiLogger.error("AI Response Validation Failed", parsed.error.issues);
      throw new AIValidationError(`Schema validation failed: ${parsed.error.message}`);
    }

    return parsed.data;
  } catch (error) {
    if (error instanceof AIValidationError) {
      throw error;
    }
    aiLogger.error("Unexpected error in AI Parser", error);
    throw new AIValidationError("Unexpected error during AI response parsing.");
  }
}
