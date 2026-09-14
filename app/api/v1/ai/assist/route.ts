import { NextResponse } from "next/server";
import { aiService } from "@/lib/ai/service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const { prompt, context, messages } = await req.json();

    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }

    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        try {
          await aiService.chatStream(prompt, context || {}, messages || [], (chunk) => {
            controller.enqueue(encoder.encode(chunk));
          });
          controller.close();
        } catch (error: any) {
          console.error("Stream error:", error);
          // Can't change HTTP status here, but we can send an error message to the client
          // so they don't get an empty message bubble.
          try {
            controller.enqueue(encoder.encode(`\n\n*(The AI Mentor is temporarily unavailable. Please try again later.)*`));
            controller.close();
          } catch {
            // Controller already closed
          }
        }
      }
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        "X-Accel-Buffering": "no",
      }
    });
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
