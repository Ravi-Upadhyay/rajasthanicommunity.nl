# Rajasthani Community NL — Website Project Instructions

## 1. Project

Design and build a new website for **Rajasthani Community in the Netherlands (RCN)**. Owner is a full-stack web developer and will act as reviewer/collaborator at every stage, not just a client.

## 2. Folders (hard constraint)

| Folder | Role | Rule |
|---|---|---|
| `D:\Worktop\upadhyayravi.com\website` | Reference site (Astro + Tailwind, personal/blogging) | **READ-ONLY.** Never edit, never write files here. Source of the tech stack, folder structure, and coding conventions RCN inherits (see §3). |
| `D:\Worktop\rajasthanicommunity.nl` | New RCN website | **READ-WRITE.** All new work happens here. |

## 3. Tech stack (inherited from the reference site, with noted deviations)

- **Astro 5.x** as the site framework, **Tailwind CSS 3.x** via `@astrojs/tailwind`, **`@astrojs/sitemap`** for SEO — same as reference.
- **No Lit / web components.** The reference site's header/footer/nav are Lit-based custom elements; RCN uses **plain Astro components** instead — simpler, one fewer dependency, decided explicitly (not the reference default).
- **Single theme only for MVP** — no light/dark toggle (reference has one). Colors still go through CSS custom properties in `main.css`, so a toggle can be added later without much rework.
- **Astro Content Collections** for Events (`src/content.config.ts`, Zod schema, `glob` loader) — same pattern the reference uses for blog posts. Each event is one Markdown file with validated frontmatter (title, date, location, description, etc.); adding a future event is just adding a file.
- **`Rcn` prefix** for custom pieces (e.g. `RcnWebStorageService`, `RcnCommunicationCopyFactory`), mirroring the reference's `Ur` (Upadhyay Ravi) convention — applies to classes/services/utilities/factories. Doesn't apply to custom-element tag names since we're not using web components.
- Folder shape carried over: `src/layouts` (a `BaseLayout.astro` equivalent), `src/components`, `src/content.config.ts`, `src/styles/main.css` (Tailwind directives + CSS custom properties for the palette), `src/assets`, `public/`.
- TypeScript + ESLint setup carried over from the reference (`tsconfig.json`, `eslint.config.js` style).
- `astro.config.ts`: `site: 'https://rajasthanicommunity.nl'`, integrations `tailwind()` + `sitemap()`.
- Package manager: npm (matches reference's `package-lock.json`).
- **PWA: installable only.** Web manifest (`site.webmanifest`) + full icon set (matches the reference site's existing pattern in `public/`) + `theme-color` meta so the site can be "Added to Home Screen." No service worker / offline caching for MVP — kept lightweight, can be upgraded to a full offline-capable PWA later without restructuring.

## 4. Language

**English only** at launch.

## 5. Content — must-have pages (MVP)

1. **Home** — landing/overview page.
2. **Events** — practical event information, backed by the Events content collection, with the next/upcoming event highlighted.
3. **Connect With Us** — all social media handles/links.

Anything beyond these three is out of scope until explicitly added.

## 6. Visual identity — color palette

Source: `design/color_palette.pdf` (in the project folder). Wired in as Tailwind theme colors + CSS custom properties in `main.css`, using the reference site's token-naming scheme:

| Token (à la reference) | Hex | Swatch | Role |
|---|---|---|---|
| `primary` | `#FF6E00` | orange | Brand & primary CTAs — energetic, festive |
| `secondary` | `#084CAB` | blue | Navigation, headers, trust |
| `accent` | `#EB1F63` | pink | Highlights, hover states, badges |
| `highlight` | `#FFB300` | amber | Secondary CTAs, icons |
| `tertiary` | `#2A5C24` | green | Minor accent, success states — sparing use |
| `offwhite` | `#F4E3C3` | cream | Light background |
| `deepcharcoal` | `#372F2F` | near-black | Body text, dark backgrounds/footer |

This role mapping is a proposal, not locked in — it gets validated visually in Stage 2 (style guide) before any page is built with it.

## 7. Ways of working — agentic, "hats" process

Work proceeds **one stage at a time**. Each stage is done by Claude wearing the relevant professional "hat," presented for review, and explicitly approved before the next stage starts. No jumping ahead, no building everything at once.

1. **Information Architect** — site map, page structure, navigation, content outline for the 3 MVP pages; Astro project scaffold mirroring the reference structure (layout, components, `content.config.ts` for Events).
2. **Visual/UI Designer** — style guide applied from the palette above (type, spacing, components) via Tailwind config + `main.css` custom properties.
3. **Frontend Developer** — build pages one at a time: Home → Events → Connect With Us.
4. **QA / Accessibility Reviewer** — cross-browser check, responsive check, basic accessibility pass (contrast, alt text, semantic HTML), installability check (manifest + icons valid, Lighthouse PWA installability audit passes).
5. **Deployment** — hosting/deploy target decided at this stage, not earlier.

## 8. Working agreement

- Balance professional quality with speed — don't over-engineer, don't cut corners that hurt maintainability.
- Owner is an experienced full-stack engineer, open to learning — explain non-obvious tradeoffs briefly rather than silently deciding them.
- No unrequested scope expansion, no new dependencies or build-tool changes, without flagging it first.
- Discuss and get sign-off before moving to the next hat/stage.
