import Link from "next/link";
import { projects, skillCategories } from "@/lib/data";
import { ProjectCard } from "@/components/ProjectCard";

export default function HomePage() {
  const featured = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <>
      <section className="section pt-20">
        <div className="container-content">
          <p className="eyebrow">Full-stack developer</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            Alex Morgan builds software that solves real problems.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink-600 dark:text-ink-300">
            I design and build full-stack web applications, APIs, and automation tools for startups and small
            teams — from first architecture decision to production deployment.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/projects" className="btn-primary">
              View Projects
            </Link>
            <Link href="/contact" className="btn-secondary">
              Contact Me
            </Link>
            <a href="/resume.pdf" className="btn-secondary" download>
              Download Resume
            </a>
          </div>
        </div>
      </section>

      <section className="border-y border-ink-100 py-14 dark:border-ink-800">
        <div className="container-content grid gap-8 sm:grid-cols-3">
          <div>
            <p className="font-display text-3xl font-bold">5+ yrs</p>
            <p className="text-sm text-ink-500 dark:text-ink-400">Building production software</p>
          </div>
          <div>
            <p className="font-display text-3xl font-bold">12+</p>
            <p className="text-sm text-ink-500 dark:text-ink-400">Client & freelance projects shipped</p>
          </div>
          <div>
            <p className="font-display text-3xl font-bold">40M+</p>
            <p className="text-sm text-ink-500 dark:text-ink-400">Events processed/month by systems I&apos;ve built</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-content">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2 className="mt-3 font-display text-3xl font-bold">Featured projects</h2>
            </div>
            <Link href="/projects" className="text-sm font-medium text-accent hover:underline">
              View all projects →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-ink-50 dark:bg-ink-900/40">
        <div className="container-content grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow">How I work</p>
            <h2 className="mt-3 font-display text-3xl font-bold">Problem first, code second</h2>
            <p className="mt-4 text-ink-600 dark:text-ink-300">
              Most of my best work started with a workflow that was broken, not a technology I wanted to try.
              I spend real time understanding what&apos;s actually going wrong before writing a line of code —
              then build the smallest thing that solves it well, and make sure it holds up once real users
              touch it.
            </p>
            <Link href="/about" className="mt-5 inline-block text-sm font-medium text-accent hover:underline">
              More about my approach →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {skillCategories.map((cat) => (
              <div key={cat.category} className="card p-5">
                <p className="font-display text-sm font-semibold">{cat.category}</p>
                <ul className="mt-3 flex flex-col gap-1.5 text-xs text-ink-500 dark:text-ink-400">
                  {cat.skills.slice(0, 4).map((s) => (
                    <li key={s.name}>{s.name}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section text-center">
        <div className="container-content">
          <h2 className="font-display text-3xl font-bold">Have a project in mind?</h2>
          <p className="mx-auto mt-4 max-w-md text-ink-600 dark:text-ink-300">
            I&apos;m currently available for freelance work and select full-time roles.
          </p>
          <Link href="/contact" className="btn-primary mt-8 inline-flex">
            Start a conversation
          </Link>
        </div>
      </section>
    </>
  );
}
