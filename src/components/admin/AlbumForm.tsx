"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Album = {
  id?: string;
  names: string;
  slug: string;
  descriptions: string;
  cover_image: string;
  images: string[];
  location: string;
  category: string;
  featured: boolean;
};

const EMPTY: Album = {
  names: "", slug: "", descriptions: "", cover_image: "", images: [], location: "", category: "wedding", featured: false,
};

export default function AlbumForm({ initial }: { initial?: Album }) {
  const [form, setForm] = useState<Album>(initial || EMPTY);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const update = (key: keyof Album, value: unknown) => setForm((f) => ({ ...f, [key]: value }));

  const uploadFile = async (file: File): Promise<string | null> => {
    const fd = new FormData();
    fd.append("file", file);
    try {
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      return data.url || null;
    } catch {
      return null;
    }
  };

  const handleCover = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const url = await uploadFile(file);
    if (url) update("cover_image", url);
    setUploading(false);
  };

  const handleImages = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploading(true);
    const urls: string[] = [];
    for (const f of files) {
      const url = await uploadFile(f);
      if (url) urls.push(url);
    }
    update("images", [...form.images, ...urls]);
    setUploading(false);
  };

  const removeImage = (idx: number) => {
    update("images", form.images.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const url = form.id ? `/api/albums/${form.id}` : "/api/albums";
      const method = form.id ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed");
      }
      router.push("/admin/albums");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
      {error && <p className="text-clay text-sm">{error}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-[11px] tracking-[0.15em] uppercase text-ink-soft mb-2">Names *</label>
          <input type="text" required value={form.names} onChange={(e) => update("names", e.target.value)}
            className="w-full bg-transparent border-b border-line px-0 py-2.5 text-ink focus:border-clay focus:outline-none" placeholder="Couple names" />
        </div>
        <div>
          <label className="block text-[11px] tracking-[0.15em] uppercase text-ink-soft mb-2">Slug *</label>
          <input type="text" required value={form.slug} onChange={(e) => update("slug", e.target.value)}
            className="w-full bg-transparent border-b border-line px-0 py-2.5 text-ink focus:border-clay focus:outline-none" placeholder="couple-names" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-[11px] tracking-[0.15em] uppercase text-ink-soft mb-2">Location</label>
          <input type="text" value={form.location} onChange={(e) => update("location", e.target.value)}
            className="w-full bg-transparent border-b border-line px-0 py-2.5 text-ink focus:border-clay focus:outline-none" placeholder="City" />
        </div>
        <div>
          <label className="block text-[11px] tracking-[0.15em] uppercase text-ink-soft mb-2">Category</label>
          <select value={form.category} onChange={(e) => update("category", e.target.value)}
            className="w-full bg-transparent border-b border-line px-0 py-2.5 text-ink focus:border-clay focus:outline-none">
            <option value="wedding" className="bg-paper">Wedding</option>
            <option value="engagement" className="bg-paper">Engagement</option>
            <option value="portrait" className="bg-paper">Portrait</option>
            <option value="event" className="bg-paper">Event</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-[11px] tracking-[0.15em] uppercase text-ink-soft mb-2">Description</label>
        <textarea rows={3} value={form.descriptions} onChange={(e) => update("descriptions", e.target.value)}
          className="w-full bg-transparent border-b border-line px-0 py-2.5 text-ink focus:border-clay focus:outline-none resize-none" placeholder="Short description..." />
      </div>

      <label className="flex items-center gap-3 cursor-pointer">
        <input type="checkbox" checked={form.featured} onChange={(e) => update("featured", e.target.checked)}
          className="w-4 h-4 accent-clay" />
        <span className="text-sm text-ink-soft">Featured on homepage</span>
      </label>

      <div>
        <label className="block text-[11px] tracking-[0.15em] uppercase text-ink-soft mb-2">Cover Image</label>
        {form.cover_image && (
          <img src={form.cover_image} alt="Cover" className="w-32 h-40 object-cover mb-3 border border-line" />
        )}
        <input type="file" accept="image/*" onChange={handleCover} disabled={uploading}
          className="text-sm text-ink-soft file:mr-4 file:py-2 file:px-4 file:border file:border-line file:text-[11px] file:uppercase file:tracking-wider file:bg-transparent file:text-ink hover:file:bg-paper-dim file:cursor-pointer" />
      </div>

      <div>
        <label className="block text-[11px] tracking-[0.15em] uppercase text-ink-soft mb-2">
          Gallery Images ({form.images.length})
        </label>
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 mb-3">
          {form.images.map((url, i) => (
            <div key={i} className="relative group aspect-square bg-paper-warm">
              <img src={url} alt="" className="w-full h-full object-cover" />
              <button type="button" onClick={() => removeImage(i)}
                className="absolute top-1 right-1 w-5 h-5 bg-ink text-paper text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                ✕
              </button>
            </div>
          ))}
        </div>
        <input type="file" accept="image/*" multiple onChange={handleImages} disabled={uploading}
          className="text-sm text-ink-soft file:mr-4 file:py-2 file:px-4 file:border file:border-line file:text-[11px] file:uppercase file:tracking-wider file:bg-transparent file:text-ink hover:file:bg-paper-dim file:cursor-pointer" />
        {uploading && <p className="text-clay text-xs mt-2">Uploading...</p>}
      </div>

      <div className="flex gap-4 pt-4">
        <button type="submit" disabled={saving || uploading}
          className="px-8 py-3 bg-ink text-paper text-[11px] tracking-[0.2em] uppercase hover:bg-clay transition-all disabled:opacity-50">
          {saving ? "Saving..." : form.id ? "Update Album" : "Create Album"}
        </button>
        <button type="button" onClick={() => router.back()}
          className="px-8 py-3 border border-line text-ink-soft text-[11px] tracking-[0.2em] uppercase hover:border-ink hover:text-ink transition-all">
          Cancel
        </button>
      </div>
    </form>
  );
}
