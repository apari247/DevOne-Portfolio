import { ContactForm } from "@/components/ContactForm";

export const metadata = { title: "Contact" };

const links = [
  { label: "Email", value: "hello@alexmorgan.dev", href: "mailto:hello@alexmorgan.dev" },
  { label: "LinkedIn", value: "linkedin.com/in/alexmorgan", href: "https://linkedin.com/in/example" },
  { label: "GitHub", value: "github.com/alexmorgan", href: "https://github.com/example" },
];

export default function ContactPage() {
  return (
    <div className="section">
      <div className="container-content grid gap-12 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Get in touch</p>
          <h1 className="mt-3 font-display text-4xl font-bold">Let&apos;s build something</h1>
          <p className="mt-4 max-w-md text-ink-600 dark:text-ink-300">
            Whether it&apos;s a full product build, an API, or a workflow that needs automating — tell me what
            you&apos;re working on.
          </p>

          <div className="mt-8 flex items-center gap-2 rounded-lg border border-ink-100 bg-ink-50 px-4 py-3 text-sm dark:border-ink-800 dark:bg-ink-900">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            Currently available for freelance projects and select full-time roles
          </div>

          <div className="mt-8 flex flex-col gap-3">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="focus-ring flex items-center justify-between rounded-lg border border-ink-100 px-4 py-3 text-sm hover:border-accent dark:border-ink-800"
              >
                <span className="text-ink-500 dark:text-ink-400">{l.label}</span>
                <span className="font-medium">{l.value}</span>
              </a>
            ))}
          </div>
        </div>

        <ContactForm />
      </div>
    </div>
  );
}
