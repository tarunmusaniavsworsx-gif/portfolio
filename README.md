# Ananya Rao Architecture — Next.js

This is a Next.js 15 (App Router) port of the original TanStack Start project.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

## Excel-driven content model (Layer 1)

The project now includes the foundation for driving site content from Excel,
without wiring it into any pages yet:

- `cmsfiles/*.xlsx` — the 10 source Excel workbooks (Company, Homepage, About,
  Services, Projects, Testimonials, Team, Clients, Industries, Contact)
- `types/content/*.ts` — one TypeScript interface per Excel sheet, in
  camelCase, each with a doc comment mapping every field back to its exact
  Excel column name. `types/content/index.ts` re-exports all of them.
- `lib/content/parse.ts` — a single, shared `parseMultiValue()` helper for
  splitting semicolon-delimited Excel cells (e.g. `Projects.xlsx`'s
  `services`/`technologies` columns) into string arrays, plus a
  `nullableString()` helper for normalizing blank cells.

This is intentionally the full scope of this layer: **no Excel-reading code,
API routes, admin UI, or auth exist yet**, and no existing page or component
was changed. Later layers will add a data-access layer that reads
`cmsfiles/*.xlsx` into these types, a service layer pages can call (e.g.
`projectService.getProjects()`), and eventually an admin UI for editing the
workbooks.

## Data access + query layer (Layer 2)

Built directly on Layer 1's types, this adds the actual Excel-reading code
and a typed, filtered query API — still without touching any existing page,
component, or route:

