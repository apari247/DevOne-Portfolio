import { experience, certifications } from "@/lib/data";
import { Timeline } from "@/components/Timeline";

export const metadata = { title: "Experience" };

export default function ExperiencePage() {
  return (
    <div className="section">
      <div className="container-content max-w-3xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Career</p>
            <h1 className="mt-3 font-display text-4xl font-bold">Experience</h1>
          </div>
          <a href="/resume.pdf" download className="btn-secondary">
            Download resume
          </a>
        </div>

        <div className="mt-14">
          <Timeline items={experience} />
        </div>

        <div className="mt-14 card p-6">
          <p className="eyebrow">Certifications</p>
          <ul className="mt-3 flex flex-col gap-2 text-sm text-ink-600 dark:text-ink-300">
            {certifications.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
