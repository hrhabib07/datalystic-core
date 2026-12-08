export type ProgrammeStatus = "ongoing" | "planned" | "completed" | "proposed";

export type Programme = {
  slug: string;
  name: string;
  status: ProgrammeStatus;
  dates: string;
  owner: string;
  href: string;
  summary: string;
};

export const programmes: Programme[] = [
  {
    slug: "literature-review",
    name: "Literature Review",
    status: "ongoing",
    dates: "Paper 2: 1–20 December 2026",
    owner: "Research Team",
    href: "/programmes/literature-review",
    summary:
      "A structured reading cycle. Paper 1 is completed. Paper 2 runs 1–20 December 2026, with deadlines at 11:59 PM BST.",
  },
  {
    slug: "paper-2",
    name: "Literature Review · Paper 2",
    status: "ongoing",
    dates: "1–20 December 2026",
    owner: "Research Team",
    href: "/programmes/literature-review/paper-2",
    summary: "Six task stages. Progress stays TBA until real records exist.",
  },
  {
    slug: "research-sessions",
    name: "Research Sessions",
    status: "completed",
    dates: "Sessions 01 and 02 reported by October 2026",
    owner: "Research Team",
    href: "/programmes/research-sessions",
    summary: "Sessions 01 and 02 were reported as delivered, with learning materials and video homework. Later dates are TBA.",
  },
];

export const pointRules = [
  { deliverable: "Written document, each applicable task", points: 5 },
  { deliverable: "Final Excel file", points: 5 },
  { deliverable: "Research presentation", points: 10 },
] as const;
