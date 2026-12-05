import type { Metadata } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { WorkspaceShell } from "@/components/layout/WorkspaceShell";
import { siteConfig } from "@/data/site";
import { getAllNotes } from "@/lib/notes";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.brandTitle} — ${siteConfig.name}`,
    template: `%s — ${siteConfig.brandTitle}`,
  },
  description: siteConfig.tagline,
  keywords: [
    "Aldric Liew",
    "ALDRIC IN PROGRESS",
    "Cybersecurity",
    "Digital Forensics",
    "Temasek Polytechnic",
    "AI Governance",
    "GRC",
    "SourceFoods",
    "InboxOS",
    "Singapore",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_SG",
    url: siteConfig.url,
    siteName: siteConfig.brandTitle,
    title: `${siteConfig.brandTitle} — ${siteConfig.name}`,
    description: siteConfig.tagline,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.brandTitle} — ${siteConfig.name}`,
    description: siteConfig.tagline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const paletteNotes = getAllNotes().map((note) => ({
    slug: note.slug,
    title: note.title,
    category: note.category,
  }));

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-canvas text-ink-primary">
        <ThemeProvider>
          <WorkspaceShell notes={paletteNotes}>{children}</WorkspaceShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
