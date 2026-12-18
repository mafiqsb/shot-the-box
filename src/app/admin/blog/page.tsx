import Link from "next/link";
import { supabase } from "@/lib/supabase";
import DeleteButton from "@/components/admin/DeleteButton";
import { isAdmin } from "@/lib/admin-guard";

export const instant = false;

export default async function AdminBlogPage() {
  if (!(await isAdmin())) return null;
  const { data: posts } = await supabase
    .from("stb_posts")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-3xl text-ink">Journal</h1>
          <p className="text-ink-soft text-sm mt-1">{posts?.length || 0} total</p>
        </div>
        <Link
          href="/admin/blog/new"
          className="px-6 py-3 bg-ink text-paper text-[11px] tracking-[0.2em] uppercase hover:bg-clay transition-all"
        >
          + New Post
        </Link>
      </div>

      {!posts || posts.length === 0 ? (
        <p className="text-ink-faint text-sm py-12 text-center border border-line">No posts yet.</p>
      ) : (
        <div className="border border-line divide-y divide-line">
          {posts.map((post) => (
            <div key={post.id} className="flex items-center gap-4 px-4 py-3">
              <div className="flex-1 min-w-0">
                <p className="text-sm text-ink font-medium truncate">{post.title}</p>
                <p className="text-xs text-ink-soft truncate">
                  {post.category || "—"} · {post.published ? "Published" : "Draft"}
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                {post.published && (
                  <Link href={`/blog/${post.slug}`} target="_blank"
                    className="text-[11px] tracking-wider uppercase text-ink-soft hover:text-clay transition-colors">
                    View
                  </Link>
                )}
                <Link href={`/admin/blog/${post.id}/edit`}
                  className="text-[11px] tracking-wider uppercase text-ink-soft hover:text-clay transition-colors">
                  Edit
                </Link>
                <DeleteButton id={post.id} type="posts" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
