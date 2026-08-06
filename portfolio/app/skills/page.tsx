import { skillCategories } from "@/lib/data";
import { SkillCategoryCard } from "@/components/SkillCategoryCard";

export const metadata = { title: "Skills" };

export default function SkillsPage() {
  return (
    <div className="section">
      <div className="container-content">
        <p className="eyebrow">Capabilities</p>
        <h1 className="mt-3 font-display text-4xl font-bold">Skills</h1>
        <p className="mt-4 max-w-xl text-ink-600 dark:text-ink-300">
          Tools and technologies I use in production, not just a checklist of things I&apos;ve tried once.
        </p>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {skillCategories.map((cat) => (
            <SkillCategoryCard key={cat.category} category={cat} />
          ))}
        </div>
      </div>
    </div>
  );
}
