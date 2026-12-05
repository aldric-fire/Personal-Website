export type WorkshopCategory =
  | "Cybersecurity"
  | "Artificial Intelligence"
  | "Software Development"
  | "Productivity"
  | "Community Technology"
  | "Experimental Projects";

export type WorkshopStatus =
  | "ACTIVE"
  | "IN PROGRESS"
  | "EXPERIMENTAL"
  | "CONCEPT"
  | "COMPLETED"
  | "ARCHIVED";

export type DomainNodeId =
  | "cybersecurity"
  | "ai"
  | "community"
  | "productivity"
  | "hci"
  | "governance";

export interface WorkshopProject {
  slug: string;
  catalogueId: string;
  title: string;
  tagline: string;
  category: WorkshopCategory;
  status: WorkshopStatus;
  role: string;
  domains: DomainNodeId[];
  links: Array<{ label: string; href: string }>;
  // 10-part deep dive structure
  overview: string;
  originalProblem: string;
  whyBuilt: string;
  researchAndThinking: string;
  architectureAndTech: {
    summary: string;
    stack: string[];
  };
  developmentJourney: string[];
  challengesEncountered: string[];
  currentProgress: string;
  outcomesAndLessons: string[];
}

export const domainNodes: Array<{
  id: DomainNodeId;
  label: string;
  x: number;
  y: number;
}> = [
  { id: "community", label: "Community & Ops", x: 16, y: 24 },
  { id: "governance", label: "Governance & Trust", x: 50, y: 16 },
  { id: "cybersecurity", label: "Cybersecurity", x: 84, y: 24 },
  { id: "ai", label: "Local & Applied AI", x: 22, y: 78 },
  { id: "productivity", label: "Productivity Systems", x: 54, y: 84 },
  { id: "hci", label: "Human-Computer Interaction", x: 84, y: 76 },
];

