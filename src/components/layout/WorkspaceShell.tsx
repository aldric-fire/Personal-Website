"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Command,
  Dices,
  Keyboard,
  Mail,
  Menu,
  Sparkles,
  X,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { workshopProjects } from "@/data/workshop";
import { rabbitHoleEntries } from "@/data/rabbit-hole";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import {
  CommandPalette,
  type PaletteNoteItem,
} from "@/components/interactive/CommandPalette";
import { cn } from "@/lib/utils";

interface WorkspaceShellProps {
  children: React.ReactNode;
  notes: PaletteNoteItem[];
}

export function WorkspaceShell({ children, notes }: WorkspaceShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [paletteOpen, setPaletteOpen] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [shortcutsOpen, setShortcutsOpen] = React.useState(false);
  const [easterEggNote, setEasterEggNote] = React.useState<string | null>(null);

  const randomDestinations = React.useMemo(() => {
    const projectRoutes = workshopProjects.map((p) => `/workshop/${p.slug}`);
    const noteRoutes = notes.map((n) => `/notes/${n.slug}`);
    const rabbitRoutes = rabbitHoleEntries.map(
      (entry) => entry.linkedRoute || `/rabbit-hole#${entry.id}`
    );
    return Array.from(new Set([...projectRoutes, ...noteRoutes, ...rabbitRoutes]));
  }, [notes]);

  const handleRandomRabbitHole = React.useCallback(() => {
    const candidates = randomDestinations.filter((route) => route !== pathname);
    const pool = candidates.length > 0 ? candidates : randomDestinations;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (pick) {
      setMobileOpen(false);
      router.push(pick);
    }
  }, [pathname, randomDestinations, router]);

  // Global keyboard shortcuts: Cmd/Ctrl+K (palette) and ? (shortcuts overlay)
  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setShortcutsOpen(false);
        setPaletteOpen((prev) => !prev);
        return;
      }

      if (!isTyping && event.key === "?" && !event.metaKey && !event.ctrlKey) {
        event.preventDefault();
        setPaletteOpen(false);
        setShortcutsOpen((prev) => !prev);
        return;
      }

      if (event.key === "Escape") {
        setShortcutsOpen(false);
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const triggerStampEasterEgg = () => {
    const messages = [
      "Colophon note: Everything here is static Markdown + TypeScript — zero database, built to last.",
      "Field observation: Good systems stay calm even when five projects run in parallel.",
      "Tip: Press ⌘K (or Ctrl+K) anywhere to jump across spaces, or press ? for shortcuts.",
    ];
    const next = messages[Math.floor(Math.random() * messages.length)];
    setEasterEggNote(next);
    window.setTimeout(() => setEasterEggNote(null), 5000);
  };

  return (
    <div className="min-h-screen bg-canvas text-ink-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-ink-primary focus:px-3 py-2 text-sm font-medium text-canvas"
      >
        Skip to main content
      </a>

      {/* Desktop Left Workspace Rail */}
      <aside
        aria-label="Workspace navigation"
        className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col justify-between border-r border-border-subtle bg-surface lg:flex"
      >
        <div className="flex flex-col">
          {/* Brand Stamp */}
          <div className="border-b border-border-subtle px-5 py-5">
            <Link
              href="/"
              className="group block space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  SG · STUDIO ARCHIVE
                </span>
                <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              </div>
              <p className="font-serif text-2xl leading-none tracking-tight text-ink-primary group-hover:text-accent transition-colors">
                Aldric Liew
              </p>
            </Link>

            <button
              type="button"
              onClick={triggerStampEasterEgg}
              title="Click for a hidden studio note"
              className="mt-2.5 inline-flex items-center gap-1.5 rounded border border-border-subtle bg-canvas px-2 py-0.5 font-mono text-[10px] tracking-[0.1em] text-ink-secondary transition-colors hover:border-accent/50 hover:text-accent"
            >
              <Sparkles className="h-2.5 w-2.5 text-accent" aria-hidden="true" />
              <span>IN PROGRESS.</span>
            </button>
          </div>

          {/* Quick Command Trigger */}
          <div className="border-b border-border-subtle px-4 py-3">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="flex w-full items-center justify-between rounded-lg border border-border-subtle bg-canvas px-3 py-2 text-xs text-ink-muted transition-colors hover:border-border-strong hover:text-ink-primary"
            >
              <span className="inline-flex items-center gap-2">
                <Command className="h-3.5 w-3.5" />
                <span>Jump anywhere...</span>
              </span>
              <kbd className="rounded border border-border-subtle bg-surface px-1.5 py-0.5 font-mono text-[10px]">
                ⌘K
              </kbd>
            </button>
          </div>

          {/* Numbered Spaces */}
          <nav aria-label="Spaces" className="space-y-0.5 px-3 py-4">
            <p className="px-2.5 pb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              Spaces
            </p>
            {siteConfig.spaces.map((space) => {
              const isActive =
                space.href === "/"
                  ? pathname === "/"
                  : pathname === space.href ||
                    pathname.startsWith(`${space.href}/`);

              return (
                <Link
                  key={space.href}
                  href={space.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "group flex items-center justify-between rounded-lg px-2.5 py-2 text-sm transition-colors",
                    isActive
                      ? "bg-subtle font-medium text-ink-primary"
                      : "text-ink-secondary hover:bg-subtle/60 hover:text-ink-primary"
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className={cn(
                        "font-mono text-[11px]",
                        isActive ? "text-accent" : "text-ink-muted"
                      )}
                    >
                      {space.code}
                    </span>
                    <span>{space.label}</span>
                  </span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-accent"
                    />
                  )}
                </Link>
              );
            })}

            <div className="my-3 border-t border-border-subtle" />

            <Link
              href="/contact"
              aria-current={pathname === "/contact" ? "page" : undefined}
              className={cn(
                "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition-colors",
                pathname === "/contact"
                  ? "bg-subtle font-medium text-ink-primary"
                  : "text-ink-secondary hover:bg-subtle/60 hover:text-ink-primary"
              )}
            >
              <Mail className="h-3.5 w-3.5 text-ink-muted" />
              <span>Contact &amp; Colophon</span>
            </Link>
          </nav>
        </div>

        {/* Bottom Rail Controls */}
        <div className="space-y-2.5 border-t border-border-subtle p-4">
          <button
            type="button"
            onClick={handleRandomRabbitHole}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-accent/35 bg-accent-subtle px-3 py-2 font-mono text-xs font-medium text-accent transition-colors hover:bg-accent hover:text-white"
          >
            <Dices className="h-3.5 w-3.5" />
            <span>Random Rabbit Hole</span>
          </button>

          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={() => setShortcutsOpen(true)}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-muted hover:text-ink-primary"
            >
              <Keyboard className="h-3.5 w-3.5" />
              <span>Shortcuts (?)</span>
            </button>
            <ThemeToggle />
          </div>
        </div>
      </aside>

      {/* Mobile / Tablet Sticky Top Bar */}
      <header className="sticky top-0 z-30 border-b border-border-subtle bg-surface/90 backdrop-blur-md lg:hidden">
        <div className="flex h-14 items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2">
            <span className="font-serif text-xl text-ink-primary">Aldric Liew</span>
            <span className="rounded border border-border-subtle bg-canvas px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-accent">
              IN PROGRESS
            </span>
          </Link>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command palette"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border-subtle bg-canvas text-ink-secondary hover:text-ink-primary"
            >
              <Command className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={handleRandomRabbitHole}
              aria-label="Jump to random rabbit hole"
              title="Random Rabbit Hole"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-accent/35 bg-accent-subtle text-accent"
            >
              <Dices className="h-3.5 w-3.5" />
            </button>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border-subtle bg-canvas text-ink-secondary hover:text-ink-primary"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-border-subtle bg-surface px-4 py-3"
          >
            <div className="grid gap-1">
              {siteConfig.spaces.map((space) => {
                const isActive =
                  space.href === "/"
                    ? pathname === "/"
                    : pathname === space.href ||
                      pathname.startsWith(`${space.href}/`);
                return (
                  <Link
                    key={space.href}
                    href={space.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2 text-sm",
                      isActive
                        ? "bg-subtle font-medium text-ink-primary"
                        : "text-ink-secondary hover:bg-subtle/60"
                    )}
                  >
                    <span className="font-mono text-xs text-accent">
                      {space.code}
                    </span>
                    <span>{space.label}</span>
                  </Link>
                );
              })}
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-ink-secondary hover:bg-subtle/60"
              >
                <span className="font-mono text-xs text-ink-muted">07</span>
                <span>Contact &amp; Colophon</span>
              </Link>
            </div>
          </nav>
        )}
      </header>

      {/* Main Content Area */}
      <div className="flex min-h-screen flex-col lg:pl-64">
        <main id="main-content" className="flex-1">
          {children}
        </main>

        <footer className="mt-20 border-t border-border-subtle bg-surface/60">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-ink-secondary">
                {siteConfig.brandTitle}
              </span>
              <span aria-hidden="true">·</span>
              <span>© 2026 {siteConfig.name} · {siteConfig.location}</span>
            </div>
            <div className="flex items-center gap-4 font-mono">
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                className="hover:text-ink-primary"
              >
                ⌘K Palette
              </button>
              <button
                type="button"
                onClick={handleRandomRabbitHole}
                className="text-accent hover:text-accent-hover"
              >
                Random 🎲
              </button>
            </div>
          </div>
        </footer>
      </div>

      {/* Easter Egg Toast */}
      {easterEggNote && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 max-w-sm rounded-xl border border-border-strong bg-surface px-4 py-3 shadow-lg"
        >
          <p className="font-mono text-[10px] uppercase tracking-wider text-accent">
            Studio Marginalia
          </p>
          <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
            {easterEggNote}
          </p>
        </div>
      )}

      {/* Shortcuts Modal (press ?) */}
      {shortcutsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Keyboard shortcuts"
          onClick={() => setShortcutsOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 px-4 backdrop-blur-[2px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-xl border border-border-strong bg-surface p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border-subtle pb-3">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-primary">
                Keyboard Shortcuts &amp; Quirks
              </p>
              <button
                type="button"
                onClick={() => setShortcutsOpen(false)}
                aria-label="Close shortcuts"
                className="rounded p-1 text-ink-muted hover:text-ink-primary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-ink-secondary">Open Command Palette</dt>
                <dd className="font-mono text-xs text-ink-primary">⌘K / Ctrl+K</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-ink-secondary">Open this Shortcuts sheet</dt>
                <dd className="font-mono text-xs text-ink-primary">?</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-ink-secondary">Close dialogs / menus</dt>
                <dd className="font-mono text-xs text-ink-primary">Esc</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-ink-secondary">Hidden marginalia note</dt>
                <dd className="font-mono text-xs text-accent">Click IN PROGRESS.</dd>
              </div>
            </dl>
          </div>
        </div>
      )}

      {/* Command Palette */}
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        notes={notes}
        onRandomRabbitHole={handleRandomRabbitHole}
      />
    </div>
  );
}
