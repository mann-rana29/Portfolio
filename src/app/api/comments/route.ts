import { NextRequest, NextResponse } from "next/server";
import { getSupabaseClient } from "@/lib/supabase";

interface CommentRow {
  name: string;
  content: string;
  created_at: string;
}

const memoryComments = new Map<string, CommentRow[]>();

export async function GET(request: NextRequest) {
  const pageId = request.nextUrl.searchParams.get("page_id");

  if (!pageId) {
    return NextResponse.json({ error: "page_id is required" }, { status: 400 });
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return NextResponse.json(memoryComments.get(pageId) ?? []);
  }

  const { data, error } = await supabase
    .from("comments")
    .select("name, content, created_at")
    .eq("page_id", pageId)
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data ?? []);
}

export async function POST(request: NextRequest) {
  const pageId = request.nextUrl.searchParams.get("page_id");

  if (!pageId) {
    return NextResponse.json({ error: "page_id is required" }, { status: 400 });
  }

  let body: { name?: string; content?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const content = body.content?.trim() ?? "";
  if (!content) {
    return NextResponse.json({ error: "Content is required" }, { status: 400 });
  }

  const name = body.name?.trim() || "Anonymous";
  const supabase = getSupabaseClient();

  if (!supabase) {
    const existing = memoryComments.get(pageId) ?? [];
    const created: CommentRow = {
      name,
      content,
      created_at: new Date().toISOString(),
    };
    memoryComments.set(pageId, [created, ...existing]);
    return NextResponse.json(created, { status: 201 });
  }

  const { data, error } = await supabase
    .from("comments")
    .insert([{ page_id: pageId, name, content }])
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data, { status: 201 });
}
