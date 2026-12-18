import PostForm from "@/components/admin/PostForm";
import { isAdmin } from "@/lib/admin-guard";

export default async function NewPostPage() {
  if (!(await isAdmin())) return null;
  return (
    <div>
      <h1 className="font-serif text-3xl text-ink mb-8">New Post</h1>
      <PostForm />
    </div>
  );
}
