# AuraDent AGENTS.md

## Critical Scope Boundary

This is a **marketing website only**. The clinical product must **never** be built here. No auth, no dashboards, no patient records, no AI calls, no PMS integrations, no databases.

The master spec and all copy lives in `website/AuroDent.md` — read it before building anything.

## Tech Stack

- **Next.js 16.2.10** App Router with TypeScript strict mode — **this has breaking changes from v15.** Read `node_modules/next/dist/docs/` before writing Next.js code.
- **Tailwind CSS v4** — CSS-based config via `@theme` blocks in `globals.css`. No `tailwind.config.ts`. Uses `@tailwindcss/postcss`.
- **`@base-ui/react`** — component primitives (replaces Radix in this shadcn setup).
- **shadcn/ui** — install individual primitives only (`npx shadcn add <component>`); do not install the full library.
- **Framer Motion** for restrained animations (respect `prefers-reduced-motion`).
- **Lucide** icons (1.5–2px stroke).
- **React Hook Form** + **Zod** for all forms.
- Server actions or route handlers for form delivery.

## Do NOT Install

NextAuth / Clerk / Supabase Auth / Stripe / Prisma / Drizzle / MongoDB / Postgres / Redis / AI SDKs / OpenAI / vector DBs / DICOM libs / PMS API clients / any auth, billing, or database.

## Verified Commands

All run from `website/`:
- `npm run dev` — start dev server
- `npm run build` — production build (typecheck + compile)
- `npm run lint` — ESLint

## Path Aliases

`@/*` → `website/src/*`

## Form Delivery

Use **Resend** from `src/lib/email.ts` (server-side route handler, no database). Form API routes live at `src/app/api/{contact,design-partner,workshop,advisor}/route.ts`.

Required env vars: `RESEND_API_KEY`, `CONTACT_TO_EMAIL`. Optional: Cloudflare Turnstile keys. See `.env.example`.

## Analytics

**Plausible** by default. No session replay, no cross-site advertising pixels. Never send form PII to analytics.

## Placeholder Guard

`src/lib/placeholder-guard.ts` detects `[INSERT`, `TODO`, `example.com`, `PUBLIC CONTACT EMAIL`, `FOUNDER NAME`. In production, these throw errors. The guard must block production builds if any remain in rendered content.

## Key Conventions

- All mockups and diagrams must display "Illustrative concept" or equivalent badges using synthetic/fictional data
- Every form must include a "Do not submit patient data" warning and prohibited-data confirmation checkbox
- Never fabricate: customers, partners, FDA clearance, clinical accuracy, testimonials, time savings, or funding
- Keep copy in typed `src/content/` modules separate from components
- Prefer server components; use client components only for navigation, accordions, forms, and small mockup interactions
- One H1 per page, semantic heading order, skip-to-content link
- WCAG 2.1 AA target, Lighthouse performance 90+ on mobile
- "AuraDent" is a working name — trademark clearance required before production launch

## Routes

Built: `/` `/solution` `/how-it-works` `/beta` `/about` `/contact` `/privacy` `/terms`

NEVER create: `/app` `/dashboard` `/workspace` `/login` `/signup` `/billing` `/settings` `/admin` `/upload` `/analyze` `/patients` `/cases`

## Env Vars

### Runtime (restart container to pick up changes):
- `RESEND_API_KEY` — Resend API key for form email delivery
- `CONTACT_TO_EMAIL` — email to receive form submissions
- `TURNSTILE_SECRET_KEY` — Cloudflare Turnstile (optional)

### Build-time (must rebuild Docker image to pick up changes):
- `NEXT_PUBLIC_SITE_URL` — site canonical URL, no trailing slash (defaults to `https://auradent.ir`)
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` — Turnstile site key (optional)
- `NEXT_PUBLIC_PLAUSIBLE_SITE_ID` — Plausible analytics (optional)

## Docker Deployment

`Dockerfile` is multi-stage (deps → builder → runner) with `output: "standalone"` in next.config.ts. Images are not in git — pull them at build time:

```bash
docker build \
  --build-arg MEDIA_TARBALL_URL=https://example.com/media.tar.gz \
  -t auradent-website .
```

The tarball expects an `images/` directory that gets extracted to `public/images/`. Skip the arg for local dev (images come from disk).

## Project Structure

```
website/
  src/
    app/           — Next.js App Router pages + API routes
    components/    — React components (diagrams/, forms/, layout/, mockups/, sections/, ui/)
    content/       — All page copy as typed TypeScript modules
    lib/           — email, placeholder-guard, rate-limit, utils, validation
  public/images/   — gitignored; populated at Docker build from tarball, or locally on disk
images/            — gitignored reference assets
```
