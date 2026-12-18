import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";
import VideoForm from "@/components/admin/VideoForm";
import { isAdmin } from "@/lib/admin-guard";

export const instant = false;

export default async function EditVideoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!(await isAdmin())) return null;
  const { id } = await params;
  const { data: video } = await supabase
    .from("stb_videos")
    .select("*")
    .eq("id", id)
    .single();
  if (!video) notFound();

  return (
    <div>
      <h1 className="font-serif text-3xl text-ink mb-8">Edit Film</h1>
      <VideoForm initial={video} />
    </div>
  );
}
