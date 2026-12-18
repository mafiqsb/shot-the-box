import type { Metadata } from "next";
import Link from "next/link";
import { getFeaturedAlbums } from "@/lib/supabase";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Shot The Box — Wedding Photographer",
  description:
    "Wedding photography & videography by Afiq Sam. Based in Cyberjaya, covering all of Malaysia. 10+ years capturing your special day.",
};


export const instant = false;

export default async function Home() {
  const featured = await getFeaturedAlbums();

  return (
    <>
      {/* Hero — asymmetric, light & airy */}
      <section className="relative min-h-screen grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Text */}
        <div className="lg:col-span-5 flex flex-col justify-end pb-16 lg:pb-24 pt-32 lg:pt-0 px-6 lg:pl-12 lg:pr-8 order-2 lg:order-1">
          <div className="animate-slide-right">
            <p className="text-[11px] tracking-[0.25em] uppercase text-clay mb-6">
              Cyberjaya · Malaysia
            </p>
            <h1 className="font-serif text-[clamp(3rem,7vw,5.5rem)] leading-[0.95] text-ink">
              Your story,
              <br />
              <em className="text-clay">captured</em>
              <br />
              forever.
            </h1>
            <p className="mt-8 text-ink-soft text-[15px] leading-relaxed max-w-sm">
              Wedding photographer with 10+ years documenting love stories
              across Malaysia. Documentary style, fine art finish.
            </p>
            <div className="mt-10 flex items-center gap-6">
              <Link
                href="/artworks"
                className="text-[11px] tracking-[0.2em] uppercase text-ink border-b border-ink/20 pb-1 hover:border-clay hover:text-clay transition-all"
              >
                View Work
              </Link>
              <Link
                href="/contact"
                className="text-[11px] tracking-[0.2em] uppercase text-clay border-b border-clay/40 pb-1 hover:border-ink hover:text-ink transition-all"
              >
                Enquire
              </Link>
            </div>
          </div>
        </div>

        {/* Right: Image area */}
        <div className="lg:col-span-7 relative order-1 lg:order-2 min-h-[60vh] lg:min-h-screen bg-paper-warm overflow-hidden">
          {featured[0]?.cover_image && (
            <Image
              src={featured[0].cover_image}
              alt={featured[0].names}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-paper via-paper/10 to-transparent lg:from-paper lg:via-transparent" />
        </div>

        <div className="absolute bottom-6 left-6 lg:left-12 hidden lg:flex items-center gap-3">
          <div className="w-8 h-px bg-ink-faint" />
          <span className="text-[10px] tracking-[0.2em] uppercase text-ink-faint">
            Scroll
          </span>
        </div>
      </section>

      {/* Statement */}
      <section className="py-24 lg:py-36 px-6 lg:px-12 border-t border-line">
        <div className="max-w-5xl">
          <p className="font-serif text-[clamp(1.75rem,4vw,3rem)] leading-[1.3] text-ink">
            I don&apos;t just take photos. I document the{" "}
            <em className="text-clay">in-between moments</em> — the nervous
            laughter, the tears during vows, the dance floor chaos at 2am. The
            stuff you&apos;ll actually remember.
          </p>
          <p className="mt-8 text-ink-soft text-sm tracking-wide">
            — Afiq Sam, founder of Shot The Box
          </p>
        </div>
      </section>

      {/* Featured work */}
      <section className="pb-24 lg:pb-36 px-6 lg:px-12">
        <div className="flex items-baseline justify-between mb-12">
          <h2 className="font-serif text-3xl lg:text-4xl text-ink">
            Recent Work
          </h2>
          <Link
            href="/artworks"
            className="text-[11px] tracking-[0.2em] uppercase text-ink-soft hover:text-clay transition-colors"
          >
            All Albums →
          </Link>
        </div>

        <div className="grid grid-cols-12 gap-4 lg:gap-6">
          {featured.map((album, i) => {
            const layouts = [
              { col: "col-span-12 lg:col-span-8", aspect: "aspect-[16/10]" },
              { col: "col-span-6 lg:col-span-4", aspect: "aspect-[3/4]" },
              { col: "col-span-6 lg:col-span-4", aspect: "aspect-square" },
            ];
            const l = layouts[i % layouts.length];

            return (
              <Link
                key={album.id}
                href={`/artworks/${album.slug}`}
                className={`${l.col} group cursor-pointer`}
              >
                <div className={`relative ${l.aspect} bg-paper-warm overflow-hidden`}>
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
                  <div className="absolute bottom-0 left-0 p-6 lg:p-8">
                    <p className="text-[10px] tracking-[0.2em] uppercase text-clay-soft mb-2">
                      {album.category}
                    </p>
                    <p className="font-serif text-2xl lg:text-3xl text-paper drop-shadow-lg">
                      {album.names}
                    </p>
                    {album.location && (
                      <p className="text-paper/70 text-sm mt-1">{album.location}</p>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Films teaser — moody dark section */}
      <section className="bg-moody text-paper">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="relative min-h-[50vh] lg:min-h-[70vh] bg-moody-soft flex items-center justify-center">
            <div className="w-20 h-20 rounded-full border border-paper/20 flex items-center justify-center hover:border-clay-soft hover:scale-110 transition-all cursor-pointer">
              <svg className="w-7 h-7 text-paper ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-moody/40 to-transparent" />
          </div>
          <div className="flex flex-col justify-center px-6 lg:px-16 py-16 lg:py-0">
            <p className="text-[11px] tracking-[0.25em] uppercase text-clay-soft mb-4">
              Videography
            </p>
            <h2 className="font-serif text-3xl lg:text-5xl text-paper leading-tight">
              Wedding films
              <br />
              that move.
            </h2>
            <p className="mt-6 text-paper/60 leading-relaxed max-w-md">
              Not just a highlight reel. Cinematic storytelling that captures
              the sound, the emotion, the energy of your day.
            </p>
            <Link
              href="/films"
              className="mt-8 text-[11px] tracking-[0.2em] uppercase text-paper border-b border-paper/30 pb-1 w-fit hover:border-clay-soft hover:text-clay-soft transition-all"
            >
              Watch Films →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 lg:py-36 px-6 lg:px-12 border-t border-line text-center">
        <p className="text-[11px] tracking-[0.25em] uppercase text-clay mb-6">
          Available for 2025 & 2026
        </p>
        <h2 className="font-serif text-[clamp(2rem,5vw,4rem)] text-ink leading-tight max-w-3xl mx-auto">
          Let&apos;s make something{" "}
          <em className="text-clay">beautiful</em> together.
        </h2>
        <Link
          href="/contact"
          className="inline-block mt-10 px-10 py-4 bg-ink text-paper text-[11px] tracking-[0.2em] uppercase hover:bg-clay transition-all duration-300"
        >
          Start the Conversation
        </Link>
      </section>
    </>
  );
}
