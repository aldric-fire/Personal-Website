"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Search, X } from "lucide-react";
import type { NoteMeta } from "@/lib/notes";
import { cn, formatDate } from "@/lib/utils";

interface FieldNotesExplorerProps {
  notes: NoteMeta[];
}

export function FieldNotesExplorer({ notes }: FieldNotesExplorerProps) {
  const [query, setQuery] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState("All");
  const [selectedTag, setSelectedTag] = React.useState<string | null>(null);

  const categories = React.useMemo(
    () => ["All", ...Array.from(new Set(notes.map((n) => n.category)))],
    [notes]
  );

  const allTags = React.useMemo(
    () => Array.from(new Set(notes.flatMap((n) => n.tags))),
    [notes]
  );

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return notes.filter((note) => {
      if (selectedCategory !== "All" && note.category !== selectedCategory) {
        return false;
      }
      if (selectedTag && !note.tags.includes(selectedTag)) {
        return false;
      }
      if (!q) return true;
      const haystack = `${note.title} ${note.summary} ${note.category} ${note.tags.join(" ")}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [notes, query, selectedCategory, selectedTag]);

  return (
    <div className="space-y-6">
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
              placeholder="Search field notes..."
              aria-label="Search field notes"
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
            aria-label="Filter by category"
            className="flex flex-wrap gap-1.5"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  aria-pressed={active}
                  className={cn(
                    "rounded-md px-2.5 py-1 font-mono text-xs transition-colors",
                    active
                      ? "bg-ink-primary text-canvas"
                      : "border border-border-subtle bg-canvas text-ink-secondary hover:border-border-strong"
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {allTags.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 border-t border-border-subtle pt-3">
            <span className="mr-1 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
              Tags:
            </span>
            {allTags.map((tag) => {
              const active = selectedTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(active ? null : tag)}
                  aria-pressed={active}
                  className={cn(
                    "rounded px-2 py-0.5 font-mono text-[11px] transition-colors",
                    active
                      ? "bg-accent text-white"
                      : "border border-border-subtle bg-canvas text-ink-muted hover:text-ink-primary"
                  )}
                >
                  #{tag}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border-strong bg-surface p-10 text-center">
          <p className="font-serif text-2xl text-ink-primary">No matching notes</p>
          <p className="mt-1 text-xs text-ink-muted">
            Try clearing your search or tag filter.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-border-subtle overflow-hidden rounded-xl border border-border-subtle bg-surface">
          {filtered.map((note) => (
            <article
              key={note.slug}
              className="group p-6 transition-colors hover:bg-subtle/40"
            >
              <Link href={`/notes/${note.slug}`} className="block space-y-2.5">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink-muted">
                  <span className="text-accent">{note.category}</span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={note.date}>{formatDate(note.date)}</time>
                  <span aria-hidden="true">·</span>
                  <span>{note.readingTime}</span>
                </div>

                <h2 className="font-serif text-3xl leading-tight text-ink-primary transition-colors group-hover:text-accent">
                  {note.title}
                </h2>

                <p className="max-w-2xl text-sm leading-relaxed text-ink-secondary">
                  {note.summary}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex flex-wrap gap-1.5">
                    {note.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-border-subtle bg-canvas px-2 py-0.5 font-mono text-[10px] text-ink-muted"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-ink-secondary group-hover:text-ink-primary">
                    <span>Read note</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
