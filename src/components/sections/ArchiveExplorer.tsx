"use client";

import * as React from "react";
import { ExternalLink } from "lucide-react";
import type { ArchiveEntry, ArchiveTrack } from "@/data/archive";
import { cn } from "@/lib/utils";

interface ArchiveExplorerProps {
  entries: ArchiveEntry[];
  tracks: ArchiveTrack[];
}

export function ArchiveExplorer({ entries, tracks }: ArchiveExplorerProps) {
  const [selectedTrack, setSelectedTrack] = React.useState<"All" | ArchiveTrack>("All");

  const filtered = React.useMemo(() => {
    if (selectedTrack === "All") return entries;
    return entries.filter((entry) => entry.track === selectedTrack);
  }, [entries, selectedTrack]);

  return (
    <div className="space-y-8">
      <div
        role="group"
        aria-label="Filter archive by track"
        className="flex flex-wrap items-center gap-2"
      >
        <button
          type="button"
          onClick={() => setSelectedTrack("All")}
          aria-pressed={selectedTrack === "All"}
          className={cn(
            "rounded-lg px-3 py-1.5 font-mono text-xs transition-colors",
            selectedTrack === "All"
              ? "bg-ink-primary text-canvas"
              : "border border-border-subtle bg-surface text-ink-secondary hover:border-border-strong hover:text-ink-primary"
          )}
        >
          All ({entries.length})
        </button>

        {tracks.map((track) => {
          const count = entries.filter((e) => e.track === track).length;
          const active = selectedTrack === track;
          return (
            <button
              key={track}
              type="button"
              onClick={() => setSelectedTrack(track)}
              aria-pressed={active}
              className={cn(
                "rounded-lg px-3 py-1.5 font-mono text-xs transition-colors",
                active
                  ? "bg-ink-primary text-canvas"
                  : "border border-border-subtle bg-surface text-ink-secondary hover:border-border-strong hover:text-ink-primary"
              )}
            >
              {track} ({count})
            </button>
          );
        })}
      </div>

      {/* Archival Catalogue Table / Timeline */}
      <ol className="divide-y divide-border-subtle overflow-hidden rounded-xl border border-border-subtle bg-surface">
        {filtered.map((entry) => (
          <li
            key={entry.id}
            className="grid gap-4 p-5 transition-colors hover:bg-subtle/40 sm:grid-cols-12 sm:p-6"
          >
            <div className="space-y-1 sm:col-span-3">
              <p className="font-mono text-xs text-accent">{entry.catalogueNo}</p>
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                {entry.track}
              </p>
              <p className="font-mono text-xs text-ink-secondary">{entry.period}</p>
            </div>

            <div className="space-y-2 sm:col-span-9">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-serif text-2xl leading-snug text-ink-primary">
                  {entry.title}
                </h2>
                {entry.highlight && (
                  <span className="rounded border border-accent/30 bg-accent-subtle px-2 py-0.5 font-mono text-[11px] font-medium text-accent">
                    {entry.highlight}
                  </span>
                )}
              </div>

              <p className="font-mono text-xs text-ink-muted">
                {entry.organisation}
              </p>

              <p className="text-sm leading-relaxed text-ink-secondary">
                {entry.summary}
              </p>

              {entry.details && entry.details.length > 0 && (
                <ul className="space-y-1 pt-1 text-sm text-ink-secondary">
                  {entry.details.map((detail) => (
                    <li key={detail} className="flex gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              )}

              {entry.certificateUrl && (
                <div className="pt-2">
                  <a
                    href={entry.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-accent hover:text-accent-hover"
                  >
                    <span>Supporting record</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
