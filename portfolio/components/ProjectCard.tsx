import Link from "next/link";
import type { Project } from "@/lib/data";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card group flex flex-col overflow-hidden transition-transform hover:-translate-y-1">
      <Link href={`/projects/${project.slug}`} className="focus-ring block">
        {/* Placeholder cover art — swap for a real project screenshot (next/image) */}
        <div
          className="flex h-44 items-center justify-center"
          style={{ background: `linear-gradient(135deg, ${project.accent}22, ${project.accent}05)` }}
        >
          <span className="font-display text-3xl font-bold" style={{ color: project.accent }}>
            {project.name}
          </span>
        </div>
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div>
          <Link href={`/projects/${project.slug}`} className="focus-ring rounded">
            <h3 className="font-display text-lg font-semibold group-hover:text-accent">{project.name}</h3>
          </Link>
          <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">{project.tagline}</p>
        </div>
        <p className="text-sm text-ink-600 dark:text-ink-300">{project.description}</p>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.stack.slice(0, 4).map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
        <div className="mt-auto flex items-center gap-4 pt-3 text-sm font-medium">
          <Link href={`/projects/${project.slug}`} className="focus-ring rounded text-accent hover:underline">
            Case study →
          </Link>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="focus-ring rounded text-ink-500 hover:text-ink-900 dark:text-ink-400 dark:hover:text-white"
          >
            Live
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="focus-ring rounded text-ink-500 hover:text-ink-900 dark:text-ink-400 dark:hover:text-white"
          >
            GitHub
          </a>
        </div>
      </div>
    </article>
  );
}
