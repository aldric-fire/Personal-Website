import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/data/site";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";

export const metadata: Metadata = {
  title: "Contact & Colophon",
  description:
    "Connect with Aldric Liew — email, GitHub, LinkedIn, SourceFoods, and site colophon.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
      <header className="space-y-3 border-b border-border-subtle pb-8">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
          CONTACT &amp; COLOPHON
        </p>
        <h1 className="font-serif text-4xl leading-tight text-ink-primary sm:text-5xl">
          Always glad to trade notes.
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
          Whether you want to talk cybersecurity, AI governance, local-first tools,
          community operations, or half-baked experiments — reach out anytime.
        </p>
      </header>

      <div className="mt-10 space-y-6">
        <section className="rounded-xl border border-border-subtle bg-surface p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-ink-primary">
                  Email
                </h2>
                {siteConfig.email.isPlaceholder && (
                  <span className="rounded border border-border-subtle bg-canvas px-1.5 py-0.5 font-mono text-[10px] text-ink-muted">
                    Placeholder
                  </span>
                )}
              </div>
              <a
                href={`mailto:${siteConfig.email.address}`}
                className="block font-mono text-base text-ink-primary underline decoration-border-strong underline-offset-4 hover:text-accent"
              >
                {siteConfig.email.address}
              </a>
              {siteConfig.email.isPlaceholder && (
                <p className="text-xs text-ink-muted">{siteConfig.email.note}</p>
              )}
            </div>
            <CopyEmailButton email={siteConfig.email.address} />
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
            Elsewhere
          </h2>
          <div className="divide-y divide-border-subtle overflow-hidden rounded-xl border border-border-subtle bg-surface">
            {siteConfig.socialLinks.map((platform) => (
              <a
                key={platform.name}
                href={platform.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-2 p-5 transition-colors hover:bg-subtle/40 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-serif text-2xl text-ink-primary group-hover:text-accent">
                      {platform.name}
                    </span>
                    {platform.isPlaceholder && (
                      <span className="rounded border border-border-subtle bg-canvas px-1.5 py-0.5 font-mono text-[10px] text-ink-muted">
                        Placeholder
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-ink-secondary">
                    {platform.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-xs text-ink-muted group-hover:text-ink-primary">
                  <span>{platform.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* Colophon */}
        <section className="rounded-xl border border-border-subtle bg-surface p-6 space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
            Colophon
          </p>
          <p className="text-sm leading-relaxed text-ink-secondary">
            Built with Next.js (App Router), React, TypeScript, Tailwind CSS, and
            plain-text Markdown — no database or paid CMS. Typeset in{" "}
            <span className="font-serif italic text-ink-primary">Instrument Serif</span>,{" "}
            <span className="font-medium text-ink-primary">Inter</span>, and{" "}
            <span className="font-mono text-xs text-ink-primary">JetBrains Mono</span>.
            Press <kbd className="rounded border border-border-subtle bg-canvas px-1.5 py-0.5 font-mono text-[11px]">⌘K</kbd> to jump anywhere or{" "}
            <kbd className="rounded border border-border-subtle bg-canvas px-1.5 py-0.5 font-mono text-[11px]">?</kbd> for shortcuts.
          </p>
          <div className="flex items-center gap-2 pt-2 font-mono text-xs text-ink-muted">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{siteConfig.location} (GMT+8)</span>
          </div>
        </section>
      </div>
    </div>
  );
}
