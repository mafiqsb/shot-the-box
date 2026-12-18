import VideoForm from "@/components/admin/VideoForm";
import { isAdmin } from "@/lib/admin-guard";

export default async function NewVideoPage() {
  if (!(await isAdmin())) return null;
  return (
    <div>
      <h1 className="font-serif text-3xl text-ink mb-8">New Film</h1>
      <VideoForm />
    </div>
  );
}
