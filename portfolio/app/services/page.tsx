import Link from "next/link";
import { services } from "@/lib/data";

export const metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <div className="section">
      <div className="container-content">
        <p className="eyebrow">Freelance</p>
        <h1 className="mt-3 font-display text-4xl font-bold">Services</h1>
        <p className="mt-4 max-w-xl text-ink-600 dark:text-ink-300">
          I take on a limited number of freelance engagements at a time so each project gets real attention.
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {services.map((s) => (
            <div key={s.name} className="card p-6">
              <h3 className="font-display text-lg font-semibold">{s.name}</h3>
              <p className="mt-2 text-sm text-ink-600 dark:text-ink-300">{s.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-12">
          <Link href="/contact" className="btn-primary">
            Start a project
          </Link>
        </div>
      </div>
    </div>
  );
}
