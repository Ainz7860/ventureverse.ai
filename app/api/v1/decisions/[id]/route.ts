import { NextResponse } from "next/server";

type Props = { params: { id: string } };

export async function GET(_request: Request, { params }: Props) {
  return NextResponse.json({ data: { id: params.id }, message: "Phase 2" }, { status: 501 });
}

export async function PATCH(_request: Request, { params }: Props) {
  return NextResponse.json({ data: { id: params.id }, message: "Phase 2" }, { status: 501 });
}
