"use client";

import { useEffect, useState } from "react";

type Film = {
  id: string;
  title: string;
  video_url: string;
  thumbnail_url: string | null;
  location: string | null;
  duration: string | null;
};

function embedFor(url: string): { kind: "iframe" | "video" | "link"; src: string } {
  const youtube = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]{11})/);
  if (youtube) return { kind: "iframe", src: `https://www.youtube.com/embed/${youtube[1]}?autoplay=1` };

  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeo) return { kind: "iframe", src: `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1` };

  if (/\.(mp4|webm|mov|m4v)(\?|$)/i.test(url)) return { kind: "video", src: url };

  return { kind: "link", src: url };
}

export default function FilmPlayer({ film }: { film: Film }) {
  const [open, setOpen] = useState(false);
  const embed = embedFor(film.video_url);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const card = (
    <div className="relative aspect-video bg-moody overflow-hidden">
      {film.thumbnail_url && (
        <img
          src={film.thumbnail_url}
          alt={film.title}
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
          Wedding Film{film.duration ? ` · ${film.duration}` : ""}
        </p>
        <p className="font-serif text-2xl text-paper">{film.title}</p>
        {film.location && (
          <p className="text-paper/60 text-sm mt-1">{film.location}</p>
        )}
      </div>
    </div>
  );

  if (embed.kind === "link") {
    return (
      <a
        href={embed.src}
        target="_blank"
        rel="noopener noreferrer"
        className="group cursor-pointer block w-full text-left"
        aria-label={`Open ${film.title} in new tab`}
      >
        {card}
      </a>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group cursor-pointer block w-full text-left"
        aria-label={`Play ${film.title}`}
      >
        {card}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 bg-moody/95 flex items-center justify-center p-4 lg:p-8"
          onClick={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute top-4 right-4 text-paper/70 hover:text-paper text-[11px] tracking-[0.2em] uppercase z-10"
            aria-label="Close"
          >
            Close ✕
          </button>
          <div className="w-full max-w-5xl aspect-video bg-black">
            {embed.kind === "iframe" ? (
              <iframe
                src={embed.src}
                title={film.title}
                className="w-full h-full"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video src={embed.src} controls autoPlay className="w-full h-full" />
            )}
          </div>
        </div>
      )}
    </>
  );
}
