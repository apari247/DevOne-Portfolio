import type { ExperienceItem } from "@/lib/data";

export function Timeline({ items }: { items: ExperienceItem[] }) {
  return (
    <ol className="relative border-l border-ink-200 pl-8 dark:border-ink-800">
      {items.map((item, i) => (
        <li key={i} className="mb-12 last:mb-0">
          <span className="absolute -left-[7px] mt-1.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-accent dark:border-ink-950" />
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-ink-400">{item.period}</span>
            <span className="tag">{item.type}</span>
          </div>
          <h3 className="mt-2 font-display text-lg font-semibold">{item.role}</h3>
          <p className="text-sm font-medium text-accent">{item.org}</p>
          <p className="mt-2 text-sm text-ink-600 dark:text-ink-300">{item.summary}</p>
          <ul className="mt-3 flex flex-col gap-1.5">
            {item.highlights.map((h, hi) => (
              <li key={hi} className="flex gap-2 text-sm text-ink-600 dark:text-ink-300">
                <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-ink-400" />
                {h}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
