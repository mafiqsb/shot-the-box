import { cookies } from "next/headers";
import { verifySessionToken } from "./auth";

export async function isAdmin(): Promise<boolean> {
  const cookieStore = await cookies();
  return verifySessionToken(cookieStore.get("stb_admin")?.value);
}
