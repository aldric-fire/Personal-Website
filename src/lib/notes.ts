import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

const NOTES_DIR = path.join(process.cwd(), "src", "content", "notes");

export interface NoteMeta {
  slug: string;
  title: string;
  date: string;
  category: string;
  tags: string[];
  summary: string;
  readingTime: string;
  draft?: boolean;
}

export interface NoteDetail extends NoteMeta {
  contentHtml: string;
}

function calculateReadingTime(content: string): string {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

function parseTags(rawTags: unknown): string[] {
  if (Array.isArray(rawTags)) {
    return rawTags.map((tag) => String(tag).trim()).filter(Boolean);
  }
  return [];
}

export function getAllNotes(): NoteMeta[] {
  if (!fs.existsSync(NOTES_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(NOTES_DIR)
    .filter((file) => file.endsWith(".md"));

  const notes = files.map((filename) => {
    const slug = filename.replace(/\.md$/, "");
    const fullPath = path.join(NOTES_DIR, filename);
    const raw = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(raw);

    return {
      slug,
      title: String(data.title || slug),
      date: String(data.date || ""),
      category: String(data.category || "Notes"),
      tags: parseTags(data.tags),
      summary: String(data.summary || ""),
      readingTime: calculateReadingTime(content),
      draft: Boolean(data.draft),
    };
  });

  return notes.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getNoteBySlug(slug: string): Promise<NoteDetail | null> {
  const safeSlug = slug.replace(/[^a-zA-Z0-9-_]/g, "");
  const fullPath = path.join(NOTES_DIR, `${safeSlug}.md`);

  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);
  const processed = await remark().use(html).process(content);

  return {
    slug: safeSlug,
    title: String(data.title || safeSlug),
    date: String(data.date || ""),
    category: String(data.category || "Notes"),
    tags: parseTags(data.tags),
    summary: String(data.summary || ""),
    readingTime: calculateReadingTime(content),
    draft: Boolean(data.draft),
    contentHtml: processed.toString(),
  };
}

export function getRelatedNotes(currentSlug: string, limit = 2): NoteMeta[] {
  const allNotes = getAllNotes();
  const current = allNotes.find((note) => note.slug === currentSlug);
  if (!current) return [];

  const currentTags = new Set(current.tags.map((tag) => tag.toLowerCase()));

  return allNotes
    .filter((note) => note.slug !== currentSlug)
    .map((note) => {
      let score = 0;
      if (note.category === current.category) score += 2;
      for (const tag of note.tags) {
        if (currentTags.has(tag.toLowerCase())) score += 1;
      }
      return { note, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.note);
}
