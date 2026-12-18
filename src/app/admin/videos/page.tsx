import Link from "next/link";
import { supabase } from "@/lib/supabase";
import DeleteButton from "@/components/admin/DeleteButton";
import { isAdmin } from "@/lib/admin-guard";

export const instant = false;

export default async function AdminVideosPage() {
  if (!(await isAdmin())) return null;
  const { data: videos } = await supabase
    .from("stb_videos")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-3xl text-ink">Films</h1>
          <p className="text-ink-soft text-sm mt-1">{videos?.length || 0} total</p>
        </div>
        <Link
          href="/admin/videos/new"
          className="px-6 py-3 bg-ink text-paper text-[11px] tracking-[0.2em] uppercase hover:bg-clay transition-all"
        >
          + New Film
        </Link>
      </div>

      {!videos || videos.length === 0 ? (
        <p className="text-ink-faint text-sm py-12 text-center border border-line">No films yet.</p>
      ) : (
        <div className="border border-line divide-y divide-line">
          {videos.map((video) => (
            <div key={video.id} className="flex items-center gap-4 px-4 py-3">
              <div className="w-24 h-14 bg-paper-warm shrink-0 overflow-hidden">
                {video.thumbnail_url && (
                  <img src={video.thumbnail_url} alt="" className="w-full h-full object-cover" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-ink font-medium truncate">{video.title}</p>
                <p className="text-xs text-ink-soft truncate">
                  {video.location || "—"} · {video.duration || "—"}
                  {video.featured && " · ★ Featured"}
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <Link href={`/admin/videos/${video.id}/edit`}
                  className="text-[11px] tracking-wider uppercase text-ink-soft hover:text-clay transition-colors">
                  Edit
                </Link>
                <DeleteButton id={video.id} type="videos" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
