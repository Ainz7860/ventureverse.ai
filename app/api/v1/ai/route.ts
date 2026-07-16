import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { aiService, AIAction } from "@/lib/ai";
import { AIError } from "@/lib/ai/errors";

// We validate the incoming request body with Zod
const requestSchema = z.object({
  action: z.enum([
    "decision_analysis",
    "strategy_generation",
    "executive_summary",
    "business_sandbox",
    "decision_tree",
    "why_explanation"
  ]) as z.ZodType<AIAction>,
  data: z.record(z.unknown()), // The specific payload required for the prompt
});

import { decisionAnalysisSchema, strategyGenerationSchema, decisionTreeSchema } from "@/lib/ai/types";

// Since we have multiple generic schemas based on the action,
// we map each action to its specific Zod schema.
const getActionSchema = (action: AIAction) => {
  if (action === "decision_analysis") {
    return decisionAnalysisSchema;
  }
  if (action === "strategy_generation") {
    return strategyGenerationSchema;
  }
  if (action === "decision_tree") {
    return decisionTreeSchema;
  }
  return z.any();
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // 1. Validate Request Shape
    const parsedBody = requestSchema.safeParse(body);
    
    if (!parsedBody.success) {
      return NextResponse.json(
        { error: "Invalid request body", details: parsedBody.error.issues },
        { status: 400 }
      );
    }

    const { action, data } = parsedBody.data;

    // 2. Prepare prompt (a simple stringification for this infrastructure baseline)
    const prompt = JSON.stringify(data);

    // 3. Process via AI Service
    const schema = getActionSchema(action);
    const result = await aiService.processRequest(action, prompt, schema);

    // 4. Return typed response
    return NextResponse.json({ success: true, data: result }, { status: 200 });

  } catch (error) {
    if (error instanceof AIError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.statusCode }
      );
    }

    console.error("Internal API Error in /api/v1/ai", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
