import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getAlbumBySlug } from "@/lib/supabase";
import { notFound } from "next/navigation";


type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const album = await getAlbumBySlug(slug);
  if (!album) return { title: "Not Found" };
  return {
    title: album.names,
    description: album.descriptions?.slice(0, 160) || undefined,
    openGraph: {
      title: album.names,
      description: album.descriptions?.slice(0, 160) || undefined,
      images: album.cover_image ? [{ url: album.cover_image }] : undefined,
    },
  };
}

export const instant = false;

export default async function AlbumPage({ params }: Props) {
  const { slug } = await params;
  const album = await getAlbumBySlug(slug);
  if (!album) notFound();

  return (
    <div className="min-h-screen pt-24 lg:pt-32">
      {/* Hero */}
      <div className="px-6 lg:px-12 mb-12">
        <Link
          href="/artworks"
          className="text-[11px] tracking-[0.2em] uppercase text-ink-soft hover:text-clay transition-colors"
        >
          ← Back to Artworks
        </Link>

        <div className="mt-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            {album.location && (
              <p className="text-[11px] tracking-[0.25em] uppercase text-clay mb-3">
                {album.category} · {album.location}
              </p>
            )}
            <h1 className="font-serif text-[clamp(2.5rem,6vw,5rem)] text-ink leading-none">
              {album.names}
            </h1>
          </div>
          {album.descriptions && (
            <p className="text-ink-soft text-[15px] leading-relaxed max-w-md lg:text-right">
              {album.descriptions}
            </p>
          )}
        </div>
      </div>

      {/* Gallery — masonry-like grid */}
      <div className="px-6 lg:px-12">
        <div className="columns-1 sm:columns-2 xl:columns-3 gap-4 lg:gap-6">
          {album.images.map((url, i) => (
            <div
              key={i}
              className="mb-4 lg:mb-6 break-inside-avoid group cursor-pointer overflow-hidden bg-paper-warm"
            >
              <Image
                src={url}
                alt={`${album.names} — photo ${i + 1}`}
                width={800}
                height={1200}
                className="w-full h-auto group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="mt-24 py-16 px-6 lg:px-12 border-t border-line text-center">
        <p className="font-serif text-2xl lg:text-3xl text-ink mb-6">
          Want photos like these?
        </p>
        <Link
          href="/contact"
          className="text-[11px] tracking-[0.2em] uppercase text-clay border-b border-clay/40 pb-1 hover:text-ink hover:border-ink transition-all"
        >
          Get in Touch →
        </Link>
      </div>
    </div>
  );
}
