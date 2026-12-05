import * as React from "react";
import { cn } from "@/lib/utils";

interface StatusStampProps {
  status: string;
  className?: string;
}

export function StatusStamp({ status, className }: StatusStampProps) {
  const upper = status.toUpperCase();

  const tone =
    upper === "ACTIVE" || upper === "BUILDING"
      ? "border-accent/35 bg-accent-subtle text-accent"
      : upper === "EXPERIMENTAL" || upper === "CONCEPT"
        ? "border-amber-600/35 bg-amber-500/10 text-amber-800 dark:text-amber-300"
        : upper === "COMPLETED"
          ? "border-emerald-600/35 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300"
          : "border-border-strong bg-subtle text-ink-secondary";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded border px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em]",
        tone,
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          upper === "ACTIVE" || upper === "BUILDING"
            ? "bg-accent"
            : upper === "EXPERIMENTAL" || upper === "CONCEPT"
              ? "bg-amber-600 dark:bg-amber-400"
              : upper === "COMPLETED"
                ? "bg-emerald-600 dark:bg-emerald-400"
                : "bg-ink-muted"
        )}
      />
      <span>{upper}</span>
    </span>
  );
}
