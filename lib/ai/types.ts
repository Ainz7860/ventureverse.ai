import { z } from "zod";

/**
 * AI Provider Types
 */
export type AIProviderName = "gemini" | "openrouter" | "openai" | "groq" | "mock" | "auto" | "xkiro" | "nvidia";

/**
 * AI Action Types
 */
export type AIAction = 
  | "decision_analysis"
  | "strategy_generation"
  | "executive_summary"
  | "business_sandbox"
  | "decision_tree"
  | "why_explanation"
  | "mentor_chat"
  | "document_analysis";

/**
 * Common Request Payload
 */
export interface AIRequestPayload {
  action: AIAction;
  data: Record<string, unknown>;
}

/**
 * System Prompt Definition
 */
export interface SystemPrompt {
  id: AIAction;
  name: string;
  template: string;
  version: string;
}

/**
 * Base Provider Interface
 */
export interface AIProvider {
  name: AIProviderName;
  generateText(prompt: string, systemMessage?: string): Promise<string>;
  generateTextStream(
    prompt: string,
    systemMessage?: string,
    onChunk?: (chunk: string) => void
  ): Promise<string>;
  generateObject<T>(prompt: string, schema: z.ZodSchema<T>, systemMessage?: string): Promise<T>;
}

/**
 * AI Response Schemas
 */
export const decisionAnalysisSchema = z.object({
  executiveSummary: z.string(),
  businessUnderstanding: z.string(),
  assumptions: z.array(z.string()),
  opportunities: z.array(z.string()),
  risks: z.array(z.string()),
  keyInsights: z.array(z.string()),
  recommendedFocus: z.array(z.string()),
  confidenceScore: z.number(),
  confidenceReason: z.string(),
  glossary: z.array(z.object({ term: z.string(), definition: z.string() })),
  suggestedNextSteps: z.array(z.string()),
});

export type DecisionAnalysisResponse = z.infer<typeof decisionAnalysisSchema>;

export const strategyGenerationSchema = z.object({
  executiveSummary: z.string(),
  strategies: z.array(
    z.object({
      type: z.enum(["Low Risk", "Balanced", "High Growth"]),
      title: z.string(),
      description: z.string(),
      reasoning: z.string(),
      advantages: z.array(z.string()),
      disadvantages: z.array(z.string()),
      opportunities: z.array(z.object({ opportunity: z.string(), reason: z.string() })),
      risks: z.array(z.object({ risk: z.string(), reason: z.string() })),
      estimatedInvestment: z.string(),
      estimatedTimeline: z.string(),
      expectedOutcome: z.string(),
      why: z.string(),
      businessFactors: z.array(z.string()),
      assumptions: z.array(z.string()),
      confidenceBreakdown: z.array(z.object({ category: z.string(), score: z.number() })),
      overallConfidence: z.number(),
      alternativeView: z.object({ alternative: z.string(), reasonRejected: z.string() }),
      whatWouldChangeMyMind: z.array(z.string()),
      missingInformation: z.array(z.string()),
      nextQuestions: z.array(z.string()),
      decisionScorecard: z.object({
        financialStrength: z.number(),
        risk: z.number(),
        growthPotential: z.number(),
        operationalComplexity: z.number(),
        scalability: z.number(),
        customerImpact: z.number(),
      }),
    })
  ).length(3),
  recommendedStrategy: z.enum(["Low Risk", "Balanced", "High Growth"]),
  recommendationReason: z.string(),
  tradeoffs: z.array(z.string()),
  implementationOrder: z.array(z.string()),
  finalConfidence: z.number(),
});

export type StrategyGenerationResponse = z.infer<typeof strategyGenerationSchema>;

/**
 * AI Decision Tree Schemas
 * Uses z.lazy for recursive node nesting support.
 */
export type AIDecisionTreeNode = {
  id: string;
  title: string;
  description: string;
  reasoning: string;
  confidence: number;
  impact: "low" | "medium" | "high" | "critical";
  risks: string[];
  opportunities: string[];
  assumptions: string[];
  estimatedCost: string;
  estimatedTimeline: string;
  recommendation: string;
  challengeMode: {
    whyItCouldFail: string[];
    alternativeDecisions: string[];
    missingInformation: string[];
    whatWouldChangeRecommendation: string[];
  };
  children: AIDecisionTreeNode[];
};

const challengeModeSchema = z.object({
  whyItCouldFail: z.array(z.string()),
  alternativeDecisions: z.array(z.string()),
  missingInformation: z.array(z.string()),
  whatWouldChangeRecommendation: z.array(z.string()),
});

// z.lazy allows recursive schema definition for unlimited nesting
export const decisionTreeNodeSchema: z.ZodType<AIDecisionTreeNode> = z.lazy(() =>
  z.object({
    id: z.string(),
    title: z.string(),
    description: z.string(),
    reasoning: z.string(),
    confidence: z.number().min(0).max(100),
    impact: z.enum(["low", "medium", "high", "critical"]),
    risks: z.array(z.string()),
    opportunities: z.array(z.string()),
    assumptions: z.array(z.string()),
    estimatedCost: z.string(),
    estimatedTimeline: z.string(),
    recommendation: z.string(),
    challengeMode: challengeModeSchema,
    children: z.array(decisionTreeNodeSchema),
  })
);

export const decisionTreeSchema = z.object({
  decisionTitle: z.string(),
  decisionSummary: z.string(),
  rootNode: decisionTreeNodeSchema,
  overallConfidence: z.number().min(0).max(100),
  generatedAt: z.string(),
});

export type DecisionTreeResponse = z.infer<typeof decisionTreeSchema>;
