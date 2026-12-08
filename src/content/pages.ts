export type PageMeta = {
  route: string;
  title: string;
  description: string;
  nav?: "about" | "teams" | "programmes" | "recognition" | "updates" | "contact";
};

export const pages: PageMeta[] = [
  {
    route: "/",
    title: "Where Data Meets Disciplines · Datalystic Core",
    description:
      "Datalystic Core is an independent, interdisciplinary community centred on Data Science. Data Science is our common ground, not our boundary.",
  },
  {
    route: "/about",
    title: "About · Datalystic Core",
    description:
      "Who Datalystic Core is: an independent, interdisciplinary community centred on Data Science, and who it is not.",
    nav: "about",
  },
  {
    route: "/history",
    title: "History · Datalystic Core",
    description: "The recorded story of Datalystic Core. Unknown dates stay marked as TBA.",
    nav: "about",
  },
  {
    route: "/governance",
    title: "Governance · Datalystic Core",
    description:
      "Equal authority and shared responsibility. The Executive Council has no single leader. The roster is TBA.",
    nav: "about",
  },
  {
    route: "/teams",
    title: "Working Teams · Datalystic Core",
    description: "Eight Working Teams with equal standing. Final rosters are TBA.",
    nav: "teams",
  },
  {
    route: "/teams/coordination-information",
    title: "Coordination & Information · Datalystic Core",
    description: "Coordination & Information supports the other teams. Planned size 2–3. Roster TBA.",
    nav: "teams",
  },
  {
    route: "/teams/website-management",
    title: "Website Management · Datalystic Core",
    description: "Website Management looks after this site. Planned size 2. Roster TBA.",
    nav: "teams",
  },
  {
    route: "/teams/content",
    title: "Content · Datalystic Core",
    description: "The Content team prepares community writing. Planned size 2. Roster TBA.",
    nav: "teams",
  },
  {
    route: "/teams/social-media",
    title: "Social Media · Datalystic Core",
    description: "The Social Media team. Planned size 2. Official handles are TBA.",
    nav: "teams",
  },
  {
    route: "/teams/community-growth",
    title: "Community Growth · Datalystic Core",
    description: "Community Growth welcomes new members. Planned size 3–5. Roster TBA.",
    nav: "teams",
  },
  {
    route: "/teams/research",
    title: "Research · Datalystic Core",
    description: "The Research team runs sessions and Literature Review. Planned size 4 (proposed). Roster TBA.",
    nav: "teams",
  },
  {
    route: "/teams/design",
    title: "Design · Datalystic Core",
    description: "The Design team keeps the visual identity. Planned size 3. Roster TBA.",
    nav: "teams",
  },
  {
    route: "/teams/documentation",
    title: "Documentation · Datalystic Core",
    description: "The Documentation team records what the community agrees to keep. Planned size 2–3. Roster TBA.",
    nav: "teams",
  },
  {
    route: "/programmes",
    title: "Programmes · Datalystic Core",
    description: "Areas of activity, with an honest status. Not every area is running yet.",
    nav: "programmes",
  },
  {
    route: "/programmes/literature-review",
    title: "Literature Review · Datalystic Core",
    description:
      "Literature Review programme. Paper 1 is completed. Paper 2 runs 1–20 December 2026.",
    nav: "programmes",
  },
  {
    route: "/programmes/literature-review/paper-2",
    title: "Paper 2 · Datalystic Core",
    description: "Literature Review Paper 2: six stages from 1–20 December 2026. Deadlines are 11:59 PM BST.",
    nav: "programmes",
  },
  {
    route: "/programmes/research-sessions",
    title: "Research Sessions · Datalystic Core",
    description: "Research Sessions 01 and 02, and materials when they are available.",
    nav: "programmes",
  },
  {
    route: "/points",
    title: "Point System · Datalystic Core",
    description:
      "How Datalystic Core points work. Points are evidence of contribution, not guaranteed rewards. No public balances.",
    nav: "recognition",
  },
  {
    route: "/recognition",
    title: "Recognition · Datalystic Core",
    description: "Recorded achievements only. Paper 1 teams are shown without ranks or scores.",
    nav: "recognition",
  },
  {
    route: "/updates",
    title: "Updates · Datalystic Core",
    description: "Notices and deadlines from Datalystic Core.",
    nav: "updates",
  },
  {
    route: "/resources",
    title: "Resources · Datalystic Core",
    description: "Learning materials and official documents. Files are added when they exist.",
    nav: "updates",
  },
  {
    route: "/join",
    title: "Join · Datalystic Core",
    description:
      "General membership, or a separate programme application. Recruitment status and any fee are TBA.",
  },
  {
    route: "/contact",
    title: "Contact · Datalystic Core",
    description: "Contact Datalystic Core. Official email and social accounts are still TBA.",
    nav: "contact",
  },
  {
    route: "/members",
    title: "Members · Datalystic Core",
    description: "The members directory opens only after a verified, consented list exists.",
  },
  {
    route: "/privacy",
    title: "Privacy & Consent · Datalystic Core",
    description: "Draft: what Datalystic Core treats as public, what stays private, and how to ask for removal.",
  },
  {
    route: "/portal/login",
    title: "Log in · Datalystic Core",
    description: "Member Portal prototype. There is no real login yet.",
  },
  {
    route: "/portal",
    title: "Member Portal · Datalystic Core",
    description: "Prototype dashboard with sample data. Not a real member account.",
  },
  {
    route: "/portal/tasks",
    title: "My tasks · Datalystic Core",
    description: "Prototype task list with sample data.",
  },
  {
    route: "/portal/points",
    title: "My points · Datalystic Core",
    description: "Prototype points view with sample data. Not a real balance.",
  },
  {
    route: "/portal/team",
    title: "My team · Datalystic Core",
    description: "Prototype team workspace with sample data.",
  },
];

export function getPage(route: string): PageMeta {
  const page = pages.find((item) => item.route === route);
  if (!page) throw new Error(`Missing page meta for ${route}`);
  return page;
}
