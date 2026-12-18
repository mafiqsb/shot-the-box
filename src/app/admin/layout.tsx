import { cookies } from "next/headers";
import { verifySessionToken } from "@/lib/auth";
import AdminShell from "@/components/admin/AdminShell";
import AdminLogin from "@/components/admin/AdminLogin";

export const instant = false;

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const token = cookieStore.get("stb_admin")?.value;
  const authed = verifySessionToken(token);

  if (!authed) {
    return <AdminLogin />;
  }

  return <AdminShell>{children}</AdminShell>;
}
