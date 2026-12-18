import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { isAdmin } from "@/lib/admin-guard";

export const instant = false;

export default async function AdminDashboard() {
  if (!(await isAdmin())) return null;
  // Fetch counts
  const [albums, videos, posts, inquiries, newInquiries] = await Promise.all([
    supabase.from("stb_albums").select("id", { count: "exact", head: true }),
    supabase.from("stb_videos").select("id", { count: "exact", head: true }),
    supabase.from("stb_posts").select("id", { count: "exact", head: true }),
    supabase.from("stb_inquiries").select("id", { count: "exact", head: true }),
    supabase
      .from("stb_inquiries")
      .select("id", { count: "exact", head: true })
      .eq("status", "new"),
  ]);

  const stats = [
    { label: "Albums", value: albums.count ?? 0, href: "/admin/albums" },
    { label: "Films", value: videos.count ?? 0, href: "/admin/videos" },
    { label: "Posts", value: posts.count ?? 0, href: "/admin/blog" },
    { label: "Inquiries", value: inquiries.count ?? 0, href: "/admin/inquiries" },
    { label: "New", value: newInquiries.count ?? 0, href: "/admin/inquiries" },
  ];

  // Recent inquiries
  const { data: recentInquiries } = await supabase
    .from("stb_inquiries")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(5);

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-serif text-3xl text-ink">Dashboard</h1>
        <p className="text-ink-soft text-sm mt-1">Welcome back, Afiq.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-10">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="block p-5 bg-paper-warm border border-line hover:border-clay transition-colors"
          >
            <p className="font-serif text-3xl text-ink">{stat.value}</p>
            <p className="text-[11px] tracking-[0.15em] uppercase text-ink-soft mt-1">
              {stat.label}
            </p>
          </Link>
        ))}
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        <Link
          href="/admin/albums/new"
          className="p-5 bg-ink text-paper text-center hover:bg-clay transition-colors"
        >
          <p className="text-[11px] tracking-[0.2em] uppercase">+ New Album</p>
        </Link>
        <Link
          href="/admin/videos/new"
          className="p-5 bg-ink text-paper text-center hover:bg-clay transition-colors"
        >
          <p className="text-[11px] tracking-[0.2em] uppercase">+ New Film</p>
        </Link>
        <Link
          href="/admin/blog/new"
          className="p-5 bg-ink text-paper text-center hover:bg-clay transition-colors"
        >
          <p className="text-[11px] tracking-[0.2em] uppercase">+ New Post</p>
        </Link>
      </div>

      {/* Recent inquiries */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-serif text-xl text-ink">Recent Inquiries</h2>
          <Link
            href="/admin/inquiries"
            className="text-[11px] tracking-[0.15em] uppercase text-clay hover:text-ink transition-colors"
          >
            View All →
          </Link>
        </div>

        {!recentInquiries || recentInquiries.length === 0 ? (
          <p className="text-ink-faint text-sm py-8 text-center border border-line">
            No inquiries yet.
          </p>
        ) : (
          <div className="border border-line divide-y divide-line">
            {recentInquiries.map((inq) => (
              <div
                key={inq.id}
                className="flex items-center justify-between px-4 py-3"
              >
                <div>
                  <p className="text-sm text-ink font-medium">{inq.name}</p>
                  <p className="text-xs text-ink-soft">
                    {inq.service || "General"} · {inq.location || "N/A"}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-ink-soft">
                    {new Date(inq.created_at).toLocaleDateString("en-MY")}
                  </p>
                  <span
                    className={`text-[10px] tracking-wider uppercase px-2 py-0.5 ${
                      inq.status === "new"
                        ? "bg-clay/10 text-clay"
                        : "bg-paper-dim text-ink-soft"
                    }`}
                  >
                    {inq.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
