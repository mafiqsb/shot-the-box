import AlbumForm from "@/components/admin/AlbumForm";
import { isAdmin } from "@/lib/admin-guard";

export default async function NewAlbumPage() {
  if (!(await isAdmin())) return null;
  return (
    <div>
      <h1 className="font-serif text-3xl text-ink mb-8">New Album</h1>
      <AlbumForm />
    </div>
  );
}
