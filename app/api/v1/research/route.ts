import { NextResponse } from "next/server";
import { researchService } from "@/lib/research/service";
import { ResearchCategory } from "@/lib/research/types";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { query, category = "web" } = body as { query: string; category?: ResearchCategory };

    if (!query) {
      return NextResponse.json({ error: "Query is required" }, { status: 400 });
    }

    const result = await researchService.search(query, category);

    return NextResponse.json({ result });
  } catch (error: any) {
    console.error("[Research API Error]:", error);
    return NextResponse.json(
      { error: error.message || "Failed to perform research" },
      { status: 500 }
    );
  }
}
