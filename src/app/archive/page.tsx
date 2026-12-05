import type { Metadata } from "next";
import { archiveEntries, archiveTracks } from "@/data/archive";
import { ArchiveExplorer } from "@/components/sections/ArchiveExplorer";

export const metadata: Metadata = {
  title: "The Archive",
  description:
    "Academic background, cybersecurity operations exposure, leadership, and verified achievements of Aldric Liew.",
};

export default function ArchivePage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <header className="space-y-3 border-b border-border-subtle pb-8">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
          SPACE 03 · THE ARCHIVE
        </p>
        <h1 className="font-serif text-4xl leading-tight text-ink-primary sm:text-5xl">
          Milestones, leadership, and verified records.
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
          An archival catalogue of academic study, operational exposure, community
          leadership, and competition milestones — structured for exploration rather
          than a traditional resume.
        </p>
      </header>

      <div className="mt-10">
        <ArchiveExplorer entries={archiveEntries} tracks={archiveTracks} />
      </div>
    </div>
  );
}