- `lib/content/excel-reader.ts` — the **only** file that knows the content
  source is `.xlsx`. It reads a workbook once (in-memory cached per server
  process) and returns raw rows keyed by Excel column name. Server-only
  (uses Node's `fs`).
- `lib/content/coerce.ts` — turns a raw, untyped cell value into a concrete
  `string` / `number` / `boolean`, throwing a descriptive error that names
  the exact file/sheet/column/field if a required cell is missing or the
  wrong shape — so a malformed spreadsheet fails loudly during development
  rather than silently rendering `undefined`.
- `lib/content/repositories/*.repository.ts` — one file per entity, each
  mapping raw Excel rows to the Layer 1 domain types (snake_case Excel
  columns → camelCase fields), using `parseMultiValue` for semicolon fields
  like `services`/`technologies`. Returns full, unsorted, unfiltered data —
  useful later for an admin UI that needs to see inactive rows too.
- `lib/content/queries/*.queries.ts` — the intended public API surface.
  Each function is `async` (even though today's read is synchronous) so the
  signatures won't need to change if the source ever moves off Excel to a
  database. These filter out `is_active: false` rows, sort by
  `displayOrder`, and add lookups like `getProjectBySlug()`,
  `getServiceBySlug()`, `getIndustryBySlug()`. Import from the barrel:

  ```ts
  import { getProjects, getCompany } from "@/lib/content/queries";

  const projects = await getProjects(); // active projects, sorted, ready to render
  ```

- All of the above is marked `import "server-only"` in the query layer, so
  Next.js will throw a build error if this code is ever accidentally pulled
  into a Client Component bundle.

Verified end-to-end against the real `cmsfiles/*.xlsx` files (all 10
workbooks, every sheet, multi-value parsing, slug lookups, `isFeatured`
filtering, and `is_primary` fallback all produce correct results).

**Still not done in Layer 2**: nothing in `app/`/`components/` called this
query layer yet — see Layer 3 below for that.

## Pages wired to CMS data (Layer 3)

Every page now renders real content from `cmsfiles/*.xlsx` via
`lib/content/queries` — nothing is hardcoded business content anymore:

| Route | Data sources |
|---|---|
| `/` (home) | Homepage Hero/Stats/Sections, featured Projects, Services, About, featured Testimonials |
| `/about` | About, CompanyValue, TeamMember |
| `/services` | Service *(new page — see note below)* |
| `/projects` | Project, Industry (used for the filter tabs) |
| `/projects/[slug]` | Project (`generateStaticParams` from all project slugs) |
| `/testimonials` | Testimonial |
| `/contact` | Company, ContactOffice, Service (for the form's placeholder text) |
| Navbar / Footer (every page) | Company, primary ContactOffice |

**One new route was added — `/services`.** The Homepage `Hero` and
`Sections` data both include CTAs that point to `/services`
(`primary_cta_url`, and the "services" section's `cta_url`). Since that page
didn't exist, those links would have 404'd. Rather than silently rewriting
the data-driven URLs to point somewhere else, a minimal `/services` page was
added (same visual language as the other pages) and linked from the navbar.
This is the one deviation from "existing pages only" in this pass, and it
was necessary to avoid shipping broken links straight from the CMS content.

**Content and images now match an architecture firm, not a placeholder tech company.**
The Excel data originally sampled described "TechNova Solutions," a software
consultancy — the wrong business for this site. Every field in all 10
workbooks was rewritten with content appropriate to an architecture firm
("Meridian Architecture Studio"): services are Residential/Commercial/Interior/
Urban Planning instead of Web/Mobile/Cloud development; the 6 projects are
buildings (a hillside residence, an office building, a boutique hotel, a
civic library, a courtyard house, a retail district) with client names,
industries (Residential/Commercial/Hospitality/Institutional — matching
exactly between `Projects.xlsx`'s `industry` column and `Industries.xlsx`'s
`name` column, since the `/projects` filter tabs depend on that match), and
a `technologies` column repurposed to hold each project's materials (e.g.
"Board-formed concrete;Glass;Teak") — kept as the column name `technologies`
since that's the actual Excel header and column names aren't renamed, but
labeled "Materials" in the UI; the team, testimonials, clients, and contact
office all follow the same firm.

A few structural mismatches from that swap were resolved by re-mapping,
not literal find-and-replace:

- The About page's old "education & experience timeline" (written for one
  person, from before this Excel-CMS layer existed) → **team roster**
  (`TeamMember` data), since the site is a company with a team.
- The old "design philosophy" pillars → **CompanyValue** cards (Client
  First, Craftsmanship, Transparency, Sustainability).
- Project detail pages show two images (`imageUrl` + `thumbnailUrl`) rather
  than a six-image gallery, since `Project` doesn't have a `gallery[]` field.

**All image URLs now point to real local files under `public/assets/`,
not `https://example.com/...` placeholders.** Every `image_url`, `logo_url`,
`photo_url`, `thumbnail_url`, and `favicon_url` column across all 10
workbooks was rewritten to a `/assets/...` path:

- Hero background, About image, and all 6 project photos/thumbnails use the
  real architectural photography that shipped with the original project
  (`hero.jpg`, `architect.jpg`, `project-1.jpg` … `project-6.jpg`).
- The company logo/favicon, three team-member photos (beyond the one real
  portrait), three testimonial photos, and three client wordmarks didn't
  have any corresponding real image — rather than leaving those broken or
  quietly hardcoding stock photography, they're small **original SVGs**
  generated for this project (`logo.svg`, `favicon.svg`, `avatar-*.svg`,
  `client-logo-*.svg`), styled to match the site's palette. Swap any of
  these for real photos/logos by editing the relevant `.xlsx` column to
  point at a new file in `public/assets/`.

Still pending, per the original project scope: API routes, admin UI,
authentication, Excel upload/editing, and caching beyond the simple
in-process workbook cache.

## Content editing workflow (final — no admin panel)

There is intentionally **no admin UI, no API routes, and no authentication**
in this project. Content is edited by opening the `.xlsx` files in
`cmsfiles/` directly (in Excel, or any tool that can write `.xlsx`) and
saving. The site picks up the change automatically:

- `lib/content/excel-reader.ts` checks each file's last-modified time on
  every read and only re-parses a workbook when it has actually changed —
  so editing `Projects.xlsx` doesn't require restarting the server.
- Every route that reads CMS data (`export const dynamic = "force-dynamic"`,
  set on the root layout and inherited everywhere) skips Next.js's static
  page caching, so every request re-checks the files instead of serving a
  snapshot from the last build.

**This was verified directly**: with the dev server running, `Homepage.xlsx`'s
hero headline was edited on disk, and the new headline appeared on the very
next page load — no restart, no rebuild.

**One deployment caveat worth knowing**: this only works when `cmsfiles/`
lives on a writable, persistent disk the site process can see — e.g.
self-hosted on a VM/container with `next start`, or a Docker volume. On
serverless hosts like Vercel, the filesystem serverless functions read from
is a read-only snapshot baked in at build time; editing the Excel files
there would require redeploying, not just saving the file.



The original project was built on **TanStack Start** (file-based routing, SSR,
React 19, Vite) rather than a plain Create React App/Vite SPA. The conversion:

- `src/routes/*.tsx` → `app/**/page.tsx` (Next.js App Router file-based routing)
- `src/routes/__root.tsx` → `app/layout.tsx`
- `src/routes/projects/$slug.tsx` → `app/projects/[slug]/page.tsx`, using
  `generateStaticParams` + `generateMetadata` in place of the TanStack `loader`/`head`
- `@tanstack/react-router`'s `Link`, `useRouterState` → `next/link`, `next/navigation`'s `usePathname`
- Route `head()` metadata → Next.js `Metadata` API / `generateMetadata`
- Components using client-only APIs (motion animations, `useState`, event handlers)
  are marked `"use client"`; everything else stays a server component
- Google Fonts (Instrument Serif, Work Sans) now load via `next/font/google`
  instead of a `<link>` tag
- Images moved from `src/assets` (bundled imports) to `public/assets` (referenced
  by URL) — kept as plain `<img>` tags to preserve the original behavior exactly;
  swapping in `next/image` is a reasonable follow-up if you want automatic
  optimization/responsive images
- Dropped TanStack-Start-specific plumbing not needed in Next.js: `src/server.ts`,
  `src/start.ts`, `src/router.tsx`, `src/routeTree.gen.ts`, and the original
  project's platform-specific error-reporting utilities
- TanStack Query provider was removed since it was set up but never actually used
  anywhere in the app (no `useQuery`/`useMutation` calls existed)

## Kept unchanged

- All 46 shadcn/ui components in `components/ui`
- Tailwind CSS v4 design tokens/theme in `app/globals.css`
- `lib/utils.ts`, `hooks/use-mobile.tsx`
- `data/studio.ts` (project/testimonial/service content)
- All visual styling, copy, and animations
