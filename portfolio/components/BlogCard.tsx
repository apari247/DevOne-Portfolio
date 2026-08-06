import Link from "next/link";
import type { BlogPost } from "@/lib/data";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="card focus-ring group flex flex-col gap-3 p-6 transition-transform hover:-translate-y-1"
    >
      <div className="flex flex-wrap items-center gap-3 text-xs text-ink-400">
        <span className="tag">{post.tag}</span>
        <span>
          {new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
        </span>
        <span>·</span>
        <span>{post.readTime}</span>
      </div>
      <h3 className="font-display text-lg font-semibold group-hover:text-accent">{post.title}</h3>
      <p className="text-sm text-ink-600 dark:text-ink-300">{post.excerpt}</p>
      <span className="mt-auto text-sm font-medium text-accent">Read article →</span>
    </Link>
  );
}
