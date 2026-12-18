import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About",
  description:
    "Afiq Sam — wedding photographer based in Cyberjaya, Malaysia. 10+ years capturing love stories.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 lg:pt-32 px-6 lg:px-12">
      <div className="mb-16">
        <p className="text-[11px] tracking-[0.25em] uppercase text-clay mb-3">
          About
        </p>
        <h1 className="font-serif text-[clamp(2.5rem,6vw,5rem)] text-ink leading-none">
          Hi, I&apos;m <em className="text-clay">Afiq</em>
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Photo */}
        <div className="lg:col-span-5">
          <div className="aspect-[3/4] bg-paper-warm sticky top-24 overflow-hidden">
            <Image
              src="/images/profile.jpg"
              alt="Afiq Sam — Wedding Photographer"
              width={1009}
              height={1475}
              className="w-full h-full object-cover object-top"
              priority
            />
          </div>
        </div>

        {/* Bio */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-6 text-ink-soft leading-[1.8] text-[15px]">
            <p className="text-ink text-lg leading-relaxed">
              Wedding photographer based in Cyberjaya, Malaysia. Over 10 years
              documenting love stories from intimate kampung ceremonies to grand
              ballroom celebrations.
            </p>
            <p>
              My approach is documentary — I stay out of the way and let your
              day unfold naturally. No stiff poses, no forced smiles. Just real
              moments, caught with a fine art eye.
            </p>
            <p>
              I believe the best wedding photos happen in the in-between: the
              quiet seconds before you walk down the aisle, the way your dad
              squeezes your hand, the laughter that erupts during speeches.
              That&apos;s what I&apos;m here for.
            </p>
            <p>
              Based in Cyberjaya but I travel everywhere in Malaysia (and
              beyond, if you ask nicely). Every wedding is different, and
              that&apos;s exactly why I love this work.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 pt-8 border-t border-line">
            <div>
              <p className="font-serif text-3xl lg:text-4xl text-ink">10+</p>
              <p className="text-[11px] tracking-[0.15em] uppercase text-ink-soft mt-1">
                Years
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl lg:text-4xl text-ink">300+</p>
              <p className="text-[11px] tracking-[0.15em] uppercase text-ink-soft mt-1">
                Weddings
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl lg:text-4xl text-ink">All MY</p>
              <p className="text-[11px] tracking-[0.15em] uppercase text-ink-soft mt-1">
                Coverage
              </p>
            </div>
          </div>

          <div className="pt-4">
            <Link
              href="/contact"
              className="text-[11px] tracking-[0.2em] uppercase text-clay border-b border-clay/40 pb-1 hover:text-ink hover:border-ink transition-all"
            >
              Work With Me →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
