import type { Metadata } from "next";
import { rabbitHoleEntries, rabbitHoleShelves } from "@/data/rabbit-hole";
import { RabbitHoleExplorer } from "@/components/sections/RabbitHoleExplorer";

export const metadata: Metadata = {
  title: "The Rabbit Hole",
  description:
    "Research notebook of things Aldric Liew is currently exploring, deep dives, discoveries, open questions, and future build ideas.",
};

export default function RabbitHolePage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <header className="space-y-3 border-b border-border-subtle pb-8">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
          SPACE 04 · THE RABBIT HOLE
        </p>
        <h1 className="font-serif text-4xl leading-tight text-ink-primary sm:text-5xl">
          A research notebook of curiosities and open questions.
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
          Ideas I&apos;m investigating, architectures that caught my eye, things I
          haven&apos;t figured out yet, and experiments waiting for a weekend.
        </p>
      </header>

      <div className="mt-10">
        <RabbitHoleExplorer
          entries={rabbitHoleEntries}
          shelves={rabbitHoleShelves}
        />
      </div>
    </div>
  );
}
