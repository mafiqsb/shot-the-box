import { NextRequest, NextResponse } from "next/server";
import { verifyOtpToken, createOtp, getOtpEmail, getOtpSentAt } from "@/lib/auth";
import { sendOtpEmail } from "@/lib/mailer";

const RESEND_COOLDOWN_MS = 60_000;

export async function POST(request: NextRequest) {
  const existing = request.cookies.get("stb_otp")?.value;
  if (!existing || !verifyOtpToken(existing)) {
    return NextResponse.json(
      { error: "Session expired. Please sign in again." },
      { status: 400 }
    );
  }

  const email = getOtpEmail(existing);
  const sentAt = getOtpSentAt(existing);
  if (!email) {
    return NextResponse.json(
      { error: "Session expired. Please sign in again." },
      { status: 400 }
    );
  }

  if (sentAt && Date.now() - sentAt < RESEND_COOLDOWN_MS) {
    const waitSec = Math.ceil((RESEND_COOLDOWN_MS - (Date.now() - sentAt)) / 1000);
    return NextResponse.json(
      { error: `Please wait ${waitSec}s before requesting a new code.` },
      { status: 429 }
    );
  }

  const { code, token } = createOtp(email);
  await sendOtpEmail(email.toLowerCase(), code);

  const res = NextResponse.json({ ok: true, resent: true });
  res.cookies.set("stb_otp", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 10 * 60,
    path: "/",
  });
  return res;
}
