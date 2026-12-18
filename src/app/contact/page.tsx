import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Shot The Box. WhatsApp us to discuss your wedding day.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-24 lg:pt-32 px-6 lg:px-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left: text */}
        <div className="lg:col-span-5">
          <p className="text-[11px] tracking-[0.25em] uppercase text-clay mb-3">
            Contact
          </p>
          <h1 className="font-serif text-[clamp(2.5rem,5vw,4rem)] text-ink leading-tight mb-8">
            Let&apos;s plan
            <br />
            <em className="text-clay">your day</em>
          </h1>
          <div className="space-y-4 text-ink-soft text-[15px] leading-relaxed">
            <p>
              Every wedding is different. Tell me about yours and we&apos;ll
              figure out the rest together.
            </p>
            <p>
              Fill in the form and I&apos;ll get back to you on WhatsApp within
              24 hours.
            </p>
          </div>

          <div className="mt-10 space-y-3">
            <a
              href="https://wa.me/60136328253"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-ink hover:text-clay transition-colors"
            >
              <span className="text-[11px] tracking-[0.15em] uppercase text-ink-soft mr-3">
                WA
              </span>
              +60 13-632 8253
            </a>
            <a
              href="mailto:shotthebox@gmail.com"
              className="block text-ink hover:text-clay transition-colors"
            >
              <span className="text-[11px] tracking-[0.15em] uppercase text-ink-soft mr-3">
                EM
              </span>
              shotthebox@gmail.com
            </a>
          </div>
        </div>

        {/* Right: form */}
        <div className="lg:col-span-7">
          <form className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-[11px] tracking-[0.15em] uppercase text-ink-soft mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  required
                  className="w-full bg-transparent border-b border-line px-0 py-3 text-ink placeholder:text-ink-faint focus:border-clay focus:outline-none transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-[11px] tracking-[0.15em] uppercase text-ink-soft mb-2">
                  Phone *
                </label>
                <input
                  type="tel"
                  required
                  className="w-full bg-transparent border-b border-line px-0 py-3 text-ink placeholder:text-ink-faint focus:border-clay focus:outline-none transition-colors"
                  placeholder="+60"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-[11px] tracking-[0.15em] uppercase text-ink-soft mb-2">
                  Wedding Date
                </label>
                <input
                  type="date"
                  className="w-full bg-transparent border-b border-line px-0 py-3 text-ink focus:border-clay focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-[11px] tracking-[0.15em] uppercase text-ink-soft mb-2">
                  Location
                </label>
                <input
                  type="text"
                  className="w-full bg-transparent border-b border-line px-0 py-3 text-ink placeholder:text-ink-faint focus:border-clay focus:outline-none transition-colors"
                  placeholder="City / Venue"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] tracking-[0.15em] uppercase text-ink-soft mb-2">
                Service
              </label>
              <select className="w-full bg-transparent border-b border-line px-0 py-3 text-ink focus:border-clay focus:outline-none transition-colors">
                <option value="" className="bg-paper">Select</option>
                <option value="wedding" className="bg-paper">Wedding Photography</option>
                <option value="video" className="bg-paper">Wedding Videography</option>
                <option value="both" className="bg-paper">Photo + Video</option>
                <option value="engagement" className="bg-paper">Engagement</option>
                <option value="other" className="bg-paper">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] tracking-[0.15em] uppercase text-ink-soft mb-2">
                Tell me about your day
              </label>
              <textarea
                rows={5}
                className="w-full bg-transparent border-b border-line px-0 py-3 text-ink placeholder:text-ink-faint focus:border-clay focus:outline-none transition-colors resize-none"
                placeholder="Venue, guest count, anything special..."
              />
            </div>

            <button
              type="button"
              className="mt-4 px-10 py-4 bg-ink text-paper text-[11px] tracking-[0.2em] uppercase hover:bg-clay transition-all duration-300"
            >
              Send via WhatsApp →
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
