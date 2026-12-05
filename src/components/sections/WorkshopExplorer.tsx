"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Search, X } from "lucide-react";
import type {
  WorkshopCategory,
  WorkshopProject,
  WorkshopStatus,
} from "@/data/workshop";
import { StatusStamp } from "@/components/ui/StatusStamp";
import { cn } from "@/lib/utils";

interface WorkshopExplorerProps {
  projects: WorkshopProject[];
  categories: WorkshopCategory[];
}

const STATUSES: Array<"ALL" | WorkshopStatus> = [
  "ALL",
  "ACTIVE",
  "IN PROGRESS",
  "EXPERIMENTAL",
  "CONCEPT",
  "COMPLETED",
  "ARCHIVED",
];

export function WorkshopExplorer({
  projects,
  categories,
}: WorkshopExplorerProps) {
  const [query, setQuery] = React.useState("");
  const [categoryFilter, setCategoryFilter] = React.useState<"All" | WorkshopCategory>("All");
  const [statusFilter, setStatusFilter] = React.useState<"ALL" | WorkshopStatus>("ALL");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      if (categoryFilter !== "All" && project.category !== categoryFilter) {
        return false;
      }
      if (statusFilter !== "ALL" && project.status !== statusFilter) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        project.title,
        project.tagline,
        project.category,
        project.role,
        project.overview,
        ...project.architectureAndTech.stack,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [projects, query, categoryFilter, statusFilter]);

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="space-y-4 rounded-xl border border-border-subtle bg-surface p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects, stack, ideas..."
              aria-label="Search workshop projects"
              className="w-full rounded-lg border border-border-subtle bg-canvas py-2 pl-9 pr-8 text-sm text-ink-primary placeholder:text-ink-muted focus:border-border-strong focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink-primary"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Filter by status"
            className="flex flex-wrap gap-1.5"
          >
            {STATUSES.map((status) => {
              const active = statusFilter === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  aria-pressed={active}
                  className={cn(
                    "rounded px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors",
                    active
                      ? "bg-ink-primary text-canvas"
                      : "border border-border-subtle bg-canvas text-ink-secondary hover:border-border-strong"
                  )}
                >
                  {status}
                </button>
              );
            })}
          </div>
        </div>

        <div
          role="group"
          aria-label="Filter by category"
          className="flex flex-wrap items-center gap-1.5 border-t border-border-subtle pt-3"
        >
          <span className="mr-1 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
            Category:
          </span>
          {(["All", ...categories] as const).map((cat) => {
            const active = categoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                aria-pressed={active}
                className={cn(
                  "rounded-md px-2.5 py-1 text-xs transition-colors",
                  active
                    ? "bg-accent-subtle font-medium text-accent"
                    : "text-ink-secondary hover:bg-subtle hover:text-ink-primary"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border-strong bg-surface p-10 text-center">
          <p className="font-serif text-2xl text-ink-primary">
            Nothing on this workbench yet.
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            Try clearing a filter — or check back as new experiments are logged.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map((project) => (
            <article
              key={project.slug}
              className="group flex flex-col justify-between rounded-xl border border-border-subtle bg-surface p-6 transition-colors hover:border-border-strong"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-ink-muted">
                    {project.catalogueId} · {project.category}
                  </span>
                  <StatusStamp status={project.status} />
                </div>

                <div className="space-y-2">
                  <Link href={`/workshop/${project.slug}`} className="block">
                    <h2 className="font-serif text-3xl leading-tight text-ink-primary transition-colors group-hover:text-accent">
                      {project.title}
                    </h2>
                  </Link>
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    {project.tagline}
                  </p>
                </div>

                <p className="text-xs text-ink-muted">
                  <span className="font-mono uppercase">Role: </span>
                  <span className="text-ink-secondary">{project.role}</span>
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.architectureAndTech.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded border border-border-subtle bg-canvas px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4">
                <Link
                  href={`/workshop/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-primary transition-colors hover:text-accent"
                >
                  <span>Read 10-part deep dive</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>

                {project.links[0] && (
                  <a
                    href={project.links[0].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-ink-muted hover:text-ink-primary"
                  >
                    <span>External</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
