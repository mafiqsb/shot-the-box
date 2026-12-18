import { createHmac, timingSafeEqual } from "crypto";

const SECRET = process.env.AUTH_SECRET!;
const PASSWORD_HASH = process.env.ADMIN_PASSWORD_HASH!;
const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || "afiqsam71@gmail.com").toLowerCase();

export function verifyPassword(password: string): boolean {
  const hash = createHmac("sha256", SECRET).update(password).digest("hex");
  try {
    return timingSafeEqual(Buffer.from(hash), Buffer.from(PASSWORD_HASH));
  } catch {
    return false;
  }
}

export function verifyEmail(email: string): boolean {
  return email.trim().toLowerCase() === ADMIN_EMAIL;
}

export function createSessionToken(): string {
  const payload = JSON.stringify({ exp: Date.now() + 7 * 24 * 60 * 60 * 1000 });
  const data = Buffer.from(payload).toString("base64url");
  const sig = createHmac("sha256", SECRET).update(data).digest("base64url");
  return `${data}.${sig}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const [data, sig] = token.split(".");
  if (!data || !sig) return false;
  const expected = createHmac("sha256", SECRET).update(data).digest("base64url");
  try {
    if (!timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return false;
  } catch {
    return false;
  }
  try {
    const payload = JSON.parse(Buffer.from(data, "base64url").toString());
    return payload.exp > Date.now();
  } catch {
    return false;
  }
}

type OtpPayload = {
  email: string;
  code: string;
  exp: number;
  sentAt: number;
};

export function createOtp(email: string): { code: string; token: string } {
  const code = String(Math.floor(100000 + Math.random() * 900000));
  const payload: OtpPayload = {
    email: email.toLowerCase(),
    code,
    exp: Date.now() + 10 * 60 * 1000,
    sentAt: Date.now(),
  };
  const data = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = createHmac("sha256", SECRET).update(data).digest("base64url");
  return { code, token: `${data}.${sig}` };
}

export function verifyOtp(token: string | undefined, code: string): boolean {
  if (!token || !code) return false;
  const [data, sig] = token.split(".");
  if (!data || !sig) return false;
  const expected = createHmac("sha256", SECRET).update(data).digest("base64url");
  try {
    if (!timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return false;
  } catch {
    return false;
  }
  try {
    const payload = JSON.parse(Buffer.from(data, "base64url").toString()) as OtpPayload;
    if (payload.exp < Date.now()) return false;
    return timingSafeEqual(Buffer.from(payload.code), Buffer.from(code.trim()));
  } catch {
    return false;
  }
}

export function verifyOtpToken(token: string | undefined): boolean {
  if (!token) return false;
  const [data, sig] = token.split(".");
  if (!data || !sig) return false;
  const expected = createHmac("sha256", SECRET).update(data).digest("base64url");
  try {
    if (!timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return false;
  } catch {
    return false;
  }
  try {
    const payload = JSON.parse(Buffer.from(data, "base64url").toString()) as OtpPayload;
    return payload.exp > Date.now();
  } catch {
    return false;
  }
}

export function getOtpEmail(token: string | undefined): string | null {
  if (!token) return null;
  const [data, sig] = token.split(".");
  if (!data || !sig) return null;
  const expected = createHmac("sha256", SECRET).update(data).digest("base64url");
  try {
    if (!timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  } catch {
    return null;
  }
  try {
    const payload = JSON.parse(Buffer.from(data, "base64url").toString()) as OtpPayload;
    return payload.exp > Date.now() ? payload.email : null;
  } catch {
    return null;
  }
}

export function getOtpSentAt(token: string | undefined): number | null {
  if (!token) return null;
  const [data, sig] = token.split(".");
  if (!data || !sig) return null;
  const expected = createHmac("sha256", SECRET).update(data).digest("base64url");
  try {
    if (!timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  } catch {
    return null;
  }
  try {
    const payload = JSON.parse(Buffer.from(data, "base64url").toString()) as OtpPayload;
    return payload.exp > Date.now() ? (payload.sentAt ?? 0) : null;
  } catch {
    return null;
  }
}
