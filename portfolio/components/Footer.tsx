const socials = [
  { label: "GitHub", href: "https://github.com/example" },
  { label: "LinkedIn", href: "https://linkedin.com/in/example" },
  { label: "Twitter / X", href: "https://twitter.com/example" },
];

export function Footer() {
  return (
    <footer className="border-t border-ink-100 dark:border-ink-800">
      <div className="container-content flex flex-col gap-6 py-12 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-base font-bold">
            alex<span className="text-accent">.</span>dev
          </p>
          <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">
            Full-stack developer. Building things that solve real problems.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-500 dark:text-ink-400">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="focus-ring rounded hover:text-accent"
            >
              {s.label}
            </a>
          ))}
          <a href="mailto:hello@alexmorgan.dev" className="focus-ring rounded hover:text-accent">
            hello@alexmorgan.dev
          </a>
        </div>
      </div>
      <div className="container-content border-t border-ink-100 py-6 text-xs text-ink-400 dark:border-ink-800 dark:text-ink-500">
        © {new Date().getFullYear()} Alex Morgan. Built with Next.js and Tailwind CSS.
      </div>
    </footer>
  );
}
