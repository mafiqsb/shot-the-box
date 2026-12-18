import type { Metadata } from "next";
import Link from "next/link";
import { getPostBySlug } from "@/lib/supabase";
import { notFound } from "next/navigation";


type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Not Found" };
  return {
    title: post.title,
    description: post.excerpt || undefined,
    openGraph: {
      title: post.title,
      description: post.excerpt || undefined,
      type: "article",
      images: post.cover_image ? [{ url: post.cover_image }] : undefined,
    },
  };
}

export const instant = false;

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  return (
    <div className="min-h-screen pt-24 lg:pt-32 px-6 lg:px-12">
      <article className="max-w-3xl mx-auto">
        <Link
          href="/blog"
          className="text-[11px] tracking-[0.2em] uppercase text-ink-soft hover:text-clay transition-colors"
        >
          ← Back to Journal
        </Link>

        <div className="mt-8 mb-12">
          {post.category && (
            <p className="text-[11px] tracking-[0.25em] uppercase text-clay mb-3">
              {post.category}
            </p>
          )}
          <h1 className="font-serif text-[clamp(2rem,5vw,3.5rem)] text-ink leading-tight">
            {post.title}
          </h1>
          {post.published_at && (
            <p className="mt-4 text-ink-soft text-sm">
              {new Date(post.published_at).toLocaleDateString("en-MY", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          )}
        </div>

        {post.cover_image && (
          <div className="mb-12 aspect-[16/9] bg-paper-warm overflow-hidden">
            <img
              src={post.cover_image}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {post.content && (
          <div
            className="prose prose-lg max-w-none text-ink-soft leading-[1.8] [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:text-ink [&_h2]:mt-10 [&_h2]:mb-4 [&_h3]:font-serif [&_h3]:text-xl [&_h3]:text-ink [&_h3]:mt-8 [&_h3]:mb-3 [&_p]:mb-5 [&_a]:text-clay [&_a]:underline [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-5 [&_li]:mb-2"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        )}

        <div className="mt-16 pt-8 border-t border-line">
          <Link
            href="/contact"
            className="text-[11px] tracking-[0.2em] uppercase text-clay border-b border-clay/40 pb-1 hover:text-ink hover:border-ink transition-all"
          >
            Let&apos;s Talk →
          </Link>
        </div>
      </article>
    </div>
  );
}
