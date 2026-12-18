import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";
import AlbumForm from "@/components/admin/AlbumForm";
import { isAdmin } from "@/lib/admin-guard";

export const instant = false;

export default async function EditAlbumPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!(await isAdmin())) return null;
  const { id } = await params;
  const { data: album } = await supabase
    .from("stb_albums")
    .select("*")
    .eq("id", id)
    .single();
  if (!album) notFound();

  return (
    <div>
      <h1 className="font-serif text-3xl text-ink mb-8">Edit Album</h1>
      <AlbumForm initial={album} />
    </div>
  );
}
