import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";
import PostForm from "@/components/admin/PostForm";

export const instant = false;

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { data: post } = await supabase
    .from("stb_posts")
    .select("*")
    .eq("id", id)
    .single();
  if (!post) notFound();

  return (
    <div>
      <h1 className="font-serif text-3xl text-ink mb-8">Edit Post</h1>
      <PostForm initial={post} />
    </div>
  );
}
