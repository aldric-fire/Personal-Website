# ALDRIC / IN PROGRESS.

A personal digital universe, editorial lab notebook, and living archive for **Aldric Liew** — built with **Next.js (App Router)**, **React**, **TypeScript**, and **Tailwind CSS**.

## The 6 Interconnected Spaces

| Space | Route | Purpose |
| :--- | :--- | :--- |
| **01 · The Front Desk** | `/` | Modular Swiss bento dashboard, 5 identity facets, Currently snapshot, interactive Project ↔ Domain Constellation, and live previews. |
| **02 · The Workshop** | `/workshop` & `/workshop/[slug]` | Filterable projects, experiments, and concepts with individual 10-part deep-dive build logs. |
| **03 · The Archive** | `/archive` | Archival catalogue of Academic, Professional Exposure, Leadership, and verified Achievements. |
| **04 · The Rabbit Hole** | `/rabbit-hole` | Research notebook organised by shelf (`Currently Exploring`, `Deep Dives`, `Interesting Discoveries`, `Questions Worth Investigating`, `Things I Want to Build`). |
| **05 · The Field Notes** | `/notes` & `/notes/[slug]` | Markdown-powered journal with search, categories, tags, reading time, progress bar, and automatic Related Notes. |
| **06 · Currently** | `/currently` | Manually maintained shelves for **Building**, **Learning**, **Exploring**, **Thinking**, and **Reading**. |
| **Contact & Colophon** | `/contact` | Email with one-click copy, GitHub, LinkedIn, SourceFoods, and site colophon. |

### Interactive Quirks & Shortcuts

- **`⌘K` / `Ctrl+K`**: Open the global Command Palette to jump across spaces, projects, notes, rabbit holes, or toggle themes.
- **`Random Rabbit Hole`**: Teleport to a surprise project, note, or research curiosity.
- **`?`**: Open the Keyboard Shortcuts & Quirks overlay.
- **Hidden Studio Marginalia**: Click the `IN PROGRESS.` stamp in the desktop workspace rail.

---

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Quality Checks

```bash
npm run lint
npm run build
```

---

## Maintaining & Expanding Content

All public content is cleanly separated from presentation so the site stays effortless to maintain and ready for future expansion (PKM sync, AI search over published notes, etc.):

| Content | File |
| :--- | :--- |
| Identity, spaces nav, email, social links | `src/data/site.ts` |
| Workshop projects (10-part logs) & graph domains | `src/data/workshop.ts` |
| Archive entries (Academic, Exposure, Leadership, Achievements) | `src/data/archive.ts` |
| Rabbit Hole research notebook entries | `src/data/rabbit-hole.ts` |
| Currently shelves (Building, Learning, Exploring, Thinking, Reading) | `src/data/currently.ts` |
| Field Notes articles (Markdown + YAML frontmatter) | `src/content/notes/*.md` |

### Adding a New Field Note

Create a new `.md` file inside `src/content/notes/`:

```markdown
---
title: "Your Note Title"
date: "2026-12-10"
category: "Cybersecurity & GRC"
tags: ["Cybersecurity", "GRC", "Systems Thinking"]
summary: "A concise one-sentence summary shown on the Field Notes index."
---

Write your note in standard Markdown here.
```

Reading time, tag filtering, related-article matching, static generation, and `sitemap.xml` update automatically.

---

## Pre-Launch Checklist

1. Replace the placeholder email in `src/data/site.ts` (`siteConfig.email`) and set `isPlaceholder: false`.
2. Replace the placeholder LinkedIn URL in `src/data/site.ts` (`siteConfig.socialLinks`) and set `isPlaceholder: false`.
3. Optionally add certificate links (`certificateUrl`) in `src/data/archive.ts`.
4. Set `NEXT_PUBLIC_SITE_URL` in your hosting environment to your live domain (e.g., `https://aldricliew.com`).

---

## Deployment (Zero-Cost Recommended: Vercel)

1. Push this directory to a GitHub repository.
2. Import the repository at [vercel.com](https://vercel.com) (Hobby free tier) — Next.js is auto-detected.
3. Add environment variable `NEXT_PUBLIC_SITE_URL=https://your-domain.com` and click **Deploy**.
4. To connect a custom domain, add it under **Settings → Domains** in Vercel and configure the `A` (`76.76.21.21`) and `CNAME` (`cname.vercel-dns.com`) records at your registrar.
