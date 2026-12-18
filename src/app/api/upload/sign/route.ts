import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

const VIDEO_EXT = new Set(["mp4", "webm", "mov", "m4v"]);
const IMAGE_EXT = new Set(["jpg", "jpeg", "png", "webp", "gif"]);

export async function POST(request: Request) {
  try {
    const { filename, contentType } = await request.json();
    if (!filename || !contentType) {
      return NextResponse.json({ error: "filename and contentType required" }, { status: 400 });
    }

    const ext = (filename.split(".").pop() || "bin").toLowerCase();
    if (!VIDEO_EXT.has(ext) && !IMAGE_EXT.has(ext)) {
      return NextResponse.json({ error: "Unsupported file type" }, { status: 400 });
    }

    const path = `stb/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

    const { data, error } = await supabase.storage
      .from("uploads")
      .createSignedUploadUrl(path);
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    const { data: pub } = supabase.storage.from("uploads").getPublicUrl(path);
    return NextResponse.json({
      signedUrl: data.signedUrl,
      path: data.path,
      token: data.token,
      publicUrl: pub.publicUrl,
    });
  } catch (err) {
    console.error("Sign upload error:", err);
    return NextResponse.json({ error: "Failed to sign upload" }, { status: 500 });
  }
}
