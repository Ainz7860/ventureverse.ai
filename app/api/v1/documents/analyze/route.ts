import { NextRequest, NextResponse } from "next/server";
import { aiService } from "@/lib/ai/service";
import { z } from "zod";

const AnalysisSchema = z.object({
  shortSummary: z.string(),
  detailedSummary: z.string(),
  keyInsights: z.array(z.string()),
  keyRisks: z.array(z.string()),
  keyOpportunities: z.array(z.string()),
  importantNumbers: z.record(z.string(), z.string()),
  actionItems: z.array(z.string()),
  category: z.string(),
  tags: z.array(z.string())
});

export async function POST(req: NextRequest) {
  try {
    const { text, fileName } = await req.json();

    if (!text) {
      return NextResponse.json({ error: "No text provided" }, { status: 400 });
    }

    // Limit text length to prevent token overflow during analysis (e.g., max 15,000 characters)
    const truncatedText = text.substring(0, 15000);

    const prompt = `Analyze the following document named "${fileName}":\n\n${truncatedText}`;

    const analysis = await aiService.processRequest(
      "document_analysis",
      prompt,
      AnalysisSchema
    );

    return NextResponse.json({ analysis });

  } catch (error: any) {
    console.error("Document analysis error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to analyze document" },
      { status: 500 }
    );
  }
}
