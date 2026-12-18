import { createHmac, timingSafeEqual } from "crypto";

const SECRET = process.env.AUTH_SECRET!;
const PASSWORD_HASH = process.env.ADMIN_PASSWORD_HASH!;

export function verifyPassword(password: string): boolean {
  const hash = createHmac("sha256", SECRET).update(password).digest("hex");
  try {
    return timingSafeEqual(Buffer.from(hash), Buffer.from(PASSWORD_HASH));
  } catch {
    return false;
  }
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
