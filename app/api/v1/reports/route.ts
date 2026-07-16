import { NextResponse } from "next/server";
import { generateReport } from "@/lib/reports/generator";
import { ReportGenerationOptions } from "@/lib/reports/types";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { options, contextData } = body as { 
      options: ReportGenerationOptions, 
      contextData: any 
    };

    if (!options || !options.type) {
      return NextResponse.json(
        { error: "Missing report generation options or type" },
        { status: 400 }
      );
    }

    const result = await generateReport(options, contextData);

    return NextResponse.json(result);
  } catch (error: any) {
    console.error("Report Generation Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to generate report" },
      { status: 500 }
    );
  }
}
