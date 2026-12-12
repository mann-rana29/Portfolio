import { NextRequest, NextResponse } from "next/server";
import { getSupabaseClient } from "@/lib/supabase";

const memoryLikes = new Map<string, number>();

export async function GET(request: NextRequest) {
  const pageId = request.nextUrl.searchParams.get("page_id");

  if (!pageId) {
    return NextResponse.json({ error: "page_id is required" }, { status: 400 });
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ count: memoryLikes.get(pageId) ?? 0, fallback: true });
  }

  const { data, error } = await supabase
    .from("likes")
    .select("count")
    .eq("page_id", pageId)
    .single();

  if (error && error.code !== "PGRST116") {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ count: data ? data.count : 0 });
}

export async function POST(request: NextRequest) {
  const pageId = request.nextUrl.searchParams.get("page_id");
  const action = request.nextUrl.searchParams.get("action") || "like";

  if (!pageId) {
    return NextResponse.json({ error: "page_id is required" }, { status: 400 });
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    const current = memoryLikes.get(pageId) ?? 0;
    const nextCount = action === "unlike" ? Math.max(0, current - 1) : current + 1;
    memoryLikes.set(pageId, nextCount);
    return NextResponse.json({ count: nextCount, fallback: true });
  }

  const { data: existingData } = await supabase
    .from("likes")
    .select("count")
    .eq("page_id", pageId)
    .single();

  if (existingData) {
    let newCount = existingData.count;
    if (action === "like") {
      newCount += 1;
    } else if (action === "unlike") {
      newCount = Math.max(0, newCount - 1);
    }

    const { data, error } = await supabase
      .from("likes")
      .update({ count: newCount })
      .eq("page_id", pageId)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ count: data.count });
  }

  const initialCount = action === "like" ? 1 : 0;
  const { data, error } = await supabase
    .from("likes")
    .insert([{ page_id: pageId, count: initialCount }])
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ count: data.count });
}
