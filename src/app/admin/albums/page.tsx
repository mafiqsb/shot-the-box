import Link from "next/link";
import { supabase } from "@/lib/supabase";
import DeleteButton from "@/components/admin/DeleteButton";
import { isAdmin } from "@/lib/admin-guard";

export const instant = false;

export default async function AdminAlbumsPage() {
  if (!(await isAdmin())) return null;
  const { data: albums } = await supabase
    .from("stb_albums")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-3xl text-ink">Albums</h1>
          <p className="text-ink-soft text-sm mt-1">{albums?.length || 0} total</p>
        </div>
        <Link
          href="/admin/albums/new"
          className="px-6 py-3 bg-ink text-paper text-[11px] tracking-[0.2em] uppercase hover:bg-clay transition-all"
        >
          + New Album
        </Link>
      </div>

      {!albums || albums.length === 0 ? (
        <p className="text-ink-faint text-sm py-12 text-center border border-line">
          No albums yet.
        </p>
      ) : (
        <div className="border border-line divide-y divide-line">
          {albums.map((album) => (
            <div key={album.id} className="flex items-center gap-4 px-4 py-3">
              <div className="w-16 h-20 bg-paper-warm shrink-0 overflow-hidden">
                {album.cover_image && (
                  <img src={album.cover_image} alt="" className="w-full h-full object-cover" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-ink font-medium truncate">{album.names}</p>
                <p className="text-xs text-ink-soft truncate">
                  {album.location || "—"} · {album.images?.length || 0} images
                  {album.featured && " · ★ Featured"}
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <Link
                  href={`/artworks/${album.slug}`}
                  target="_blank"
                  className="text-[11px] tracking-wider uppercase text-ink-soft hover:text-clay transition-colors"
                >
                  View
                </Link>
                <Link
                  href={`/admin/albums/${album.id}/edit`}
                  className="text-[11px] tracking-wider uppercase text-ink-soft hover:text-clay transition-colors"
                >
                  Edit
                </Link>
                <DeleteButton id={album.id} type="albums" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
