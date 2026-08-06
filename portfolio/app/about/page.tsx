import Link from "next/link";
import { education, certifications } from "@/lib/data";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="section">
      <div className="container-content max-w-3xl">
        <p className="eyebrow">About</p>
        <h1 className="mt-3 font-display text-4xl font-bold">Hi, I&apos;m Alex.</h1>

        <div className="mt-8 flex flex-col gap-6 text-ink-600 dark:text-ink-300">
          <p>
            I&apos;m a full-stack developer based in the Pacific Northwest, currently working freelance after
            three years as a software engineer at a logistics startup. I like problems with a real, measurable
            cost — hours lost to a bad workflow, money lost to a manual process — because they make it obvious
            whether the software actually helped.
          </p>

          <h2 className="mt-4 font-display text-xl font-semibold text-ink-900 dark:text-white">
            How I got here
          </h2>
          <p>
            I started programming in college by accident — an &quot;intro to CS&quot; elective that was
            supposed to be an easy credit turned into the thing I stayed up too late doing for fun. My first
            real project was a script to auto-sort my university&apos;s course catalog into a schedule that
            didn&apos;t have 8am classes. It was ugly, but it worked, and that was enough to hook me.
          </p>
          <p>
            After graduating, I spent three years at Northwind Digital building the routing and scheduling
            module for a logistics platform, which is where I learned most of what I know about databases
            under real load and APIs that other teams actually depend on. I went freelance in 2023 to work
            directly with founders and small teams, closer to the actual problem being solved.
          </p>

          <h2 className="mt-4 font-display text-xl font-semibold text-ink-900 dark:text-white">
            Development philosophy
          </h2>
          <p>
            I&apos;d rather ship something small and correct than something impressive and fragile. Most of my
            technical decisions come down to: what breaks first, and how loudly does it break? I write tests
            for the logic that would be expensive to get wrong, not for coverage numbers. And I try to leave
            every codebase a little more boring than I found it — boring is easy to maintain at 2am.
          </p>

          <h2 className="mt-4 font-display text-xl font-semibold text-ink-900 dark:text-white">
            Outside of code
          </h2>
          <p>
            When I&apos;m not at the keyboard, I&apos;m usually rock climbing, taking apart something
            mechanical I don&apos;t need to take apart, or reading through the release notes of tools I use
            daily — old habits from wanting to know how things work underneath.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          <div className="card p-6">
            <p className="eyebrow">Education</p>
            <p className="mt-3 font-display text-lg font-semibold">{education.degree}</p>
            <p className="text-sm text-ink-500 dark:text-ink-400">
              {education.school} · {education.period}
            </p>
          </div>
          <div className="card p-6">
            <p className="eyebrow">Certifications</p>
            <ul className="mt-3 flex flex-col gap-2 text-sm">
              {certifications.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14">
          <Link href="/contact" className="btn-primary">
            Get in touch
          </Link>
        </div>
      </div>
    </div>
  );
}
