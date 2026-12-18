import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <p className="text-[11px] tracking-[0.25em] uppercase text-clay mb-4">
        404
      </p>
      <h1 className="font-serif text-5xl md:text-6xl text-ink mb-6">
        Page Not Found
      </h1>
      <p className="text-ink-soft mb-10">
        The page you&apos;re looking for doesn&apos;t exist.
      </p>
      <Link
        href="/"
        className="px-8 py-3 bg-ink text-paper text-[11px] tracking-[0.2em] uppercase hover:bg-clay transition-all duration-300"
      >
        Back Home
      </Link>
    </div>
  );
}
