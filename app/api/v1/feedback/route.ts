import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({ message: "Phase 2" }, { status: 501 });
}
