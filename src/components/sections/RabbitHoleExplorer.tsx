"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, Dices } from "lucide-react";
import type { RabbitHoleEntry, RabbitHoleShelf } from "@/data/rabbit-hole";
import { cn } from "@/lib/utils";

interface RabbitHoleExplorerProps {
  entries: RabbitHoleEntry[];
  shelves: RabbitHoleShelf[];
}

export function RabbitHoleExplorer({
  entries,
  shelves,
}: RabbitHoleExplorerProps) {
  const [selectedShelf, setSelectedShelf] = React.useState<"All" | RabbitHoleShelf>("All");
  const [spotlightId, setSpotlightId] = React.useState<string | null>(null);

  const filtered = React.useMemo(() => {
    if (selectedShelf === "All") return entries;
    return entries.filter((entry) => entry.shelf === selectedShelf);
  }, [entries, selectedShelf]);

  const pickRandomEntry = () => {
    const pool = filtered.length > 0 ? filtered : entries;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (pick) {
      setSpotlightId(pick.id);
      const el = document.getElementById(pick.id);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Filter rabbit hole by shelf"
          className="flex flex-wrap gap-1.5"
        >
          <button
            type="button"
            onClick={() => setSelectedShelf("All")}
            aria-pressed={selectedShelf === "All"}
            className={cn(
              "rounded-lg px-3 py-1.5 font-mono text-xs transition-colors",
              selectedShelf === "All"
                ? "bg-ink-primary text-canvas"
                : "border border-border-subtle bg-surface text-ink-secondary hover:border-border-strong hover:text-ink-primary"
            )}
          >
            All ({entries.length})
          </button>
          {shelves.map((shelf) => {
            const active = selectedShelf === shelf;
            return (
              <button
                key={shelf}
                type="button"
                onClick={() => setSelectedShelf(shelf)}
                aria-pressed={active}
                className={cn(
                  "rounded-lg px-3 py-1.5 font-mono text-xs transition-colors",
                  active
                    ? "bg-ink-primary text-canvas"
                    : "border border-border-subtle bg-surface text-ink-secondary hover:border-border-strong hover:text-ink-primary"
                )}
              >
                {shelf}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={pickRandomEntry}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-accent/35 bg-accent-subtle px-3 py-1.5 font-mono text-xs font-medium text-accent transition-colors hover:bg-accent hover:text-white"
        >
          <Dices className="h-3.5 w-3.5" />
          <span>Spotlight random</span>
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((entry) => {
          const isSpotlight = spotlightId === entry.id;
          return (
            <article
              key={entry.id}
              id={entry.id}
              className={cn(
                "flex flex-col justify-between rounded-xl border bg-surface p-5 transition-colors",
                isSpotlight
                  ? "border-accent ring-1 ring-accent"
                  : "border-border-subtle hover:border-border-strong"
              )}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-accent">
                    {entry.code}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    {entry.shelf}
                  </span>
                </div>

                <h2 className="font-serif text-2xl leading-snug text-ink-primary">
                  {entry.title}
                </h2>

                <p className="text-sm leading-relaxed text-ink-secondary">
                  {entry.note}
                </p>
              </div>

              <div className="mt-5 space-y-3 border-t border-border-subtle pt-3.5">
                <div className="flex flex-wrap gap-1.5">
                  {entry.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-border-subtle bg-canvas px-2 py-0.5 font-mono text-[10px] text-ink-muted"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {entry.linkedRoute && (
                  <Link
                    href={entry.linkedRoute}
                    className="inline-flex items-center gap-1 font-mono text-xs text-accent hover:text-accent-hover"
                  >
                    <span>Related artifact</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
