# Developer Portfolio

A premium, multi-page developer portfolio built with Next.js 14 (App Router), TypeScript, and Tailwind CSS.
Dark/light mode, responsive layout, accessible markup, and SEO metadata are wired up out of the box.

## Pages

| Route | Purpose |
|---|---|
| `/` | Hero, stats, featured projects, approach, contact CTA |
| `/about` | Bio, journey, philosophy, education/certifications |
| `/projects` | Full project grid |
| `/projects/[slug]` | Case-study detail page per project |
| `/skills` | Skills grouped by category with proficiency |
| `/experience` | Work history timeline + certifications + resume download |
| `/blog` | Article list |
| `/blog/[slug]` | Article detail (placeholder body — see below) |
| `/services` | Freelance service offerings |
| `/contact` | Contact info + form |

## 1. Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## 2. Replace the placeholder content

Everything — projects, skills, experience, blog posts, services — lives in **`lib/data.ts`**. Edit that one
file to swap in your real information; every page reads from it, so nothing else needs to change.

Personal details that live outside `lib/data.ts`:
- **Name, title, bio copy**: `app/page.tsx` (hero) and `app/about/page.tsx`
- **Email / social links**: `components/Footer.tsx` and `app/contact/page.tsx`
- **Site metadata (title, description, domain)**: `app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts`
  (replace `https://example.com` with your real domain in the last two)

## 3. Add your resume

The "Download Resume" buttons link to `/resume.pdf`. Add your actual resume file at:

```
public/resume.pdf
```

## 4. Add real project screenshots

Project cards currently render a colored placeholder (initials on a gradient) instead of a screenshot —
see the comment in `components/ProjectCard.tsx`. To use real images:

1. Add screenshots to `public/projects/`
2. Add an `image` field to each project in `lib/data.ts`
3. Swap the placeholder `<div>` in `components/ProjectCard.tsx` (and `app/projects/[slug]/page.tsx`) for
   `next/image`

## 5. Wire up the contact form

`components/ContactForm.tsx` currently simulates a submission (no email actually sends). Pick one:

- **Formspree / Web3Forms** — point the form's `action` at their endpoint, no backend code needed
- **Next.js API route** — add `app/api/contact/route.ts` that sends via Resend/SendGrid/Nodemailer, and
  `fetch('/api/contact', ...)` from the form's submit handler
- **Netlify Forms** — if deploying to Netlify, add a `data-netlify="true"` attribute and a hidden
  `form-name` input

## 6. Add full blog article content

`app/blog/[slug]/page.tsx` currently renders a placeholder box where the article body goes. For real
articles, either write the body directly in that component (per-post `if`/`switch` on `slug`, or a
`content` field in `lib/data.ts`), or move to MDX with `@next/mdx` if you want writing posts to feel more
like writing markdown files.

## 7. Deploy to Netlify

This project is configured for **static export** (`output: "export"` in `next.config.js`) — `npm run build`
produces a plain HTML/CSS/JS folder at `out/` with no Node server required, which is what makes it deployable
to Netlify (or any static host) with no platform-specific runtime.

**Option A — instant, no account setup to try it:**
Run `npm run build` locally, then drag the resulting `out/` folder onto https://app.netlify.com/drop.
You'll get a live URL immediately.

**Option B — connect a GitHub repo (recommended — auto-redeploys on every push):**
1. Push this project to a GitHub repo
2. In Netlify: **Add new site → Import an existing project** → pick the repo
3. Netlify reads `netlify.toml` automatically (`npm run build`, publish `out/`) — no manual config needed

**Option C — CLI:**
```bash
npm i -g netlify-cli
npm run build
netlify deploy --dir=out          # preview
netlify deploy --dir=out --prod   # production
```

### Contact form on Netlify
`components/ContactForm.tsx` is wired for **Netlify Forms** (`data-netlify="true"`) — no backend code needed.
Netlify detects the form automatically at build/deploy time from the static HTML. It will **not** work in
local dev (`npm run dev`) or on any host other than Netlify, since it depends on Netlify's form backend —
that's expected, not a bug. Submissions show up under Site settings → Forms in your Netlify dashboard.

### Deploying elsewhere instead
Because this is a static export, the `out/` folder also works unmodified on Vercel, GitHub Pages, Cloudflare
Pages, or any static host — just skip the Netlify-specific form wiring and swap in that host's form handler
(or Formspree/Web3Forms) if needed.

## Tech stack

- **Next.js 14** (App Router, static generation for project/blog detail pages via `generateStaticParams`)
- **TypeScript**
- **Tailwind CSS** (custom `ink`/`accent` color scale in `tailwind.config.ts`)
- **next-themes** for dark/light mode
- Zero other runtime dependencies — no component library, so the design stays yours to adjust
