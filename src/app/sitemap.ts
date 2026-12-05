import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";
import { workshopProjects } from "@/data/workshop";
import { getAllNotes } from "@/lib/notes";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/workshop",
    "/archive",
    "/rabbit-hole",
    "/notes",
    "/currently",
    "/contact",
  ].map((route) => ({
    url: `${siteConfig.url}${route}`,
  }));

  const projectRoutes = workshopProjects.map((project) => ({
    url: `${siteConfig.url}/workshop/${project.slug}`,
  }));

  const noteRoutes = getAllNotes().map((note) => ({
    url: `${siteConfig.url}/notes/${note.slug}`,
    ...(note.date ? { lastModified: note.date } : {}),
  }));

  return [...staticRoutes, ...projectRoutes, ...noteRoutes];
}
