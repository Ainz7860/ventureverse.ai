import { NextResponse } from "next/server";

type Props = { params: { id: string } };

export async function POST(_request: Request, { params }: Props) {
  return NextResponse.json({ decisionId: params.id, message: "Phase 2" }, { status: 501 });
}
