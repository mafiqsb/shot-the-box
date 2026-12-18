import type { Metadata } from "next";
import Link from "next/link";
import { getPosts } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "Journal",
  description: "Photography tips, behind-the-scenes, and stories by Afiq Sam.",
};


export const instant = false;

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <div className="min-h-screen pt-24 lg:pt-32 px-6 lg:px-12">
      <div className="flex items-baseline justify-between mb-16">
        <div>
          <p className="text-[11px] tracking-[0.25em] uppercase text-clay mb-3">
            Writing
          </p>
          <h1 className="font-serif text-[clamp(2.5rem,6vw,5rem)] text-ink leading-none">
            Journal
          </h1>
        </div>
        <p className="hidden lg:block text-ink-soft text-sm max-w-xs text-right">
          Thoughts on photography, weddings, and everything in between.
        </p>
      </div>

      {posts.length === 0 ? (
        <div className="py-24 text-center max-w-4xl">
          <p className="font-serif text-2xl text-ink-soft">Nothing published yet.</p>
          <p className="mt-3 text-ink-faint text-sm">
            I&apos;m working on some articles. Check back soon.
          </p>
        </div>
      ) : (
        <div className="max-w-4xl">
          {posts.map((post, i) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className={`group block py-10 cursor-pointer ${
                i === posts.length - 1 ? "border-t border-b border-line" : "border-t border-line"
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8 mb-3">
                {post.category && (
                  <span className="text-[11px] tracking-[0.15em] uppercase text-clay w-24">
                    {post.category}
                  </span>
                )}
                <span className="text-ink-soft text-sm">
                  {post.published_at
                    ? new Date(post.published_at).toLocaleDateString("en-MY", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })
                    : ""}
                </span>
              </div>
              <h2 className="font-serif text-2xl lg:text-3xl text-ink group-hover:text-clay transition-colors leading-snug">
                {post.title}
              </h2>
              {post.excerpt && (
                <p className="mt-3 text-ink-soft text-[15px] leading-relaxed max-w-2xl">
                  {post.excerpt}
                </p>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
