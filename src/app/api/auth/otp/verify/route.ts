import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifyOtp, createSessionToken } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const { code } = await request.json();
    const cookieStore = await cookies();
    const token = cookieStore.get("stb_otp")?.value;

    if (!verifyOtp(token, code)) {
      return NextResponse.json({ error: "Invalid or expired code" }, { status: 401 });
    }

    const res = NextResponse.json({ ok: true });
    res.cookies.set("stb_admin", createSessionToken(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60,
      path: "/",
    });
    res.cookies.delete("stb_otp");
    return res;
  } catch (err) {
    console.error("OTP verify error:", err);
    return NextResponse.json({ error: "Verification failed" }, { status: 500 });
  }
}
