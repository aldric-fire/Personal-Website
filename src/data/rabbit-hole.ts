export type RabbitHoleShelf =
  | "Currently Exploring"
  | "Deep Dives"
  | "Interesting Discoveries"
  | "Questions Worth Investigating"
  | "Things I Want to Build";

export interface RabbitHoleEntry {
  id: string;
  code: string;
  shelf: RabbitHoleShelf;
  title: string;
  note: string;
  tags: string[];
  linkedRoute?: string;
}

export const rabbitHoleShelves: RabbitHoleShelf[] = [
  "Currently Exploring",
  "Deep Dives",
  "Interesting Discoveries",
  "Questions Worth Investigating",
  "Things I Want to Build",
];

export const rabbitHoleEntries: RabbitHoleEntry[] = [
  {
    id: "local-first-ai-boundaries",
    code: "RH-01",
    shelf: "Deep Dives",
    title: "Permission boundaries for local-first AI agents",
    note: "How to apply least-privilege security engineering to personal AI assistants so read-only triage stays frictionless while state-changing actions require explicit human confirmation.",
    tags: ["AI Governance", "Local AI", "Security"],
    linkedRoute: "/workshop/inboxos",
  },
  {
    id: "soc-alert-fatigue",
    code: "RH-02",
    shelf: "Currently Exploring",
    title: "Signal vs. noise in modern Security Operations workflows",
    note: "Studying how detection engineering, context enrichment, and clear triage playbooks help analysts focus on real threats instead of drowning in false positives.",
    tags: ["Cybersecurity", "SOC", "Threat Detection"],
  },
  {
    id: "grc-meets-engineering",
    code: "RH-03",
    shelf: "Questions Worth Investigating",
    title: "Why do security policies fail when they ignore human workflows?",
    note: "Exploring how GRC frameworks can be translated into sensible technical defaults rather than friction-heavy checklists people work around.",
    tags: ["GRC", "Policy", "Systems Thinking"],
    linkedRoute: "/notes/cybersecurity-beyond-technical-controls",
  },
  {
    id: "gesture-ergonomics",
    code: "RH-04",
    shelf: "Interesting Discoveries",
    title: "The 'Midas Touch' problem in gesture-based computer interfaces",
    note: "Early experiments with gesture pointers showed that disengaging a gesture cleanly is harder — and more important — than recognising the gesture itself.",
    tags: ["HCI", "Prototyping"],
    linkedRoute: "/workshop/gesture-interface",
  },
  {
    id: "plain-text-longevity",
    code: "RH-05",
    shelf: "Interesting Discoveries",
    title: "Why plain-text Markdown archives outlast almost every productivity app",
    note: "Keeping notes and structured records in portable local files means your thinking stays readable, version-controlled, and independent of any single SaaS vendor.",
    tags: ["PKM", "Productivity", "Architecture"],
  },
  {
    id: "ai-governance-pragmatism",
    code: "RH-06",
    shelf: "Questions Worth Investigating",
    title: "What does practical AI governance look like for small teams?",
    note: "Most AI governance frameworks are written for large enterprises. How do youth initiatives and small builders adopt lightweight, honest safeguards?",
    tags: ["AI Governance", "Community Tech"],
  },
  {
    id: "civic-ops-toolkit",
    code: "RH-07",
    shelf: "Things I Want to Build",
    title: "A zero-friction handover kit for volunteer-run community teams",
    note: "Lightweight operational templates and checklists so student-led initiatives don't lose momentum whenever committee members graduate.",
    tags: ["Community", "Operations", "Product"],
    linkedRoute: "/workshop/sourcefoods",
  },
  {
    id: "personal-knowledge-graph",
    code: "RH-08",
    shelf: "Things I Want to Build",
    title: "A personal research graph connecting notes, books, and side projects",
    note: "An eventual expansion for this site: linking public Field Notes, Rabbit Hole topics, and Workshop prototypes into a browsable knowledge map.",
    tags: ["PKM", "Software Engineering", "Systems"],
    linkedRoute: "/workshop/personal-productivity-systems",
  },
  {
    id: "why-ai-architectures-work",
    code: "RH-09",
    shelf: "Currently Exploring",
    title: "Small local models vs. frontier models for personal workflows",
    note: "Testing where smaller, faster local models are already 'good enough' for classification and summarisation — and where deeper reasoning is still needed.",
    tags: ["AI", "Local AI", "Experiments"],
  },
];
