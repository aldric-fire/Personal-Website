import type { Metadata } from "next";
import { currentlyMeta, currentlyShelves } from "@/data/currently";
import { StatusStamp } from "@/components/ui/StatusStamp";

export const metadata: Metadata = {
  title: "Currently",
  description:
    "What Aldric Liew is actively building, learning, exploring, thinking about, and reading.",
};

export default function CurrentlyPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
      <header className="space-y-3 border-b border-border-subtle pb-8">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
          SPACE 06 · CURRENTLY
        </p>
        <h1 className="font-serif text-4xl leading-tight text-ink-primary sm:text-5xl">
          What&apos;s on my desk right now.
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
          A manually maintained snapshot of what I&apos;m building, studying,
          questioning, and reading — communicating honest progression rather than
          simulated live telemetry.
        </p>
        <p className="font-mono text-[11px] text-ink-muted">
          {currentlyMeta.lastUpdatedLabel}
        </p>
      </header>

      <div className="mt-10 space-y-8">
        {currentlyShelves.map((shelf) => (
          <section
            key={shelf.id}
            aria-labelledby={`shelf-${shelf.id}`}
            className="grid gap-4 rounded-xl border border-border-subtle bg-surface p-6 md:grid-cols-12"
          >
            <div className="space-y-1.5 md:col-span-4">
              <p className="font-mono text-[11px] text-accent">{shelf.code}</p>
              <h2
                id={`shelf-${shelf.id}`}
                className="font-serif text-3xl text-ink-primary"
              >
                {shelf.title}
              </h2>
              <p className="text-xs leading-relaxed text-ink-secondary">
                {shelf.subtitle}
              </p>
            </div>

            <ul className="divide-y divide-border-subtle md:col-span-8">
              {shelf.items.map((item) => (
                <li
                  key={item.title}
                  className="flex flex-col gap-2 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between"
                >
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-ink-primary">
                      {item.title}
                    </p>
                    <p className="text-sm leading-relaxed text-ink-secondary">
                      {item.detail}
                    </p>
                  </div>
                  <StatusStamp status={item.tag} className="shrink-0" />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
