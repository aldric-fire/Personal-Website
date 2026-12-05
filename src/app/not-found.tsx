import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/layout/Container";

export default function NotFound() {
  return (
    <Container size="narrow" className="py-24 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
        404
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink-primary">
        Page not found
      </h1>
      <p className="mt-3 text-sm text-ink-secondary">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <div className="mt-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-surface px-4 py-2 text-sm font-medium text-ink-primary transition-colors hover:border-border-strong hover:bg-subtle"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to homepage</span>
        </Link>
      </div>
    </Container>
  );
}