export const workshopProjects: WorkshopProject[] = [
  {
    slug: "sourcefoods",
    catalogueId: "WS-01",
    title: "SourceFoods",
    tagline:
      "Youth-led community initiative using technology, partnerships, and research to improve food redistribution.",
    category: "Community Technology",
    status: "ACTIVE",
    role: "Co-founder & Executive Director",
    domains: ["community", "governance", "productivity"],
    links: [{ label: "sourcefoods.org", href: "https://sourcefoods.org" }],
    overview:
      "SourceFoods is a youth-led initiative focused on strengthening food redistribution and community operations in Singapore. Rather than treating food security purely as a software problem, it combines practical operational tooling, ground research, and community partnerships.",
    originalProblem:
      "Community food redistribution often relies on fragmented spreadsheets, ad-hoc messaging, and stretched volunteer coordination. Good intentions get slowed down by operational friction and unclear visibility across partners.",
    whyBuilt:
      "Volunteering and speaking with community stakeholders showed that small operational improvements — paired with sustained human relationships — can unlock far more impact than isolated one-off apps.",
    researchAndThinking:
      "We started by listening to ground constraints: volunteer turnover, varying digital comfort levels, and limited administrative time. Every system decision was filtered through one question: will a new volunteer actually find this simpler to use?",
    architectureAndTech: {
      summary:
        "Lightweight web presence paired with practical operational workflows and research documentation designed for easy handover across student and youth contributors.",
      stack: [
        "Web Platform",
        "Operations Workflows",
        "Community Research",
        "Partner Coordination",
      ],
    },
    developmentJourney: [
      "Scoped ground challenges through direct conversations with community partners and volunteers.",
      "Established clear team structures spanning technology, partnerships, research, and operations.",
      "Launched the public web presence at sourcefoods.org to anchor outreach and partner credibility.",
    ],
    challengesEncountered: [
      "Balancing ambitious technology ideas against the reality of volunteer bandwidth.",
      "Designing processes that survive leadership transitions without losing institutional knowledge.",
    ],
    currentProgress:
      "Actively operating and evolving — continuing community partnerships, volunteer coordination, and operational refinements.",
    outcomesAndLessons: [
      "Technology only works in community settings when paired with trust, clear handovers, and ground listening.",
      "Simple, durable workflows consistently outperform overengineered platforms.",
    ],
  },
  {
    slug: "inboxos",
    catalogueId: "WS-02",
    title: "InboxOS",
    tagline:
      "Local-first AI-assisted inbox management built around privacy, user control, and automation safeguards.",
    category: "Artificial Intelligence",
    status: "IN PROGRESS",
    role: "Creator & Developer",
    domains: ["ai", "productivity", "cybersecurity", "governance"],
    links: [
      { label: "GitHub Repository", href: "https://github.com/aldric-fire/InboxOS" },
    ],
    overview:
      "InboxOS is a local-first AI-assisted inbox management system exploring how intelligent triage and workflow support can coexist with strict privacy and human-in-the-loop control.",
    originalProblem:
      "Email remains the backbone of academic, professional, and community coordination, yet inbox triage is noisy and time-consuming. Existing cloud AI tools often require sending sensitive correspondence to opaque third-party services with broad permissions.",
    whyBuilt:
      "I wanted an inbox assistant I would actually feel comfortable pointing at my own email — one that treats privacy, inspectability, and explicit approval boundaries as first-class architectural constraints.",
    researchAndThinking:
      "Applying a cybersecurity and AI-governance lens to personal productivity led to a clear separation between read-only assistance (triage, summarisation, priority signals) and state-changing actions (sending, archiving, deleting).",
    architectureAndTech: {
      summary:
        "Local-first workflow architecture designed to keep processing close to the user, enforce explicit action gates, and preserve clear auditability of automated suggestions.",
      stack: [
        "Local-First Architecture",
        "AI-Assisted Triage",
        "Automation Safeguards",
        "Human-in-the-Loop Controls",
      ],
    },
    developmentJourney: [
      "Mapped common inbox failure modes: missed follow-ups, buried action items, and alert fatigue.",
      "Prototyped local-first triage pipelines with explicit safeguard rules before any external action runs.",
      "Published the repository openly on GitHub for iterative development and documentation.",
    ],
    challengesEncountered: [
      "Balancing local model speed and quality against practical hardware constraints.",
      "Preventing automation from feeling intrusive while still meaningfully reducing triage effort.",
    ],
    currentProgress:
      "In active iterative development on GitHub — refining triage workflows, safeguard boundaries, and ergonomics.",
    outcomesAndLessons: [
      "Treat AI permissions the same way security engineers treat least privilege.",
      "Inspectable reasoning builds far more user trust than 'magic' black-box automation.",
    ],
  },
  {
    slug: "gesture-interface",
    catalogueId: "WS-03",
    title: "Gesture Interface",
    tagline:
      "Experimental concept exploring gesture-based computer interaction and customisable mouse pointer interfaces.",
    category: "Experimental Projects",
    status: "EXPERIMENTAL",
    role: "Independent Prototyper",
    domains: ["hci", "ai"],
    links: [],
    overview:
      "An open-ended human-computer interaction sandbox investigating how hand gestures and customisable cursor visualisations can make everyday desktop interaction more expressive and adaptable.",
    originalProblem:
      "Standard mouse-and-pointer interfaces haven't changed much in decades. They work reliably, but offer limited room for personalisation, ergonomic alternatives, or expressive micro-interactions.",
    whyBuilt:
      "Pure curiosity about human-computer interaction — wanting to test what feels natural versus fatiguing when you replace or augment conventional pointer input with gestures.",
    researchAndThinking:
      "Explored gesture recognition trade-offs: camera latency, false triggers during normal hand movement, visual feedback on the pointer itself, and how users can tailor mappings to their own habits.",
    architectureAndTech: {
      summary:
        "Lightweight experimental prototype combining vision-based gesture tracking with customisable pointer state feedback.",
      stack: [
        "Human-Computer Interaction",
        "Gesture Tracking",
        "Custom Pointer Mapping",
        "Rapid Prototyping",
      ],
    },
    developmentJourney: [
      "Built initial proof-of-concept gesture-to-cursor mappings to test responsiveness.",
      "Experimented with custom cursor cues so users immediately know which gesture state is active.",
    ],
    challengesEncountered: [
      "Preventing accidental triggers ('Midas touch' problem) without making gestures feel sluggish.",
      "Managing physical fatigue during extended gesture use compared to a traditional mouse.",
    ],
    currentProgress:
      "Intentionally kept as an experimental sandbox — tested in bursts whenever new HCI ideas come up, rather than packaged as a finished product.",
    outcomesAndLessons: [
      "Visual feedback on the cursor matters just as much as tracking accuracy.",
      "Not every experiment needs to become a product; small prototypes teach interaction principles fast.",
    ],
  },
  {
    slug: "personal-productivity-systems",
    catalogueId: "WS-04",
    title: "Personal Productivity & Knowledge Systems",
    tagline:
      "Ongoing exploration into centralised knowledge management, personal dashboards, and AI-assisted life workflows.",
    category: "Productivity",
    status: "CONCEPT",
    role: "Systems Designer & Builder",
    domains: ["productivity", "ai", "governance"],
    links: [],
    overview:
      "A living research track exploring how to unify notes, projects, learning trackers, and lightweight AI workflows into a calm personal operating environment — without drowning in maintenance overhead.",
    originalProblem:
      "When juggling academics, cybersecurity learning, community leadership, and side projects, context scatters quickly across apps, tabs, and disconnected notes.",
    whyBuilt:
      "Most productivity setups collapse under their own complexity after two weeks. I wanted to experiment with minimal, structured systems — including this very website — that stay effortless to maintain over years.",
    researchAndThinking:
      "Studying personal knowledge management (PKM), plain-text longevity (Markdown + typed schemas), and clear separation between public knowledge archives and private personal workflows.",
    architectureAndTech: {
      summary:
        "Structured local-first data models (TypeScript + Markdown) designed to scale gradually from a public digital archive toward modular personal tooling.",
      stack: [
        "Personal Knowledge Management",
        "Plain-Text / Markdown",
        "AI-Assisted Workflows",
        "Modular Dashboards",
      ],
    },
    developmentJourney: [
      "Iterated on personal note taxonomies separating active work ('Workshop'), curiosity ('Rabbit Hole'), and reflection ('Field Notes').",
      "Used this website itself as a live testbed for sustainable, low-friction personal publishing.",
    ],
    challengesEncountered: [
      "Resisting the urge to over-engineer tools instead of doing the actual creative and technical work.",
    ],
    currentProgress:
      "Ongoing conceptual & architectural exploration shaping future personal tools.",
    outcomesAndLessons: [
      "The best personal system is the one you still enjoy updating six months later.",
      "Separating public and private boundaries early prevents painful rewrites later.",
    ],
  },
];

export const workshopCategories: WorkshopCategory[] = [
  "Community Technology",
  "Artificial Intelligence",
  "Experimental Projects",
  "Productivity",
  "Cybersecurity",
  "Software Development",
];
