"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Post = {
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image: string;
  category: string;
  published: boolean;
};

const EMPTY: Post = {
  title: "", slug: "", excerpt: "", content: "", cover_image: "", category: "stories", published: false,
};

export default function PostForm({ initial }: { initial?: Post }) {
  const [form, setForm] = useState<Post>(initial || EMPTY);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const update = (key: keyof Post, value: unknown) => setForm((f) => ({ ...f, [key]: value }));

  const handleCover = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const fd = new FormData();
    fd.append("file", file);
    try {
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (data.url) update("cover_image", data.url);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const url = form.id ? `/api/posts/${form.id}` : "/api/posts";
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
      router.push("/admin/blog");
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
            className="w-full bg-transparent border-b border-line px-0 py-2.5 text-ink focus:border-clay focus:outline-none" />
        </div>
        <div>
          <label className="block text-[11px] tracking-[0.15em] uppercase text-ink-soft mb-2">Slug *</label>
          <input type="text" required value={form.slug} onChange={(e) => update("slug", e.target.value)}
            className="w-full bg-transparent border-b border-line px-0 py-2.5 text-ink focus:border-clay focus:outline-none" placeholder="post-slug" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-[11px] tracking-[0.15em] uppercase text-ink-soft mb-2">Category</label>
          <select value={form.category} onChange={(e) => update("category", e.target.value)}
            className="w-full bg-transparent border-b border-line px-0 py-2.5 text-ink focus:border-clay focus:outline-none">
            <option value="stories" className="bg-paper">Stories</option>
            <option value="behind-the-scenes" className="bg-paper">Behind the Scenes</option>
            <option value="tips" className="bg-paper">Tips</option>
          </select>
        </div>
        <label className="flex items-end gap-3 pb-2 cursor-pointer">
          <input type="checkbox" checked={form.published} onChange={(e) => update("published", e.target.checked)}
            className="w-4 h-4 accent-clay" />
          <span className="text-sm text-ink-soft">Published</span>
        </label>
      </div>

      <div>
        <label className="block text-[11px] tracking-[0.15em] uppercase text-ink-soft mb-2">Excerpt</label>
        <textarea rows={2} value={form.excerpt} onChange={(e) => update("excerpt", e.target.value)}
          className="w-full bg-transparent border-b border-line px-0 py-2.5 text-ink focus:border-clay focus:outline-none resize-none" />
      </div>

      <div>
        <label className="block text-[11px] tracking-[0.15em] uppercase text-ink-soft mb-2">Content (markdown/HTML)</label>
        <textarea rows={14} value={form.content} onChange={(e) => update("content", e.target.value)}
          className="w-full bg-transparent border border-line px-3 py-3 text-ink text-sm focus:border-clay focus:outline-none resize-y font-mono" />
      </div>

      <div>
        <label className="block text-[11px] tracking-[0.15em] uppercase text-ink-soft mb-2">Cover Image</label>
        {form.cover_image && (
          <img src={form.cover_image} alt="" className="w-40 h-28 object-cover mb-3 border border-line" />
        )}
        <input type="file" accept="image/*" onChange={handleCover} disabled={uploading}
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
