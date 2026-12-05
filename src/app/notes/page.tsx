import type { Metadata } from "next";
import { getAllNotes } from "@/lib/notes";
import { FieldNotesExplorer } from "@/components/sections/FieldNotesExplorer";

export const metadata: Metadata = {
  title: "The Field Notes",
  description:
    "Technical articles, project reflections, research summaries, and observations on cybersecurity, AI governance, and building.",
};

export default function FieldNotesPage() {
  const notes = getAllNotes();

  return (
    <div className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
      <header className="space-y-3 border-b border-border-subtle pb-8">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
          SPACE 05 · THE FIELD NOTES
        </p>
        <h1 className="font-serif text-4xl leading-tight text-ink-primary sm:text-5xl">
          Writing, reflections, and technical notes.
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
          Markdown-backed field notes documenting lessons from projects,
          cybersecurity &amp; governance reflections, and experiments in progress.
        </p>
      </header>

      <div className="mt-10">
        <FieldNotesExplorer notes={notes} />
      </div>
    </div>
  );
}
