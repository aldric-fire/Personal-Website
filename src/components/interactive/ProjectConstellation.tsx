"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  domainNodes,
  workshopProjects,
  type DomainNodeId,
} from "@/data/workshop";
import { StatusStamp } from "@/components/ui/StatusStamp";
import { cn } from "@/lib/utils";

const PROJECT_POSITIONS: Record<string, { x: number; y: number }> = {
  sourcefoods: { x: 26, y: 48 },
  inboxos: { x: 50, y: 49 },
  "gesture-interface": { x: 76, y: 50 },
  "personal-productivity-systems": { x: 40, y: 67 },
};

export function ProjectConstellation() {
  const [selectedSlug, setSelectedSlug] = React.useState<string>("inboxos");
  const [hoveredDomain, setHoveredDomain] = React.useState<DomainNodeId | null>(null);

  const selectedProject =
    workshopProjects.find((p) => p.slug === selectedSlug) || workshopProjects[0];

  const activeProjectsForDomain = React.useMemo(() => {
    if (!hoveredDomain) return new Set<string>([selectedProject.slug]);
    return new Set(
      workshopProjects
        .filter((project) => project.domains.includes(hoveredDomain))
        .map((project) => project.slug)
    );
  }, [hoveredDomain, selectedProject.slug]);

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Interactive SVG Map */}
      <div className="relative overflow-hidden rounded-xl border border-border-subtle bg-canvas bg-dot-paper p-4 lg:col-span-7">
        <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
          <span>FIG 01 · PROJECT ↔ DOMAIN GRAPH</span>
          <span>CLICK NODE TO INSPECT</span>
        </div>

        <svg
          viewBox="0 0 100 96"
          role="img"
          aria-label="Interactive graph showing relationships between Aldric's projects and interest domains"
          className="h-64 w-full sm:h-72"
        >
          {/* Relationship edges */}
          {workshopProjects.map((project) => {
            const pPos = PROJECT_POSITIONS[project.slug];
            if (!pPos) return null;

            return project.domains.map((domainId) => {
              const dNode = domainNodes.find((d) => d.id === domainId);
              if (!dNode) return null;

              const isHighlighted = hoveredDomain
                ? domainId === hoveredDomain
                : project.slug === selectedProject.slug;

              return (
                <line
                  key={`${project.slug}-${domainId}`}
                  x1={pPos.x}
                  y1={pPos.y}
                  x2={dNode.x}
                  y2={dNode.y}
                  stroke={
                    isHighlighted ? "var(--accent)" : "var(--border-strong)"
                  }
                  strokeWidth={isHighlighted ? 0.65 : 0.35}
                  strokeDasharray={isHighlighted ? undefined : "1.2 1.2"}
                  opacity={isHighlighted ? 0.95 : 0.45}
                />
              );
            });
          })}

          {/* Domain Nodes */}
          {domainNodes.map((domain) => {
            const isConnected = hoveredDomain
              ? hoveredDomain === domain.id
              : selectedProject.domains.includes(domain.id);

            return (
              <g
                key={domain.id}
                transform={`translate(${domain.x}, ${domain.y})`}
                onMouseEnter={() => setHoveredDomain(domain.id)}
                onMouseLeave={() => setHoveredDomain(null)}
                onClick={() =>
                  setHoveredDomain((prev) =>
                    prev === domain.id ? null : domain.id
                  )
                }
                className="cursor-pointer"
              >
                <circle
                  r={isConnected ? 2.1 : 1.5}
                  fill={isConnected ? "var(--accent)" : "var(--bg-surface)"}
                  stroke={isConnected ? "var(--accent)" : "var(--border-strong)"}
                  strokeWidth="0.5"
                />
                <text
                  y={domain.y < 50 ? -3.8 : 5.4}
                  textAnchor="middle"
                  fontSize="2.7"
                  fontFamily="var(--font-mono)"
                  fill={
                    isConnected ? "var(--text-primary)" : "var(--text-muted)"
                  }
                >
                  {domain.label}
                </text>
              </g>
            );
          })}

          {/* Project Nodes */}
          {workshopProjects.map((project) => {
            const pos = PROJECT_POSITIONS[project.slug];
            if (!pos) return null;
            const isActive = activeProjectsForDomain.has(project.slug);

            return (
              <g
                key={project.slug}
                transform={`translate(${pos.x}, ${pos.y})`}
                onClick={() => {
                  setHoveredDomain(null);
                  setSelectedSlug(project.slug);
                }}
                className="cursor-pointer"
              >
                <circle
                  r={isActive ? 3.5 : 2.6}
                  fill={isActive ? "var(--text-primary)" : "var(--bg-surface)"}
                  stroke={isActive ? "var(--accent)" : "var(--border-strong)"}
                  strokeWidth={isActive ? 0.8 : 0.5}
                />
                <text
                  y={-5}
                  textAnchor="middle"
                  fontSize="3"
                  fontWeight={isActive ? 600 : 500}
                  fill={isActive ? "var(--text-primary)" : "var(--text-secondary)"}
                >
                  {project.title.length > 18
                    ? "Productivity Sys."
                    : project.title}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Accessible button bar for keyboard users */}
        <div className="mt-2 flex flex-wrap gap-1.5 border-t border-border-subtle pt-3">
          {workshopProjects.map((project) => {
            const active = project.slug === selectedProject.slug;
            return (
              <button
                key={project.slug}
                type="button"
                onClick={() => {
                  setHoveredDomain(null);
                  setSelectedSlug(project.slug);
                }}
                aria-pressed={active}
                className={cn(
                  "rounded px-2 py-1 font-mono text-[11px] transition-colors",
                  active
                    ? "bg-ink-primary text-canvas"
                    : "border border-border-subtle bg-surface text-ink-secondary hover:border-border-strong hover:text-ink-primary"
                )}
              >
                {project.catalogueId} · {project.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Project Inspector */}
      <div className="flex flex-col justify-between rounded-xl border border-border-subtle bg-surface p-5 sm:p-6 lg:col-span-5">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs text-ink-muted">
              {selectedProject.catalogueId} · {selectedProject.category}
            </span>
            <StatusStamp status={selectedProject.status} />
          </div>

          <div className="space-y-2">
            <h3 className="font-serif text-3xl leading-tight text-ink-primary">
              {selectedProject.title}
            </h3>
            <p className="text-sm leading-relaxed text-ink-secondary">
              {selectedProject.tagline}
            </p>
          </div>

          <div className="space-y-1.5 border-t border-border-subtle pt-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
              Connected Domains
            </p>
            <div className="flex flex-wrap gap-1.5">
              {selectedProject.domains.map((domainId) => {
                const label =
                  domainNodes.find((d) => d.id === domainId)?.label || domainId;
                return (
                  <span
                    key={domainId}
                    className="rounded border border-border-subtle bg-subtle px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
                  >
                    {label}
                  </span>
                );
              })}
            </div>
          </div>

          <p className="text-xs leading-relaxed text-ink-muted">
            <span className="font-mono uppercase text-ink-secondary">
              Current progress:{" "}
            </span>
            {selectedProject.currentProgress}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
          <Link
            href={`/workshop/${selectedProject.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover"
          >
            <span>Open 10-part build log</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          {selectedProject.links[0] && (
            <a
              href={selectedProject.links[0].href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-ink-muted underline underline-offset-4 hover:text-ink-primary"
            >
              {selectedProject.links[0].label}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
