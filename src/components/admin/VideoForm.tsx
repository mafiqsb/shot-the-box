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

const MAX_VIDEO_BYTES = 50 * 1024 * 1024;
const VIDEO_TYPES = ["video/mp4", "video/webm", "video/quicktime"];

async function uploadViaSignedUrl(file: File): Promise<string> {
  const signRes = await fetch("/api/upload/sign", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ filename: file.name, contentType: file.type }),
  });
  const sign = await signRes.json();
  if (!signRes.ok) throw new Error(sign.error || "Failed to sign upload");

  const putRes = await fetch(sign.signedUrl, {
    method: "PUT",
    headers: { "Content-Type": file.type },
    body: file,
  });
  if (!putRes.ok) {
    const text = await putRes.text();
    throw new Error(text || `Upload failed (${putRes.status})`);
  }
  return sign.publicUrl;
}

async function uploadViaApi(file: File): Promise<string> {
  const fd = new FormData();
  fd.append("file", file);
  const res = await fetch("/api/upload", { method: "POST", body: fd });
  const data = await res.json();
  if (!data.url) throw new Error(data.error || "Upload failed");
  return data.url;
}

export default function VideoForm({ initial }: { initial?: Video }) {
  const [form, setForm] = useState<Video>(initial || EMPTY);
  const [mode, setMode] = useState<"url" | "file">(initial?.video_url?.match(/\.(mp4|webm|mov|m4v)(\?|$)/i) ? "file" : "url");
  const [uploading, setUploading] = useState(false);
  const [uploadPct, setUploadPct] = useState(0);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const update = (key: keyof Video, value: unknown) => setForm((f) => ({ ...f, [key]: value }));

  const handleThumb = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const url = await uploadViaApi(file);
      update("thumbnail_url", url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Thumbnail upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleVideoFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!VIDEO_TYPES.includes(file.type)) {
      setError("Only MP4, WebM, or MOV files are allowed");
      e.target.value = "";
      return;
    }
    if (file.size > MAX_VIDEO_BYTES) {
      setError("Video must be 50MB or smaller. Use a URL (Vimeo/YouTube) for larger files.");
      e.target.value = "";
      return;
    }
    setUploading(true);
    setUploadPct(0);
    setError("");
    try {
      const url = await uploadViaSignedUrl(file);
      update("video_url", url);
      setUploadPct(100);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Video upload failed");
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

  const hasUploadedFile = mode === "file" && form.video_url.match(/\.(mp4|webm|mov|m4v)(\?|$)/i);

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
        <label className="block text-[11px] tracking-[0.15em] uppercase text-ink-soft mb-2">Video *</label>
        <div className="flex gap-0 border-b border-line mb-3">
          <button type="button" onClick={() => setMode("url")}
            className={`px-4 py-2 text-[11px] tracking-[0.15em] uppercase transition-all ${mode === "url" ? "text-ink border-b-2 border-clay -mb-px" : "text-ink-soft hover:text-ink"}`}>
            Paste URL
          </button>
          <button type="button" onClick={() => setMode("file")}
            className={`px-4 py-2 text-[11px] tracking-[0.15em] uppercase transition-all ${mode === "file" ? "text-ink border-b-2 border-clay -mb-px" : "text-ink-soft hover:text-ink"}`}>
            Upload File
          </button>
        </div>

        {mode === "url" ? (
          <input type="url" required={!hasUploadedFile} value={form.video_url.startsWith("blob:") ? "" : form.video_url}
            onChange={(e) => update("video_url", e.target.value)}
            className="w-full bg-transparent border-b border-line px-0 py-2.5 text-ink focus:border-clay focus:outline-none"
            placeholder="https://vimeo.com/... or youtube" />
        ) : (
          <div>
            {hasUploadedFile ? (
              <div className="flex items-center gap-3 py-2">
                <span className="text-sm text-ink truncate flex-1">{form.video_url.split("/").pop()}</span>
                <button type="button" onClick={() => { update("video_url", ""); setUploadPct(0); }}
                  className="text-[11px] tracking-wider uppercase text-clay hover:text-ink">Remove</button>
              </div>
            ) : (
              <input type="file" accept="video/mp4,video/webm,video/quicktime" onChange={handleVideoFile} disabled={uploading}
                className="text-sm text-ink-soft file:mr-4 file:py-2 file:px-4 file:border file:border-line file:text-[11px] file:uppercase file:tracking-wider file:bg-transparent file:text-ink hover:file:bg-paper-dim file:cursor-pointer w-full" />
            )}
            {uploading && (
              <div className="mt-3">
                <div className="h-0.5 bg-line w-full">
                  <div className="h-0.5 bg-clay transition-all duration-300" style={{ width: `${uploadPct || 30}%` }} />
                </div>
                <p className="text-clay text-xs mt-2">Uploading video...</p>
              </div>
            )}
            <p className="text-ink-faint text-xs mt-2">MP4 / WebM / MOV · max 50MB. For larger files use Vimeo/YouTube URL.</p>
          </div>
        )}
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
