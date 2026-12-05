import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getAllNotes, getNoteBySlug, getRelatedNotes } from "@/lib/notes";
import { ReadingProgress } from "@/components/ui/ReadingProgress";
import { formatDate } from "@/lib/utils";

interface NotePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllNotes().map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({
  params,
}: NotePageProps): Promise<Metadata> {
  const { slug } = await params;
  const note = await getNoteBySlug(slug);
  if (!note) return { title: "Note Not Found" };
  return {
    title: note.title,
    description: note.summary,
  };
}

export default async function NoteDetailPage({ params }: NotePageProps) {
  const { slug } = await params;
  const note = await getNoteBySlug(slug);

  if (!note) {
    notFound();
  }

  const related = getRelatedNotes(note.slug, 2);

  return (
    <>
      <ReadingProgress />
      <div className="mx-auto max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
        <Link
          href="/notes"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-secondary transition-colors hover:text-ink-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to The Field Notes</span>
        </Link>

        <article className="mt-8">
          <header className="space-y-4 border-b border-border-subtle pb-8">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink-muted">
              <span className="text-accent">{note.category}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={note.date}>{formatDate(note.date)}</time>
              <span aria-hidden="true">·</span>
              <span>{note.readingTime}</span>
            </div>

            <h1 className="font-serif text-4xl leading-tight text-ink-primary sm:text-5xl">
              {note.title}
            </h1>

            {note.summary && (
              <p className="text-base leading-relaxed text-ink-secondary">
                {note.summary}
              </p>
            )}

            {note.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {note.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-border-subtle bg-surface px-2 py-0.5 font-mono text-[11px] text-ink-muted"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </header>

          <div
            className="prose-notes mt-8"
            dangerouslySetInnerHTML={{ __html: note.contentHtml }}
          />
        </article>

        {related.length > 0 && (
          <section
            aria-labelledby="related-notes-heading"
            className="mt-16 border-t border-border-subtle pt-10"
          >
            <p
              id="related-notes-heading"
              className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted"
            >
              Related Field Notes
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/notes/${item.slug}`}
                  className="group rounded-xl border border-border-subtle bg-surface p-5 transition-colors hover:border-border-strong"
                >
                  <p className="font-mono text-[11px] text-accent">
                    {item.category}
                  </p>
                  <h2 className="mt-1.5 font-serif text-2xl leading-snug text-ink-primary group-hover:text-accent">
                    {item.title}
                  </h2>
                  <span className="mt-3 inline-flex items-center gap-1 font-mono text-xs text-ink-muted group-hover:text-ink-primary">
                    <span>Read</span>
                    <ArrowRight className="h-3 w-3" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
