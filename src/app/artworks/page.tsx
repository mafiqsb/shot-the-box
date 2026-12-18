import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getAlbums } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "Artworks",
  description: "Wedding photography portfolio by Shot The Box.",
};


export const instant = false;

export default async function ArtworksPage() {
  const albums = await getAlbums();

  return (
    <div className="min-h-screen pt-24 lg:pt-32 px-6 lg:px-12">
      <div className="flex items-baseline justify-between mb-16">
        <div>
          <p className="text-[11px] tracking-[0.25em] uppercase text-clay mb-3">
            Portfolio
          </p>
          <h1 className="font-serif text-[clamp(2.5rem,6vw,5rem)] text-ink leading-none">
            Artworks
          </h1>
        </div>
        <p className="hidden lg:block text-ink-soft text-sm max-w-xs text-right">
          Documentary wedding photography across Malaysia.
        </p>
      </div>

      {albums.length === 0 ? (
        <div className="py-24 text-center">
          <p className="font-serif text-2xl text-ink-soft">No albums yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-12 gap-4 lg:gap-6">
          {albums.map((album, i) => {
            // Vary sizes for editorial feel
            const sizes = [
              "col-span-12 lg:col-span-7",
              "col-span-6 lg:col-span-5",
              "col-span-6 lg:col-span-4",
              "col-span-6 lg:col-span-4",
              "col-span-12 lg:col-span-4",
              "col-span-12 lg:col-span-8",
              "col-span-12 lg:col-span-4",
            ];
            const aspects = [
              "aspect-[4/3]",
              "aspect-[3/4]",
              "aspect-square",
              "aspect-square",
              "aspect-square",
              "aspect-[16/9]",
              "aspect-[4/5]",
            ];
            const colClass = sizes[i % sizes.length];
            const aspectClass = aspects[i % aspects.length];

            return (
              <Link
                key={album.id}
                href={`/artworks/${album.slug}`}
                className={`${colClass} group cursor-pointer`}
              >
                <div className={`relative ${aspectClass} bg-paper-warm overflow-hidden`}>
                  {album.cover_image && (
                    <Image
                      src={album.cover_image}
                      alt={album.names}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 p-6">
                    {album.location && (
                      <p className="text-[10px] tracking-[0.2em] uppercase text-clay-soft mb-1">
                        {album.category} · {album.location}
                      </p>
                    )}
                    <p className="font-serif text-xl lg:text-2xl text-paper drop-shadow-lg">
                      {album.names}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      <div className="mt-24 py-16 border-t border-line text-center">
        <p className="font-serif text-2xl lg:text-3xl text-ink mb-6">
          Like what you see?
        </p>
        <Link
          href="/contact"
          className="text-[11px] tracking-[0.2em] uppercase text-clay border-b border-clay/40 pb-1 hover:text-ink hover:border-ink transition-all"
        >
          Let&apos;s Talk →
        </Link>
      </div>
    </div>
  );
}
