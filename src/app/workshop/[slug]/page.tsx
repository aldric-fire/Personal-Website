import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { domainNodes, workshopProjects } from "@/data/workshop";
import { StatusStamp } from "@/components/ui/StatusStamp";

interface WorkshopDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return workshopProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: WorkshopDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const project = workshopProjects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — The Workshop`,
    description: project.tagline,
  };
}

export default async function WorkshopDetailPage({
  params,
}: WorkshopDetailProps) {
  const { slug } = await params;
  const project = workshopProjects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
      <Link
        href="/workshop"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-secondary transition-colors hover:text-ink-primary"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to The Workshop</span>
      </Link>

      <header className="mt-6 space-y-4 border-b border-border-subtle pb-8">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-mono text-xs text-accent">
            {project.catalogueId}
          </span>
          <span className="font-mono text-xs text-ink-muted">
            {project.category}
          </span>
          <StatusStamp status={project.status} />
        </div>

        <h1 className="font-serif text-4xl leading-tight text-ink-primary sm:text-5xl">
          {project.title}
        </h1>

        <p className="text-base leading-relaxed text-ink-secondary sm:text-lg">
          {project.tagline}
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-2 font-mono text-xs text-ink-muted">
          <span>
            Role: <strong className="font-medium text-ink-primary">{project.role}</strong>
          </span>
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-accent underline underline-offset-4 hover:text-accent-hover"
            >
              <span>{link.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      </header>

      {/* 10-part Build Log */}
      <div className="mt-10 space-y-10">
        <section className="space-y-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
            01 · Project Overview
          </p>
          <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
            {project.overview}
          </p>
        </section>

        <div className="grid gap-6 border-t border-border-subtle pt-8 md:grid-cols-2">
          <section className="space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              02 · The Original Problem
            </p>
            <p className="text-sm leading-relaxed text-ink-secondary">
              {project.originalProblem}
            </p>
          </section>

          <section className="space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              03 · Why I Decided to Build It
            </p>
            <p className="text-sm leading-relaxed text-ink-secondary">
              {project.whyBuilt}
            </p>
          </section>
        </div>

        <section className="space-y-2 border-t border-border-subtle pt-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
            04 · Research &amp; Thought Process
          </p>
          <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
            {project.researchAndThinking}
          </p>
        </section>

        <section className="space-y-3 border-t border-border-subtle pt-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
            05 · Architecture &amp; Technologies
          </p>
          <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
            {project.architectureAndTech.summary}
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {project.architectureAndTech.stack.map((item) => (
              <span
                key={item}
                className="rounded border border-border-subtle bg-surface px-2.5 py-1 font-mono text-xs text-ink-primary"
              >
                {item}
              </span>
            ))}
          </div>
        </section>

        <div className="grid gap-6 border-t border-border-subtle pt-8 md:grid-cols-2">
          <section className="space-y-2.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              06 · Development Journey
            </p>
            <ol className="space-y-2 text-sm leading-relaxed text-ink-secondary">
              {project.developmentJourney.map((step, index) => (
                <li key={step} className="flex gap-2.5">
                  <span className="font-mono text-xs text-ink-muted">
                    0{index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="space-y-2.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              07 · Challenges Encountered
            </p>
            <ul className="space-y-2 text-sm leading-relaxed text-ink-secondary">
              {project.challengesEncountered.map((challenge) => (
                <li key={challenge} className="flex gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  />
                  <span>{challenge}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="rounded-xl border border-border-subtle bg-surface p-6 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              08 · Current Progress
            </p>
            <StatusStamp status={project.status} />
          </div>
          <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
            {project.currentProgress}
          </p>
        </section>

        <section className="space-y-2.5 border-t border-border-subtle pt-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
            09 · Outcomes &amp; Lessons Learned
          </p>
          <ul className="space-y-2 text-sm leading-relaxed text-ink-secondary sm:text-base">
            {project.outcomesAndLessons.map((lesson) => (
              <li key={lesson} className="flex gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-primary"
                />
                <span>{lesson}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-3 border-t border-border-subtle pt-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
            10 · Links, Domains &amp; Artifacts
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {project.domains.map((domainId) => {
              const label =
                domainNodes.find((d) => d.id === domainId)?.label || domainId;
              return (
                <span
                  key={domainId}
                  className="rounded border border-border-subtle bg-subtle px-2.5 py-1 font-mono text-xs text-ink-secondary"
                >
                  {label}
                </span>
              );
            })}
          </div>
          {project.links.length > 0 ? (
            <div className="flex flex-wrap gap-3 pt-2">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-4 py-2 text-sm font-medium text-ink-primary transition-colors hover:border-accent hover:text-accent"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ))}
            </div>
          ) : (
            <p className="font-mono text-xs text-ink-muted">
              No public external link yet — currently documented locally in the Workshop.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
