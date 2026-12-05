import * as React from "react";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  className?: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  className,
}: PageHeaderProps) {
  return (
    <header
      className={cn(
        "space-y-3 border-b border-border-subtle pb-8 sm:pb-10",
        className
      )}
    >
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
        {eyebrow}
      </p>
      <h1 className="text-3xl font-semibold tracking-tight text-ink-primary sm:text-4xl">
        {title}
      </h1>
      <p className="max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-[1.05rem]">
        {description}
      </p>
    </header>
  );
}
