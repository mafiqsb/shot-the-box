import { NextResponse } from "next/server";
import { verifyPassword, verifyEmail, createOtp } from "@/lib/auth";
import { sendOtpEmail } from "@/lib/mailer";

export async function POST(request: Request) {
  const { email, password } = await request.json();

  if (!email || !password || !verifyEmail(email) || !verifyPassword(password)) {
    return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
  }

  // Password correct → send OTP, do NOT set session yet
  const { code, token } = createOtp(email);
  await sendOtpEmail(email.toLowerCase(), code);

  const res = NextResponse.json({ ok: true, requiresOtp: true });
  res.cookies.set("stb_otp", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 10 * 60,
    path: "/",
  });
  return res;
}
