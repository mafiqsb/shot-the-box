"use client";

import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: "◈" },
  { href: "/admin/albums", label: "Albums", icon: "◉" },
  { href: "/admin/videos", label: "Films", icon: "▶" },
  { href: "/admin/blog", label: "Journal", icon: "✎" },
  { href: "/admin/inquiries", label: "Inquiries", icon: "✉" },
];

export default function AdminShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin");
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-paper flex">
      {/* Sidebar — desktop */}
      <aside className="hidden lg:flex flex-col w-56 border-r border-line bg-paper-warm">
        <div className="px-6 py-6 border-b border-line">
          <Link href="/" className="font-serif text-xl text-ink">
            STB
            <span className="text-ink-soft font-normal"> Admin</span>
          </Link>
        </div>

        <nav className="flex-1 px-3 py-4">
          {navItems.map((item) => {
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 mb-1 rounded-sm text-sm transition-colors ${
                  active
                    ? "bg-ink text-paper"
                    : "text-ink-soft hover:text-ink hover:bg-paper-dim"
                }`}
              >
                <span className="text-xs opacity-60">{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="px-3 py-4 border-t border-line">
          <Link
            href="/"
            className="flex items-center gap-3 px-3 py-2.5 text-sm text-ink-soft hover:text-ink transition-colors"
          >
            <span className="text-xs opacity-60">↗</span>
            View Site
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-ink-soft hover:text-clay transition-colors"
          >
            <span className="text-xs opacity-60">✕</span>
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-paper-warm border-b border-line px-4 h-14 flex items-center justify-between">
        <Link href="/admin" className="font-serif text-lg text-ink">
          STB <span className="text-ink-soft font-normal">Admin</span>
        </Link>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 text-ink"
          aria-label="Menu"
        >
          <span className="block w-5 h-px bg-ink mb-1.5" />
          <span className="block w-5 h-px bg-ink" />
        </button>
      </div>

      {/* Mobile sidebar */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-30">
          <div
            className="absolute inset-0 bg-ink/20"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="absolute left-0 top-0 bottom-0 w-56 bg-paper-warm border-r border-line">
            <nav className="px-3 py-4 mt-14">
              {navItems.map((item) => {
                const active =
                  item.href === "/admin"
                    ? pathname === "/admin"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2.5 mb-1 rounded-sm text-sm transition-colors ${
                      active
                        ? "bg-ink text-paper"
                        : "text-ink-soft hover:text-ink"
                    }`}
                  >
                    <span className="text-xs opacity-60">{item.icon}</span>
                    {item.label}
                  </Link>
                );
              })}
              <div className="mt-4 pt-4 border-t border-line">
                <Link
                  href="/"
                  className="flex items-center gap-3 px-3 py-2.5 text-sm text-ink-soft"
                >
                  <span className="text-xs opacity-60">↗</span>
                  View Site
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-ink-soft"
                >
                  <span className="text-xs opacity-60">✕</span>
                  Sign Out
                </button>
              </div>
            </nav>
          </aside>
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 lg:ml-0 pt-14 lg:pt-0 min-w-0">
        <div className="p-6 lg:p-10 max-w-6xl">{children}</div>
      </main>
    </div>
  );
}
