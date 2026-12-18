"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";

function LoginForm() {
  const [mode, setMode] = useState<"password" | "otp">("password");
  const [email, setEmail] = useState("afiqsam71@gmail.com");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const from = searchParams.get("from") || "/admin";

  const handlePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (res.ok) {
        router.push(from);
        router.refresh();
      } else {
        setError("Invalid email or password");
      }
    } catch {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleSendOtp = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setOtpSent(true);
      } else {
        setError("Failed to send code");
      }
    } catch {
      setError("Something went wrong");
    } finally {
      setLoading(false);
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

        {/* Mode tabs */}
        <div className="flex border border-line mb-8">
          <button
            type="button"
            onClick={() => { setMode("password"); setError(""); }}
            className={`flex-1 py-2.5 text-[11px] tracking-[0.15em] uppercase transition-colors ${
              mode === "password" ? "bg-ink text-paper" : "text-ink-soft hover:text-ink"
            }`}
          >
            Password
          </button>
          <button
            type="button"
            onClick={() => { setMode("otp"); setError(""); setOtpSent(false); setOtp(""); }}
            className={`flex-1 py-2.5 text-[11px] tracking-[0.15em] uppercase transition-colors ${
              mode === "otp" ? "bg-ink text-paper" : "text-ink-soft hover:text-ink"
            }`}
          >
            Email Code
          </button>
        </div>

        {mode === "password" ? (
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
                autoFocus
              />
            </div>

            {error && <p className="text-clay text-sm text-center">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-ink text-paper text-[11px] tracking-[0.2em] uppercase hover:bg-clay transition-all duration-300 disabled:opacity-50"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>
        ) : !otpSent ? (
          <div className="space-y-6">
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
              />
            </div>

            {error && <p className="text-clay text-sm text-center">{error}</p>}

            <button
              type="button"
              onClick={handleSendOtp}
              disabled={loading}
              className="w-full py-3 bg-ink text-paper text-[11px] tracking-[0.2em] uppercase hover:bg-clay transition-all duration-300 disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send Login Code"}
            </button>
          </div>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-6">
            <p className="text-ink-soft text-sm text-center">
              We sent a 6-digit code to{" "}
              <span className="text-ink">{email}</span>
            </p>
            <div>
              <label className="block text-[11px] tracking-[0.15em] uppercase text-ink-soft mb-2">
                Login Code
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
              onClick={() => { setOtpSent(false); setOtp(""); setError(""); }}
              className="w-full text-[11px] tracking-[0.15em] uppercase text-ink-soft hover:text-ink transition-colors"
            >
              ← Use a different method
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
