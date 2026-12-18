"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Video = {
  id?: string;
  title: string;
  slug: string;
  descriptions: string;
  video_url: string;
  thumbnail_url: string;
  location: string;
  duration: string;
  featured: boolean;
};

const EMPTY: Video = {
  title: "", slug: "", descriptions: "", video_url: "", thumbnail_url: "", location: "", duration: "", featured: false,
};

export default function VideoForm({ initial }: { initial?: Video }) {
  const [form, setForm] = useState<Video>(initial || EMPTY);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const update = (key: keyof Video, value: unknown) => setForm((f) => ({ ...f, [key]: value }));

  const handleThumb = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const fd = new FormData();
    fd.append("file", file);
    try {
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (data.url) update("thumbnail_url", data.url);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const url = form.id ? `/api/videos/${form.id}` : "/api/videos";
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
      router.push("/admin/videos");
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
          <label className="block text-[11px] tracking-[0.15em] uppercase text-ink-soft mb-2">Title *</label>
          <input type="text" required value={form.title} onChange={(e) => update("title", e.target.value)}
            className="w-full bg-transparent border-b border-line px-0 py-2.5 text-ink focus:border-clay focus:outline-none" placeholder="Film title" />
        </div>
        <div>
          <label className="block text-[11px] tracking-[0.15em] uppercase text-ink-soft mb-2">Slug *</label>
          <input type="text" required value={form.slug} onChange={(e) => update("slug", e.target.value)}
            className="w-full bg-transparent border-b border-line px-0 py-2.5 text-ink focus:border-clay focus:outline-none" placeholder="film-slug" />
        </div>
      </div>

      <div>
        <label className="block text-[11px] tracking-[0.15em] uppercase text-ink-soft mb-2">Video URL *</label>
        <input type="url" required value={form.video_url} onChange={(e) => update("video_url", e.target.value)}
          className="w-full bg-transparent border-b border-line px-0 py-2.5 text-ink focus:border-clay focus:outline-none" placeholder="https://vimeo.com/... or youtube" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div>
          <label className="block text-[11px] tracking-[0.15em] uppercase text-ink-soft mb-2">Location</label>
          <input type="text" value={form.location} onChange={(e) => update("location", e.target.value)}
            className="w-full bg-transparent border-b border-line px-0 py-2.5 text-ink focus:border-clay focus:outline-none" />
        </div>
        <div>
          <label className="block text-[11px] tracking-[0.15em] uppercase text-ink-soft mb-2">Duration</label>
          <input type="text" value={form.duration} onChange={(e) => update("duration", e.target.value)}
            className="w-full bg-transparent border-b border-line px-0 py-2.5 text-ink focus:border-clay focus:outline-none" placeholder="3:24" />
        </div>
        <label className="flex items-end gap-3 pb-2 cursor-pointer">
          <input type="checkbox" checked={form.featured} onChange={(e) => update("featured", e.target.checked)}
            className="w-4 h-4 accent-clay" />
          <span className="text-sm text-ink-soft">Featured</span>
        </label>
      </div>

      <div>
        <label className="block text-[11px] tracking-[0.15em] uppercase text-ink-soft mb-2">Description</label>
        <textarea rows={3} value={form.descriptions} onChange={(e) => update("descriptions", e.target.value)}
          className="w-full bg-transparent border-b border-line px-0 py-2.5 text-ink focus:border-clay focus:outline-none resize-none" />
      </div>

      <div>
        <label className="block text-[11px] tracking-[0.15em] uppercase text-ink-soft mb-2">Thumbnail</label>
        {form.thumbnail_url && (
          <img src={form.thumbnail_url} alt="" className="w-40 h-24 object-cover mb-3 border border-line" />
        )}
        <input type="file" accept="image/*" onChange={handleThumb} disabled={uploading}
          className="text-sm text-ink-soft file:mr-4 file:py-2 file:px-4 file:border file:border-line file:text-[11px] file:uppercase file:tracking-wider file:bg-transparent file:text-ink hover:file:bg-paper-dim file:cursor-pointer" />
        {uploading && <p className="text-clay text-xs mt-2">Uploading...</p>}
      </div>

      <div className="flex gap-4 pt-4">
        <button type="submit" disabled={saving || uploading}
          className="px-8 py-3 bg-ink text-paper text-[11px] tracking-[0.2em] uppercase hover:bg-clay transition-all disabled:opacity-50">
          {saving ? "Saving..." : form.id ? "Update" : "Create"}
        </button>
        <button type="button" onClick={() => router.back()}
          className="px-8 py-3 border border-line text-ink-soft text-[11px] tracking-[0.2em] uppercase hover:border-ink hover:text-ink transition-all">
          Cancel
        </button>
      </div>
    </form>
  );
}
