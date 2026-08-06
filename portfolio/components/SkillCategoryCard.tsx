import type { SkillCategory } from "@/lib/data";

const levelWidth: Record<string, string> = {
  Expert: "w-[95%]",
  Advanced: "w-[80%]",
  Working: "w-[55%]",
};

export function SkillCategoryCard({ category }: { category: SkillCategory }) {
  return (
    <div className="card p-6">
      <h3 className="font-display text-lg font-semibold">{category.category}</h3>
      <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">{category.description}</p>
      <ul className="mt-6 flex flex-col gap-5">
        {category.skills.map((skill) => (
          <li key={skill.name}>
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-medium">{skill.name}</span>
              <span className="font-mono text-[11px] text-ink-400">{skill.level}</span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-ink-100 dark:bg-ink-800">
              <div className={`h-full rounded-full bg-accent ${levelWidth[skill.level]}`} />
            </div>
            <p className="mt-1.5 text-xs text-ink-500 dark:text-ink-400">{skill.note}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
