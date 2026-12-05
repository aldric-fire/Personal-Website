export interface SpaceNavItem {
  code: string;
  label: string;
  shortLabel: string;
  href: string;
  description: string;
}

export interface IdentityFacet {
  code: string;
  title: string;
  summary: string;
}

export interface SocialLink {
  name: string;
  label: string;
  href: string;
  isPlaceholder?: boolean;
  description: string;
}

export const siteConfig = {
  name: "Aldric Liew",
  monogram: "AL",
  brandTitle: "ALDRIC / IN PROGRESS.",
  tagline: "A living archive of things I'm building, learning, questioning and exploring.",
  location: "Singapore",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://aldricliew.com",
  shortIntro:
    "Singapore-based cybersecurity and technology enthusiast (Cybersecurity & Digital Forensics, Temasek Polytechnic). I work at the intersection of cyber defence, AI governance, community operations, and human-centred software — documenting both the finished artifacts and the messy thinking behind them.",
  email: {
    address: "hello@aldricliew.com",
    isPlaceholder: true,
    note: "Placeholder email — update in src/data/site.ts before deployment.",
  },
  spaces: [
    {
      code: "01",
      label: "The Front Desk",
      shortLabel: "Front Desk",
      href: "/",
      description: "Modular overview of active work, curiosities, and connections.",
    },
    {
      code: "02",
      label: "The Workshop",
      shortLabel: "Workshop",
      href: "/workshop",
      description: "Projects, experiments, concepts, and 10-part build logs.",
    },
    {
      code: "03",
      label: "The Archive",
      shortLabel: "Archive",
      href: "/archive",
      description: "Academic, operational exposure, leadership, and verified milestones.",
    },
    {
      code: "04",
      label: "The Rabbit Hole",
      shortLabel: "Rabbit Hole",
      href: "/rabbit-hole",
      description: "Research notebook of deep dives, discoveries, and open questions.",
    },
    {
      code: "05",
      label: "The Field Notes",
      shortLabel: "Field Notes",
      href: "/notes",
      description: "Essays, technical notes, project reflections, and lessons.",
    },
    {
      code: "06",
      label: "Currently",
      shortLabel: "Currently",
      href: "/currently",
      description: "What I am actively building, studying, exploring, and reading.",
    },
  ] as SpaceNavItem[],
  identityFacets: [
    {
      code: "A",
      title: "The Cybersecurity Mind",
      summary: "Security operations, threat detection, digital forensics, GRC & AI governance.",
    },
    {
      code: "B",
      title: "The Builder",
      summary: "Turning ideas into working software, local-first AI tools, and prototypes.",
    },
    {
      code: "C",
      title: "The Community Innovator",
      summary: "Co-founder & Executive Director at SourceFoods; civic-tech volunteering.",
    },
    {
      code: "D",
      title: "The Systems Thinker",
      summary: "Personal knowledge management, productivity systems, architecture & HCI.",
    },
    {
      code: "E",
      title: "The Curious Experimenter",
      summary: "Hackathons, competitions, half-formed ideas, and learning in public.",
    },
  ] as IdentityFacet[],
  socialLinks: [
    {
      name: "GitHub",
      label: "github.com/aldric-fire",
      href: "https://github.com/aldric-fire",
      isPlaceholder: false,
      description: "Open-source repositories, prototypes, and local-first AI experiments.",
    },
    {
      name: "LinkedIn",
      label: "linkedin.com/in/your-profile",
      href: "https://www.linkedin.com",
      isPlaceholder: true,
      description: "Professional profile, academic journey, and community updates.",
    },
    {
      name: "SourceFoods",
      label: "sourcefoods.org",
      href: "https://sourcefoods.org",
      isPlaceholder: false,
      description: "Youth-led food redistribution and community operations initiative.",
    },
  ] as SocialLink[],
};
