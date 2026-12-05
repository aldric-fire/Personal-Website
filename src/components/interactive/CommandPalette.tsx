"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  ArrowRight,
  Compass,
  CornerDownLeft,
  Dices,
  FileText,
  FolderGit2,
  Mail,
  Moon,
  Search,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { workshopProjects } from "@/data/workshop";
import { rabbitHoleEntries } from "@/data/rabbit-hole";
import { cn } from "@/lib/utils";

export interface PaletteNoteItem {
  slug: string;
  title: string;
  category: string;
}

interface CommandItem {
  id: string;
  group: "Spaces" | "Workshop" | "Field Notes" | "Rabbit Hole" | "Actions";
  title: string;
  subtitle: string;
  href?: string;
  action?: () => void;
  keywords?: string;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  notes: PaletteNoteItem[];
  onRandomRabbitHole: () => void;
}

export function CommandPalette({
  open,
  onClose,
  notes,
  onRandomRabbitHole,
}: CommandPaletteProps) {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const items = React.useMemo<CommandItem[]>(() => {
    const spaceItems: CommandItem[] = [
      ...siteConfig.spaces.map((space) => ({
        id: `space-${space.code}`,
        group: "Spaces" as const,
        title: `${space.code} · ${space.label}`,
        subtitle: space.description,
        href: space.href,
      })),
      {
        id: "space-contact",
        group: "Spaces",
        title: "Contact & Colophon",
        subtitle: "Email, GitHub, LinkedIn, and site colophon.",
        href: "/contact",
      },
    ];

    const projectItems: CommandItem[] = workshopProjects.map((project) => ({
      id: `project-${project.slug}`,
      group: "Workshop",
      title: `${project.catalogueId} · ${project.title}`,
      subtitle: `${project.status} — ${project.tagline}`,
      href: `/workshop/${project.slug}`,
      keywords: project.category,
    }));

    const noteItems: CommandItem[] = notes.map((note) => ({
      id: `note-${note.slug}`,
      group: "Field Notes",
      title: note.title,
      subtitle: note.category,
      href: `/notes/${note.slug}`,
    }));

    const rabbitItems: CommandItem[] = rabbitHoleEntries.slice(0, 6).map((entry) => ({
      id: `rh-${entry.id}`,
      group: "Rabbit Hole",
      title: `${entry.code} · ${entry.title}`,
      subtitle: entry.shelf,
      href: entry.linkedRoute || `/rabbit-hole#${entry.id}`,
      keywords: entry.tags.join(" "),
    }));

    const actionItems: CommandItem[] = [
      {
        id: "action-random",
        group: "Actions",
        title: "Random Rabbit Hole",
        subtitle: "Jump to a surprise project, note, or curiosity.",
        action: () => {
          onClose();
          onRandomRabbitHole();
        },
      },
      {
        id: "action-theme",
        group: "Actions",
        title:
          resolvedTheme === "dark"
            ? "Switch to Warm Paper (Light Mode)"
            : "Switch to Studio Charcoal (Dark Mode)",
        subtitle: "Toggle interface colour theme.",
        action: () => {
          setTheme(resolvedTheme === "dark" ? "light" : "dark");
          onClose();
        },
      },
      {
        id: "action-email",
        group: "Actions",
        title: `Copy email (${siteConfig.email.address})`,
        subtitle: "Copy contact address to clipboard.",
        action: () => {
          void navigator.clipboard?.writeText(siteConfig.email.address);
          onClose();
        },
      },
    ];

    return [
      ...spaceItems,
      ...actionItems,
      ...projectItems,
      ...noteItems,
      ...rabbitItems,
    ];
  }, [notes, onClose, onRandomRabbitHole, resolvedTheme, setTheme]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) => {
      const text = `${item.title} ${item.subtitle} ${item.group} ${item.keywords || ""}`.toLowerCase();
      return text.includes(q);
    });
  }, [items, query]);

  const safeActiveIndex =
    filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

  React.useEffect(() => {
    if (!open) return;
    const frame = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [open]);

  if (!open) return null;

  const executeItem = (item: CommandItem) => {
    if (item.action) {
      item.action();
    } else if (item.href) {
      onClose();
      router.push(item.href);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev + 1) % filtered.length : 0
      );
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (event.key === "Enter" && filtered[safeActiveIndex]) {
      event.preventDefault();
      executeItem(filtered[safeActiveIndex]);
    }
  };

  const getGroupIcon = (item: CommandItem) => {
    if (item.id === "action-random") return <Dices className="h-4 w-4 text-accent" />;
    if (item.id === "action-theme")
      return resolvedTheme === "dark" ? (
        <Sun className="h-4 w-4 text-ink-muted" />
      ) : (
        <Moon className="h-4 w-4 text-ink-muted" />
      );
    if (item.id === "action-email") return <Mail className="h-4 w-4 text-ink-muted" />;
    if (item.group === "Workshop") return <FolderGit2 className="h-4 w-4 text-ink-muted" />;
    if (item.group === "Field Notes") return <FileText className="h-4 w-4 text-ink-muted" />;
    if (item.group === "Rabbit Hole") return <Sparkles className="h-4 w-4 text-ink-muted" />;
    return <Compass className="h-4 w-4 text-ink-muted" />;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-[12vh] backdrop-blur-[2px]"
      onClick={onClose}
      onKeyDown={handleKeyDown}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-xl border border-border-strong bg-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-border-subtle px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Jump to a space, project, note, or action..."
            aria-label="Search command palette"
            className="w-full bg-transparent text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded p-1 text-ink-muted hover:bg-subtle hover:text-ink-primary"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-8 text-center text-sm text-ink-muted">
              No matching spaces, projects, or notes for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <ul role="listbox" className="space-y-0.5">
              {filtered.map((item, idx) => {
                const isActive = idx === safeActiveIndex;
                return (
                  <li key={item.id} role="option" aria-selected={isActive}>
                    <button
                      type="button"
                      onClick={() => executeItem(item)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={cn(
                        "flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors",
                        isActive ? "bg-subtle text-ink-primary" : "text-ink-secondary"
                      )}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="shrink-0">{getGroupIcon(item)}</span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-ink-primary">
                            {item.title}
                          </p>
                          <p className="truncate text-xs text-ink-muted">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <span className="hidden font-mono text-[10px] uppercase tracking-wider text-ink-muted sm:inline">
                          {item.group}
                        </span>
                        {isActive && (
                          <ArrowRight className="h-3.5 w-3.5 text-accent" />
                        )}
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border-subtle bg-canvas px-4 py-2 font-mono text-[11px] text-ink-muted">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span className="inline-flex items-center gap-1">
              <CornerDownLeft className="h-3 w-3" /> Open
            </span>
          </div>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
