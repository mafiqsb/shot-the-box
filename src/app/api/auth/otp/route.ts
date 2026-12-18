import { NextResponse } from "next/server";
import { createOtp, verifyEmail } from "@/lib/auth";
import { sendOtpEmail } from "@/lib/mailer";

export async function POST(request: Request) {
  try {
    const { email } = await request.json();
    if (!email || !verifyEmail(email)) {
      // Same response whether email is wrong or not — don't leak valid emails
      return NextResponse.json({ ok: true });
    }

    const { code, token } = createOtp(email);
    await sendOtpEmail(email.toLowerCase(), code);

    const res = NextResponse.json({ ok: true });
    res.cookies.set("stb_otp", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 10 * 60,
      path: "/",
    });
    return res;
  } catch (err) {
    console.error("OTP send error:", err);
    return NextResponse.json({ error: "Failed to send code" }, { status: 500 });
  }
}
