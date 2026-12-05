import * as React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "accent" | "outline" | "experimental";
}

export function Badge({
  variant = "default",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2 py-0.5 font-mono text-[11px] font-medium leading-5",
        variant === "default" &&
          "bg-subtle text-ink-secondary border border-border-subtle",
        variant === "accent" &&
          "bg-accent-subtle text-accent border border-accent/20",
        variant === "outline" &&
          "border border-border-subtle text-ink-muted bg-transparent",
        variant === "experimental" &&
          "border border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
