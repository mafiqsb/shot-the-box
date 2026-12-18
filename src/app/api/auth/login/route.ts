import { NextRequest, NextResponse } from "next/server";
import {
  verifyPassword,
  verifyEmail,
  createOtp,
  verifyOtpToken,
  getOtpSentAt,
} from "@/lib/auth";
import { sendOtpEmail } from "@/lib/mailer";

const RESEND_COOLDOWN_MS = 60_000;

export async function POST(request: NextRequest) {
  const { email, password } = await request.json();

  if (!email || !password || !verifyEmail(email) || !verifyPassword(password)) {
    return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
  }

  // If a valid OTP already exists and was sent recently, don't resend
  const existing = request.cookies.get("stb_otp")?.value;
  if (existing && verifyOtpToken(existing)) {
    const sentAt = getOtpSentAt(existing);
    if (sentAt && Date.now() - sentAt < RESEND_COOLDOWN_MS) {
      return NextResponse.json({ ok: true, requiresOtp: true, resent: false });
    }
    // Valid but old (>60s) — allow new code on explicit Continue
  }

  const { code, token } = createOtp(email);
  await sendOtpEmail(email.toLowerCase(), code);

  const res = NextResponse.json({ ok: true, requiresOtp: true, resent: true });
  res.cookies.set("stb_otp", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 10 * 60,
    path: "/",
  });
  return res;
}
