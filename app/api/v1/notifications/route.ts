import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ data: [], message: "Phase 2" }, { status: 501 });
}
