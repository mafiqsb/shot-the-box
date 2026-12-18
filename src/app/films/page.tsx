import type { Metadata } from "next";
import Link from "next/link";
import { getVideos } from "@/lib/supabase";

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
          {videos.map((video, i) => {
            const isWide = i === 0;
            return (
              <div key={video.id} className="group cursor-pointer">
                <div className={`relative ${isWide ? "aspect-video" : "aspect-video"} bg-moody overflow-hidden`}>
                  {video.thumbnail_url && (
                    <img
                      src={video.thumbnail_url}
                      alt={video.title}
                      className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity"
                    />
                  )}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full border border-paper/20 flex items-center justify-center group-hover:border-clay-soft group-hover:scale-110 transition-all duration-300">
                      <svg className="w-6 h-6 text-paper ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-moody/60 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6 lg:p-8">
                    <p className="text-[10px] tracking-[0.2em] uppercase text-clay-soft mb-2">
                      Wedding Film{video.duration ? ` · ${video.duration}` : ""}
                    </p>
                    <p className="font-serif text-2xl text-paper">{video.title}</p>
                    {video.location && (
                      <p className="text-paper/60 text-sm mt-1">{video.location}</p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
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
