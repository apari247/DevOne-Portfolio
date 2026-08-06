import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { blogPosts } from "@/lib/data";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  return (
    <article className="section">
      <div className="container-content max-w-2xl">
        <Link href="/blog" className="text-sm font-medium text-accent hover:underline">
          ← All articles
        </Link>
        <div className="mt-6 flex items-center gap-3 text-xs text-ink-400">
          <span className="tag">{post.tag}</span>
          <span>
            {new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
          </span>
          <span>·</span>
          <span>{post.readTime}</span>
        </div>
        <h1 className="mt-4 font-display text-3xl font-bold sm:text-4xl">{post.title}</h1>
        <p className="mt-6 text-lg text-ink-600 dark:text-ink-300">{post.excerpt}</p>
        <div className="mt-8 rounded-xl border border-dashed border-ink-200 p-6 text-sm text-ink-500 dark:border-ink-700 dark:text-ink-400">
          Full article content goes here. Replace this block with the written post — everything you put in
          this component renders as the article body, so plain paragraphs, code blocks, or MDX all work.
        </div>
      </div>
    </article>
  );
}
