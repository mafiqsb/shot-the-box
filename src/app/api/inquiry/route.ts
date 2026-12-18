import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { name, phone, email, wedding_date, location, service, message } = body;

    if (!name || !phone) {
      return NextResponse.json({ error: "Name and phone are required" }, { status: 400 });
    }

    const { error } = await supabase.from("stb_inquiries").insert({
      name,
      phone,
      email: email || null,
      wedding_date: wedding_date || null,
      location: location || null,
      service: service || null,
      message: message || null,
      status: "new",
    });

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json({ error: "Failed to save inquiry" }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Inquiry error:", err);
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
