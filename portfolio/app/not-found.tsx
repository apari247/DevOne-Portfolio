import Link from "next/link";

export default function NotFound() {
  return (
    <div className="section text-center">
      <div className="container-content">
        <p className="eyebrow">404</p>
        <h1 className="mt-3 font-display text-3xl font-bold">Page not found</h1>
        <p className="mt-3 text-ink-600 dark:text-ink-300">The page you&apos;re looking for doesn&apos;t exist.</p>
        <Link href="/" className="btn-primary mt-8 inline-flex">
          Back home
        </Link>
      </div>
    </div>
  );
}
