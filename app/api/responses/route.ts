import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const required = ["lesson_slug", "block_type", "answer_type", "answer_value"];

    for (const field of required) {
      if (!body[field]) {
        return NextResponse.json(
          { error: `Missing field: ${field}` },
          { status: 400 }
        );
      }
    }

    const { error } = await supabase.from("responses").insert([
      {
        lesson_slug: body.lesson_slug,
        block_type: body.block_type,
        category: body.category ?? null,
        answer_type: body.answer_type,
        answer_value: body.answer_value,
      },
    ]);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}