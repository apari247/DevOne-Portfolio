import { projects } from "@/lib/data";
import { ProjectCard } from "@/components/ProjectCard";

export const metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <div className="section">
      <div className="container-content">
        <p className="eyebrow">Work</p>
        <h1 className="mt-3 font-display text-4xl font-bold">Projects</h1>
        <p className="mt-4 max-w-xl text-ink-600 dark:text-ink-300">
          A selection of projects across SaaS products, automation systems, and client work — each one solving
          a specific, real-world problem.
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
