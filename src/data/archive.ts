export type ArchiveTrack =
  | "Academic"
  | "Professional Exposure"
  | "Leadership"
  | "Achievements";

export interface ArchiveEntry {
  id: string;
  catalogueNo: string;
  track: ArchiveTrack;
  title: string;
  organisation: string;
  period: string;
  highlight?: string;
  summary: string;
  details?: string[];
  featured?: boolean;
  /** Optional field ready for future certificate or verification links */
  certificateUrl?: string;
}

export const archiveEntries: ArchiveEntry[] = [
  // Academic
  {
    id: "tp-cdf",
    catalogueNo: "AR-01",
    track: "Academic",
    title: "Diploma in Cybersecurity & Digital Forensics",
    organisation: "Temasek Polytechnic",
    period: "Academic Programme",
    highlight: "Director's List AY2024/25",
    summary:
      "Core academic foundation spanning network security, digital forensics, cyber defence fundamentals, and applied software engineering.",
    details: [
      "Awarded placement on the Temasek Polytechnic Director's List (AY2024/25).",
      "Applied technical foundations across national and regional student competitions.",
    ],
    featured: true,
  },

  // Professional Exposure (strictly high-level, non-sensitive)
  {
    id: "cyber-ops-exposure",
    catalogueNo: "AR-02",
    track: "Professional Exposure",
    title: "Cybersecurity Operations & Monitoring Exposure",
    organisation: "Security Operations Environment",
    period: "Professional Exposure",
    highlight: "SOC Workflows & Cyber Defence",
    summary:
      "High-level exposure to security operations workflows, threat monitoring discipline, vulnerability management awareness, and structured triage practices.",
    details: [
      "Practised disciplined documentation, escalation hygiene, and operational governance.",
      "Deepened appreciation for how technical controls, processes, and human judgement combine in cyber defence.",
    ],
    featured: true,
  },
  {
    id: "tech-training-dev",
    catalogueNo: "AR-03",
    track: "Professional Exposure",
    title: "Technical Training & Continuous Professional Development",
    organisation: "Self-Directed & Structured Study",
    period: "Ongoing",
    highlight: "Security+ · Microsoft Security",
    summary:
      "Structured self-study and technical training across security architecture, cloud security posture, frameworks, and governance.",
  },

  // Leadership
  {
    id: "sourcefoods-ed",
    catalogueNo: "AR-04",
    track: "Leadership",
    title: "Co-founder & Executive Director",
    organisation: "SourceFoods",
    period: "Ongoing",
    highlight: "Community Innovation",
    summary:
      "Co-leading a youth-led initiative improving food redistribution and community operations through technology, partnerships, and ground research.",
    details: [
      "Guide operational planning, community partner relationships, and volunteer coordination.",
      "Bridge technical prototyping with practical community workflows.",
    ],
    featured: true,
  },
  {
    id: "isc2-sg-youth",
    catalogueNo: "AR-05",
    track: "Leadership",
    title: "Tech Exco",
    organisation: "ISC2 Singapore Youth Wing",
    period: "Ongoing",
    highlight: "Youth Cybersecurity Community",
    summary:
      "Supporting technical initiatives, peer learning, and youth outreach within Singapore's cybersecurity community.",
    featured: true,
  },
  {
    id: "cyber-ig",
    catalogueNo: "AR-06",
    track: "Leadership",
    title: "Cybersecurity Interest Group Involvement",
    organisation: "Student Interest Group",
    period: "Student Leadership",
    summary:
      "Peer leadership, technical study sessions, onboarding newer students, and collaborative competition preparation.",
  },
  {
    id: "student-volunteering",
    catalogueNo: "AR-07",
    track: "Leadership",
    title: "Student Leadership & Civic-Tech Volunteering",
    organisation: "Community & Volunteer Initiatives",
    period: "Ongoing",
    highlight: "Better.sg Volunteer Excellence 2026",
    summary:
      "Contributing technical and organisational support across community and civic-tech volunteering projects.",
  },

  // Achievements (all verified, no invented dates/rankings)
  {
    id: "cys-youthxhack-2024",
    catalogueNo: "AC-01",
    track: "Achievements",
    title: "CYS YouthXHack 2024",
    organisation: "Cyber Youth Singapore",
    period: "2024",
    highlight: "Champion",
    summary: "1st place / Champion placement at CYS YouthXHack 2024.",
    featured: true,
  },
  {
    id: "aisp-hackathon-2025",
    catalogueNo: "AC-02",
    track: "Achievements",
    title: "AiSP Hackathon 2025",
    organisation: "Association of Information Security Professionals",
    period: "2025",
    highlight: "1st Place",
    summary: "1st Place finish at AiSP Hackathon 2025.",
    featured: true,
  },
  {
    id: "huawei-ict-apac-2025",
    catalogueNo: "AC-03",
    track: "Achievements",
    title: "Huawei ICT APAC Regional Finals 2025",
    organisation: "Huawei ICT Competition",
    period: "2025",
    highlight: "3rd Place",
    summary: "3rd Place at the Huawei ICT APAC Regional Finals 2025.",
    featured: true,
  },
  {
    id: "huawei-ict-sg-2024",
    catalogueNo: "AC-04",
    track: "Achievements",
    title: "Huawei ICT Competition Singapore — Network Track",
    organisation: "Huawei ICT Competition",
    period: "2024",
    highlight: "3rd Place",
    summary: "3rd Place in the Singapore Network Track.",
  },
  {
    id: "sg-indo-startathon",
    catalogueNo: "AC-05",
    track: "Achievements",
    title: "SG-Indo Startathon",
    organisation: "Cross-Border Startathon",
    period: "Verified Milestone",
    highlight: "2nd Place",
    summary: "2nd Place placement at SG-Indo Startathon.",
  },
  {
    id: "singapore-youth-future",
    catalogueNo: "AC-06",
    track: "Achievements",
    title: "Singapore Youth Future Competition",
    organisation: "Youth Innovation Competition",
    period: "Verified Milestone",
    highlight: "3rd Prize",
    summary: "3rd Prize at the Singapore Youth Future Competition.",
  },
  {
    id: "cursor-hackathon",
    catalogueNo: "AC-07",
    track: "Achievements",
    title: "Cursor Hackathon",
    organisation: "AI Engineering Hackathon",
    period: "Verified Milestone",
    highlight: "Top 15",
    summary: "Top 15 finalist at the Cursor Hackathon.",
  },
  {
    id: "bettersg-volunteer-2026",
    catalogueNo: "AC-08",
    track: "Achievements",
    title: "Better.sg Volunteer Excellence 2026",
    organisation: "Better.sg",
    period: "2026",
    highlight: "Volunteer Excellence",
    summary: "Recognised for community and civic-tech volunteering contributions.",
    featured: true,
  },
];

export const archiveTracks: ArchiveTrack[] = [
  "Academic",
  "Professional Exposure",
  "Leadership",
  "Achievements",
];
