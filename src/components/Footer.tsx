import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-moody text-paper">
      <div className="px-6 lg:px-12 py-16 lg:py-20">
        {/* Big email CTA */}
        <div className="mb-16">
          <p className="text-[11px] tracking-[0.25em] uppercase text-clay-soft mb-4">
            Say Hello
          </p>
          <a
            href="mailto:shotthebox@gmail.com"
            className="font-serif text-[clamp(1.75rem,4vw,3.5rem)] text-paper hover:text-clay-soft transition-colors leading-tight"
          >
            shotthebox@gmail.com
          </a>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8 pt-8 border-t border-moody-soft">
          <div>
            <span className="font-serif text-xl text-paper">Shot The Box</span>
            <p className="mt-2 text-paper/50 text-sm">
              Wedding photography · Cyberjaya, Malaysia
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/artworks" className="text-[11px] tracking-[0.15em] uppercase text-paper/50 hover:text-paper transition-colors">
              Work
            </Link>
            <Link href="/films" className="text-[11px] tracking-[0.15em] uppercase text-paper/50 hover:text-paper transition-colors">
              Films
            </Link>
            <Link href="/blog" className="text-[11px] tracking-[0.15em] uppercase text-paper/50 hover:text-paper transition-colors">
              Journal
            </Link>
            <Link href="/about" className="text-[11px] tracking-[0.15em] uppercase text-paper/50 hover:text-paper transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-[11px] tracking-[0.15em] uppercase text-paper/50 hover:text-paper transition-colors">
              Contact
            </Link>
          </div>

          <div className="text-right">
            <div className="flex gap-4 justify-end mb-3">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-[11px] tracking-[0.15em] uppercase text-paper/50 hover:text-clay-soft transition-colors">
                IG
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-[11px] tracking-[0.15em] uppercase text-paper/50 hover:text-clay-soft transition-colors">
                FB
              </a>
              <a href="https://wa.me/60136328253" target="_blank" rel="noopener noreferrer" className="text-[11px] tracking-[0.15em] uppercase text-paper/50 hover:text-clay-soft transition-colors">
                WA
              </a>
            </div>
            <p className="text-paper/40 text-xs">
              © 2025 · Afiq Sam · SSM MA0309203-K
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
