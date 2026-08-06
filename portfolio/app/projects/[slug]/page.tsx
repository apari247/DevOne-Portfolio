import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { projects } from "@/lib/data";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return {};
  return { title: project.name, description: project.tagline };
}

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();

  return (
    <div className="section">
      <div className="container-content max-w-3xl">
        <Link href="/projects" className="text-sm font-medium text-accent hover:underline">
          ← All projects
        </Link>

        <div
          className="mt-6 flex h-56 items-center justify-center rounded-2xl"
          style={{ background: `linear-gradient(135deg, ${project.accent}22, ${project.accent}05)` }}
        >
          <span className="font-display text-4xl font-bold" style={{ color: project.accent }}>
            {project.name}
          </span>
        </div>

        <p className="eyebrow mt-8">{project.role}</p>
        <h1 className="mt-3 font-display text-4xl font-bold">{project.name}</h1>
        <p className="mt-3 text-lg text-ink-600 dark:text-ink-300">{project.tagline}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>

        <div className="mt-6 flex gap-4">
          <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-primary">
            Live demo
          </a>
          <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn-secondary">
            GitHub repo
          </a>
        </div>

        <div className="mt-14 flex flex-col gap-12">
          <section>
            <h2 className="font-display text-2xl font-bold">Overview</h2>
            <p className="mt-3 text-ink-600 dark:text-ink-300">{project.description}</p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">The problem</h2>
            <p className="mt-3 text-ink-600 dark:text-ink-300">{project.problem}</p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">The solution</h2>
            <p className="mt-3 text-ink-600 dark:text-ink-300">{project.solution}</p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">Key features</h2>
            <ul className="mt-3 flex flex-col gap-2">
              {project.features.map((f) => (
                <li key={f} className="flex gap-2 text-ink-600 dark:text-ink-300">
                  <span className="mt-2.5 h-1 w-1 flex-shrink-0 rounded-full bg-accent" />
                  {f}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">Architecture</h2>
            <p className="mt-3 text-ink-600 dark:text-ink-300">{project.architecture}</p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">Challenges &amp; how they were solved</h2>
            <div className="mt-4 flex flex-col gap-6">
              {project.challenges.map((c, i) => (
                <div key={i} className="card p-6">
                  <p className="text-sm font-semibold text-ink-900 dark:text-white">Challenge</p>
                  <p className="mt-1 text-sm text-ink-600 dark:text-ink-300">{c.challenge}</p>
                  <p className="mt-4 text-sm font-semibold text-ink-900 dark:text-white">Resolution</p>
                  <p className="mt-1 text-sm text-ink-600 dark:text-ink-300">{c.resolution}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">Results</h2>
            <ul className="mt-3 flex flex-col gap-2">
              {project.results.map((r) => (
                <li key={r} className="flex gap-2 text-ink-600 dark:text-ink-300">
                  <span className="mt-2.5 h-1 w-1 flex-shrink-0 rounded-full bg-accent" />
                  {r}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
