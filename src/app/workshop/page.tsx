import type { Metadata } from "next";
import { workshopCategories, workshopProjects } from "@/data/workshop";
import { WorkshopExplorer } from "@/components/sections/WorkshopExplorer";
import { ProjectConstellation } from "@/components/interactive/ProjectConstellation";

export const metadata: Metadata = {
  title: "The Workshop",
  description:
    "Projects, experiments, concepts, and 10-part build logs across cybersecurity, AI, productivity, HCI, and community technology.",
};

export default function WorkshopPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <header className="space-y-3 border-b border-border-subtle pb-8">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
          SPACE 02 · THE WORKSHOP
        </p>
        <h1 className="font-serif text-4xl leading-tight text-ink-primary sm:text-5xl">
          Projects, prototypes, and honest work-in-progress.
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
          Not everything here is a finished product — and that&apos;s intentional.
          Each entry documents the original problem, thought process, challenges,
          and current state.
        </p>
      </header>

      <section aria-label="Project relationships" className="mt-10">
        <ProjectConstellation />
      </section>

      <section aria-label="Workshop catalogue" className="mt-12">
        <WorkshopExplorer
          projects={workshopProjects}
          categories={workshopCategories}
        />
      </section>
    </div>
  );
}
