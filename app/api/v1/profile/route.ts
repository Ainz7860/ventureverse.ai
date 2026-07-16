import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ message: "Phase 2" }, { status: 501 });
}

export async function PATCH() {
  return NextResponse.json({ message: "Phase 2" }, { status: 501 });
}
