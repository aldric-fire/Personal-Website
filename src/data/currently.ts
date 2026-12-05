export interface CurrentlyItem {
  title: string;
  detail: string;
  tag: string;
}

export interface CurrentlyShelf {
  id: string;
  code: string;
  title: "Building" | "Learning" | "Exploring" | "Thinking" | "Reading";
  subtitle: string;
  items: CurrentlyItem[];
}

export const currentlyMeta = {
  lastUpdatedLabel: "Manually maintained snapshot — edit in src/data/currently.ts",
};

export const currentlyShelves: CurrentlyShelf[] = [
  {
    id: "building",
    code: "NOW-01",
    title: "Building",
    subtitle: "Active projects and living systems currently under development.",
    items: [
      {
        title: "InboxOS",
        detail: "Iterating on local-first AI inbox triage with explicit human-in-the-loop safeguards.",
        tag: "IN PROGRESS",
      },
      {
        title: "SourceFoods",
        detail: "Coordinating partnerships, research, and operational tooling for food redistribution.",
        tag: "ACTIVE",
      },
      {
        title: "ALDRIC / IN PROGRESS",
        detail: "Treating this website as a living studio and personal knowledge archive.",
        tag: "BUILDING",
      },
    ],
  },
  {
    id: "learning",
    code: "NOW-02",
    title: "Learning",
    subtitle: "Structured certifications, defensive fundamentals, and technical craft.",
    items: [
      {
        title: "CompTIA Security+ & Microsoft Security",
        detail: "Consolidating core security architecture, cloud posture, and operational defence.",
        tag: "STUDYING",
      },
      {
        title: "Security Operations & Threat Detection",
        detail: "Studying alert context, log analysis, and disciplined incident triage workflows.",
        tag: "STUDYING",
      },
      {
        title: "Cybersecurity Frameworks & GRC",
        detail: "Connecting risk management frameworks to practical engineering decisions.",
        tag: "STUDYING",
      },
    ],
  },
  {
    id: "exploring",
    code: "NOW-03",
    title: "Exploring",
    subtitle: "Tools, ideas, and domains I'm testing without a fixed destination.",
    items: [
      {
        title: "Local AI Systems",
        detail: "Privacy-first AI workflows that keep sensitive personal context on-device.",
        tag: "EXPLORING",
      },
      {
        title: "Human-Computer Interaction",
        detail: "Gesture-based pointers and more expressive everyday software interfaces.",
        tag: "EXPERIMENTAL",
      },
      {
        title: "Personal Knowledge Management",
        detail: "Plain-text archives, modular dashboards, and low-friction note systems.",
        tag: "EXPLORING",
      },
    ],
  },
  {
    id: "thinking",
    code: "NOW-04",
    title: "Thinking",
    subtitle: "Open questions and observations currently sitting on my desk.",
    items: [
      {
        title: "Trustworthy automation",
        detail: "How do we make AI tools genuinely helpful without quietly eroding user agency?",
        tag: "QUESTION",
      },
      {
        title: "Sustainable student & community initiatives",
        detail: "What operational habits help youth-led projects outlast their founding teams?",
        tag: "REFLECTION",
      },
    ],
  },
  {
    id: "reading",
    code: "NOW-05",
    title: "Reading",
    subtitle: "Papers, essays, and references — update with your current reading list anytime.",
    items: [
      {
        title: "AI Governance & Safety Policy Briefs",
        detail: "Following practical governance guidelines and risk frameworks for deployed AI.",
        tag: "POLICY",
      },
      {
        title: "Engineering & Design Writing",
        detail: "Essays on local-first software, calm interfaces, and resilient systems design.",
        tag: "ESSAYS",
      },
    ],
  },
];
