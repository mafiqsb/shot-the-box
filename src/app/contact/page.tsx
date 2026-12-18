import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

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
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
