export type Team = {
  slug: string;
  name: string;
  plannedSize: string;
  summary: string;
};

/** Planning ranges from the master context. Rosters are not listed. */
export const teams: Team[] = [
  {
    slug: "coordination-information",
    name: "Coordination & Information",
    plannedSize: "2–3",
    summary: "Supports the other teams with coordination and shared information. It does not outrank them.",
  },
  {
    slug: "website-management",
    name: "Website Management",
    plannedSize: "2",
    summary: "Looks after the public website and keeps its content accurate.",
  },
  {
    slug: "content",
    name: "Content",
    plannedSize: "2",
    summary: "Prepares written material for programmes, updates and the community.",
  },
  {
    slug: "social-media",
    name: "Social Media",
    plannedSize: "2",
    summary: "Plans public posts once official channels are confirmed.",
  },
  {
    slug: "community-growth",
    name: "Community Growth",
    plannedSize: "3–5",
    summary: "Welcomes new members and helps the community grow carefully.",
  },
  {
    slug: "research",
    name: "Research",
    plannedSize: "4 proposed",
    summary: "Runs research sessions, the Literature Review programme, guidelines and deadlines.",
  },
  {
    slug: "design",
    name: "Design",
    plannedSize: "3",
    summary: "Keeps the visual identity and prepares graphics the community needs.",
  },
  {
    slug: "documentation",
    name: "Documentation",
    plannedSize: "2–3",
    summary: "Records decisions, drafts and the materials the community agrees to keep.",
  },
];

export function teamBySlug(slug: string): Team | undefined {
  return teams.find((team) => team.slug === slug);
}
