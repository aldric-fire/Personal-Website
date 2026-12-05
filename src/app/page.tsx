import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { workshopProjects } from "@/data/workshop";
import { archiveEntries } from "@/data/archive";
import { rabbitHoleEntries } from "@/data/rabbit-hole";
import { currentlyShelves } from "@/data/currently";
import { getAllNotes } from "@/lib/notes";
import { StatusStamp } from "@/components/ui/StatusStamp";
import { ProjectConstellation } from "@/components/interactive/ProjectConstellation";
import { formatDate } from "@/lib/utils";

export default function FrontDeskPage() {
  const featuredArchive = archiveEntries.filter((e) => e.featured).slice(0, 5);
  const featuredRabbitHoles = rabbitHoleEntries.slice(0, 4);
  const recentNotes = getAllNotes().slice(0, 3);
  const nowBuilding = currentlyShelves[0];
  const nowLearning = currentlyShelves[1];

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.tagline,
    address: {
      "@type": "PostalAddress",
      addressCountry: "SG",
    },
    sameAs: siteConfig.socialLinks
      .filter((link) => !link.isPlaceholder)
      .map((link) => link.href),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        {/* Top Desk Strip */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
          <span>SPACE 01 · THE FRONT DESK</span>
          <span>SINGAPORE · PRESS ⌘K TO NAVIGATE</span>
        </div>

        {/* Modular Asymmetrical Bento Grid */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Identity Block (7 cols) */}
          <section
            aria-labelledby="desk-headline"
            className="flex flex-col justify-between rounded-xl border border-border-subtle bg-surface p-6 sm:p-8 lg:col-span-7"
          >
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <StatusStamp status="BUILDING" />
                <span className="font-mono text-[11px] text-ink-muted">
                  CYBERSECURITY · AI · SYSTEMS · COMMUNITY
                </span>
              </div>

              <h1
                id="desk-headline"
                className="font-serif text-5xl leading-[0.98] tracking-tight text-ink-primary sm:text-6xl"
              >
                ALDRIC /{" "}
                <span className="italic text-accent">IN PROGRESS.</span>
              </h1>

              <p className="font-serif text-xl italic leading-snug text-ink-secondary sm:text-2xl">
                {siteConfig.tagline}
              </p>

              <p className="text-sm leading-relaxed text-ink-secondary sm:text-[0.95rem]">
                {siteConfig.shortIntro}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border-subtle pt-5">
              <Link
                href="/workshop"
                className="inline-flex items-center gap-2 rounded-lg bg-ink-primary px-4 py-2 text-sm font-medium text-canvas transition-opacity hover:opacity-90"
              >
                <span>Enter The Workshop</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/rabbit-hole"
                className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-canvas px-4 py-2 text-sm font-medium text-ink-primary transition-colors hover:border-border-strong hover:bg-subtle"
              >
                <span>Open Rabbit Hole</span>
              </Link>
              <Link
                href="/archive"
                className="px-2 py-2 font-mono text-xs text-ink-secondary transition-colors hover:text-ink-primary"
              >
                The Archive →
              </Link>
            </div>
          </section>

          {/* Currently / Now Desk Card (5 cols) */}
          <section
            aria-labelledby="desk-currently"
            className="flex flex-col justify-between rounded-xl border border-border-subtle bg-surface p-6 lg:col-span-5"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <p
                  id="desk-currently"
                  className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent"
                >
                  SPACE 06 · CURRENTLY
                </p>
                <Link
                  href="/currently"
                  className="font-mono text-[11px] text-ink-muted hover:text-ink-primary"
                >
                  Full snapshot →
                </Link>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                    Building
                  </p>
                  <ul className="space-y-2">
                    {nowBuilding.items.map((item) => (
                      <li
                        key={item.title}
                        className="flex items-start justify-between gap-2 rounded-lg border border-border-subtle bg-canvas px-3 py-2"
                      >
                        <div>
                          <p className="text-sm font-medium text-ink-primary">
                            {item.title}
                          </p>
                          <p className="text-xs text-ink-secondary">
                            {item.detail}
                          </p>
                        </div>
                        <StatusStamp status={item.tag} className="shrink-0" />
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                    Learning
                  </p>
                  <ul className="space-y-1.5 text-sm text-ink-secondary">
                    {nowLearning.items.slice(0, 2).map((item) => (
                      <li key={item.title} className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        />
                        <span className="truncate">{item.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <p className="mt-5 border-t border-border-subtle pt-3 font-mono text-[10px] text-ink-muted">
              Manually maintained — never simulated telemetry.
            </p>
          </section>

          {/* Five Identity Facets Strip (12 cols) */}
          <section
            aria-label="Five interconnected interests"
            className="grid gap-3 sm:grid-cols-2 lg:col-span-12 lg:grid-cols-5"
          >
            {siteConfig.identityFacets.map((facet) => (
              <div
                key={facet.code}
                className="rounded-xl border border-border-subtle bg-surface p-4 space-y-1.5"
              >
                <p className="font-mono text-[10px] text-accent">
                  FACET {facet.code}
                </p>
                <h2 className="text-sm font-semibold text-ink-primary">
                  {facet.title}
                </h2>
                <p className="text-xs leading-relaxed text-ink-secondary">
                  {facet.summary}
                </p>
              </div>
            ))}
          </section>

          {/* Interactive Project Relationship Map (12 cols) */}
          <section
            aria-labelledby="constellation-heading"
            className="space-y-4 lg:col-span-12"
          >
            <div className="flex flex-wrap items-end justify-between gap-2 pt-2">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  SPACE 02 · THE WORKSHOP MAP
                </p>
                <h2
                  id="constellation-heading"
                  className="font-serif text-3xl text-ink-primary"
                >
                  How my projects connect across domains
                </h2>
              </div>
              <Link
                href="/workshop"
                className="inline-flex items-center gap-1 font-mono text-xs text-ink-secondary hover:text-ink-primary"
              >
                <span>All {workshopProjects.length} workshop entries</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <ProjectConstellation />
          </section>

          {/* The Rabbit Hole Preview (6 cols) */}
          <section
            aria-labelledby="rabbit-heading"
            className="flex flex-col justify-between rounded-xl border border-border-subtle bg-surface p-6 lg:col-span-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                    SPACE 04 · THE RABBIT HOLE
                  </p>
                  <h2
                    id="rabbit-heading"
                    className="font-serif text-3xl text-ink-primary"
                  >
                    Open Research Notebook
                  </h2>
                </div>
                <Link
                  href="/rabbit-hole"
                  className="font-mono text-xs text-ink-muted hover:text-ink-primary"
                >
                  Explore all →
                </Link>
              </div>

              <ul className="divide-y divide-border-subtle">
                {featuredRabbitHoles.map((entry) => (
                  <li key={entry.id} className="py-3 first:pt-1 last:pb-0">
                    <Link
                      href={entry.linkedRoute || `/rabbit-hole#${entry.id}`}
                      className="group block space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-ink-muted">
                        <span className="text-accent">{entry.code}</span>
                        <span>{entry.shelf}</span>
                      </div>
                      <p className="text-sm font-medium text-ink-primary transition-colors group-hover:text-accent">
                        {entry.title}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* The Archive Preview (6 cols) */}
          <section
            aria-labelledby="archive-heading"
            className="flex flex-col justify-between rounded-xl border border-border-subtle bg-surface p-6 lg:col-span-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                    SPACE 03 · THE ARCHIVE
                  </p>
                  <h2
                    id="archive-heading"
                    className="font-serif text-3xl text-ink-primary"
                  >
                    Selected Milestones
                  </h2>
                </div>
                <Link
                  href="/archive"
                  className="font-mono text-xs text-ink-muted hover:text-ink-primary"
                >
                  Full archive →
                </Link>
              </div>

              <ul className="divide-y divide-border-subtle">
                {featuredArchive.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-start justify-between gap-3 py-3 first:pt-1 last:pb-0"
                  >
                    <div className="space-y-0.5">
                      <p className="text-sm font-medium text-ink-primary">
                        {item.title}
                      </p>
                      <p className="font-mono text-[11px] text-ink-muted">
                        {item.catalogueNo} · {item.organisation}
                      </p>
                    </div>
                    {item.highlight && (
                      <span className="shrink-0 rounded border border-border-subtle bg-canvas px-2 py-0.5 font-mono text-[10px] text-ink-secondary">
                        {item.highlight}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Latest Field Notes (12 cols) */}
          <section
            aria-labelledby="notes-heading"
            className="space-y-4 lg:col-span-12"
          >
            <div className="flex flex-wrap items-end justify-between gap-2 pt-2">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  SPACE 05 · THE FIELD NOTES
                </p>
                <h2
                  id="notes-heading"
                  className="font-serif text-3xl text-ink-primary"
                >
                  Recent Writing &amp; Reflections
                </h2>
              </div>
              <Link
                href="/notes"
                className="inline-flex items-center gap-1 font-mono text-xs text-ink-secondary hover:text-ink-primary"
              >
                <span>All field notes</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {recentNotes.map((note) => (
                <Link
                  key={note.slug}
                  href={`/notes/${note.slug}`}
                  className="group flex flex-col justify-between rounded-xl border border-border-subtle bg-surface p-5 transition-colors hover:border-border-strong"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2 font-mono text-[11px] text-ink-muted">
                      <span className="text-accent">{note.category}</span>
                      <span>·</span>
                      <time dateTime={note.date}>{formatDate(note.date)}</time>
                    </div>
                    <h3 className="font-serif text-2xl leading-snug text-ink-primary transition-colors group-hover:text-accent">
                      {note.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-secondary">
                      {note.summary}
                    </p>
                  </div>
                  <p className="mt-4 font-mono text-[11px] text-ink-muted">
                    {note.readingTime}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
