import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete("stb_admin");
  return res;
}
