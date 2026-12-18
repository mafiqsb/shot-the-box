import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET() {
  const { data, error } = await supabase
    .from("stb_albums")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const body = await request.json();
  const { names, slug, descriptions, cover_image, images, location, category, featured } = body;
  if (!names || !slug) return NextResponse.json({ error: "names and slug required" }, { status: 400 });

  const { data, error } = await supabase
    .from("stb_albums")
    .insert({ names, slug, descriptions, cover_image, images: images || [], location, category: category || "wedding", featured: featured || false, published: true })
    .select()
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data, { status: 201 });
}
