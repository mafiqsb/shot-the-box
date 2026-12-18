"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";

async function sha256hex(msg: string): Promise<string> {
  const data = new TextEncoder().encode(msg);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function LoginForm() {
  const [step, setStep] = useState<"password" | "otp">("password");
  const [email, setEmail] = useState("afiqsam71@gmail.com");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendIn, setResendIn] = useState(60);
  const [resendMsg, setResendMsg] = useState("");
  const router = useRouter();
  const searchParams = useSearchParams();
  const from = searchParams.get("from") || "/admin";

  useEffect(() => {
    if (step !== "otp" || resendIn <= 0) return;
    const t = setInterval(() => setResendIn((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [step, resendIn]);

  const handlePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const passwordHash = await sha256hex(password);
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password: passwordHash }),
      });
      if (res.ok) {
        setStep("otp");
        setOtp("");
        setResendIn(60);
        setResendMsg("");
      } else {
        setError("Invalid email or password");
      }
    } catch {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (resendIn > 0) return;
    setResendMsg("");
    try {
      const res = await fetch("/api/auth/otp/resend", { method: "POST" });
      const data = await res.json();
      if (res.ok) {
        setResendIn(60);
        setResendMsg("New code sent.");
      } else {
        setResendMsg(data.error || "Could not resend.");
      }
    } catch {
      setResendMsg("Could not resend.");
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/otp/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: otp }),
      });
      if (res.ok) {
        router.push(from);
        router.refresh();
      } else {
        setError("Invalid or expired code");
      }
    } catch {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-paper">
      <div className="w-full max-w-sm">
        <div className="text-center mb-10">
          <p className="font-serif text-3xl text-ink">Shot The Box</p>
          <p className="text-ink-soft text-sm mt-2 tracking-[0.15em] uppercase">
            Admin Access
          </p>
        </div>

        {/* Step indicator */}
        <div className="flex items-center gap-3 mb-8">
          <div className={`flex-1 h-px ${step === "password" ? "bg-clay" : "bg-ink"}`} />
          <span className="text-[10px] tracking-[0.15em] uppercase text-ink-faint">1</span>
          <div className={`flex-1 h-px ${step === "otp" ? "bg-clay" : "bg-line"}`} />
          <span className={`text-[10px] tracking-[0.15em] uppercase ${step === "otp" ? "text-clay" : "text-ink-faint"}`}>2</span>
        </div>

        {step === "password" ? (
          <form onSubmit={handlePassword} className="space-y-6">
            <div>
              <label className="block text-[11px] tracking-[0.15em] uppercase text-ink-soft mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent border-b border-line px-0 py-3 text-ink placeholder:text-ink-faint focus:border-clay focus:outline-none transition-colors"
                placeholder="you@email.com"
                autoComplete="username"
                autoFocus
                required
              />
            </div>
            <div>
              <label className="block text-[11px] tracking-[0.15em] uppercase text-ink-soft mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent border-b border-line px-0 py-3 text-ink placeholder:text-ink-faint focus:border-clay focus:outline-none transition-colors"
                placeholder="••••••••"
                autoComplete="current-password"
                required
              />
            </div>

            {error && <p className="text-clay text-sm text-center">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-ink text-paper text-[11px] tracking-[0.2em] uppercase hover:bg-clay transition-all duration-300 disabled:opacity-50"
            >
              {loading ? "Sending code..." : "Continue"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-6">
            <p className="text-ink-soft text-sm text-center leading-relaxed">
              We sent a 6-digit code to{" "}
              <span className="text-ink">{email}</span>
            </p>
            <div>
              <label className="block text-[11px] tracking-[0.15em] uppercase text-ink-soft mb-2">
                Email Code
              </label>
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                className="w-full bg-transparent border-b border-line px-0 py-3 text-ink text-center text-2xl tracking-[0.5em] font-mono placeholder:text-ink-faint focus:border-clay focus:outline-none transition-colors"
                placeholder="000000"
                maxLength={6}
                autoFocus
                inputMode="numeric"
              />
            </div>

            {error && <p className="text-clay text-sm text-center">{error}</p>}

            <button
              type="submit"
              disabled={loading || otp.length !== 6}
              className="w-full py-3 bg-ink text-paper text-[11px] tracking-[0.2em] uppercase hover:bg-clay transition-all duration-300 disabled:opacity-50"
            >
              {loading ? "Verifying..." : "Verify & Sign In"}
            </button>

            <button
              type="button"
              onClick={handleResend}
              disabled={resendIn > 0}
              className="w-full text-[11px] tracking-[0.15em] uppercase text-ink-soft hover:text-ink transition-colors disabled:opacity-50"
            >
              {resendIn > 0 ? `Resend in ${resendIn}s` : "Resend code"}
            </button>

            {resendMsg && (
              <p className="text-ink-soft text-xs text-center">{resendMsg}</p>
            )}

            <button
              type="button"
              onClick={() => { setStep("password"); setOtp(""); setError(""); }}
              className="w-full text-[11px] tracking-[0.15em] uppercase text-ink-soft hover:text-ink transition-colors"
            >
              ← Back
            </button>
          </form>
        )}

        <p className="text-center mt-8">
          <a
            href="/"
            className="text-[11px] tracking-[0.15em] uppercase text-ink-soft hover:text-clay transition-colors"
          >
            ← Back to Site
          </a>
        </p>
      </div>
    </div>
  );
}

export default function AdminLogin() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
