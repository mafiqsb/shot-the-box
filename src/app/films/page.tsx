import type { Metadata } from "next";
import Link from "next/link";
import { getVideos } from "@/lib/supabase";
import FilmPlayer from "@/components/FilmPlayer";

export const metadata: Metadata = {
  title: "Films",
  description: "Wedding videography by Shot The Box.",
};


export const instant = false;

export default async function FilmsPage() {
  const videos = await getVideos();

  return (
    <div className="min-h-screen pt-24 lg:pt-32 px-6 lg:px-12">
      <div className="flex items-baseline justify-between mb-16">
        <div>
          <p className="text-[11px] tracking-[0.25em] uppercase text-clay mb-3">
            Videography
          </p>
          <h1 className="font-serif text-[clamp(2.5rem,6vw,5rem)] text-ink leading-none">
            Films
          </h1>
        </div>
        <p className="hidden lg:block text-ink-soft text-sm max-w-xs text-right">
          Cinematic wedding films that tell your story.
        </p>
      </div>

      {videos.length === 0 ? (
        <div className="py-24 text-center">
          <p className="font-serif text-2xl text-ink-soft">No films yet.</p>
          <p className="mt-3 text-ink-faint text-sm">Check back soon.</p>
        </div>
      ) : (
        <div className="space-y-6 lg:space-y-8">
          {videos.map((video) => (
            <FilmPlayer
              key={video.id}
              film={{
                id: video.id,
                title: video.title,
                video_url: video.video_url,
                thumbnail_url: video.thumbnail_url,
                location: video.location,
                duration: video.duration,
              }}
            />
          ))}
        </div>
      )}

      <div className="mt-24 py-16 border-t border-line text-center">
        <p className="font-serif text-2xl lg:text-3xl text-ink mb-6">
          Want your wedding on film?
        </p>
        <Link
          href="/contact"
          className="text-[11px] tracking-[0.2em] uppercase text-clay border-b border-clay/40 pb-1 hover:text-ink hover:border-ink transition-all"
        >
          Enquire →
        </Link>
      </div>
    </div>
  );
}
