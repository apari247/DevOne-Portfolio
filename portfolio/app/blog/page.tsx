import { blogPosts } from "@/lib/data";
import { BlogCard } from "@/components/BlogCard";

export const metadata = { title: "Blog" };

export default function BlogPage() {
  return (
    <div className="section">
      <div className="container-content">
        <p className="eyebrow">Writing</p>
        <h1 className="mt-3 font-display text-4xl font-bold">Blog</h1>
        <p className="mt-4 max-w-xl text-ink-600 dark:text-ink-300">
          Notes on problems I&apos;ve hit, decisions I&apos;ve made, and things I&apos;d do differently next
          time.
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {blogPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
}
