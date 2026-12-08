/** Site-wide facts. Leave unknown contact details blank. Do not invent them. */
export const site = {
  name: "Datalystic Core",
  shortName: "DC",
  url: "https://datalysticcore.org",
  domain: "datalysticcore.org",
  tagline: "Where Data Meets Disciplines",
  identityLine: "Data Science is our common ground, not our boundary.",
  description:
    "Datalystic Core is an independent, interdisciplinary community centred on Data Science.",
  locale: "en",
  /**
   * Optional POST endpoint (for example a Formspree URL).
   * Empty means the form validates and shows a success state in the browser only.
   * Set both to the same URL, or split contact and join.
   */
  contactEndpoint: "",
  joinEndpoint: "",
} as const;

export const openItems = [
  "Consent for recorded names (first-meeting attendees, Paper 1 teams, Paper 2 coordinators) is still to be confirmed.",
  "Paper 2 is shown as ongoing, 1–20 December 2026.",
  "Official email, Instagram handle and Facebook page are TBA.",
  "Recruitment open date and any fee are TBA. Regular recruitment is planned around January 2027.",
  "Founding date and founding member list are TBA.",
  "Members directory stays locked until a consented list exists.",
  "Privacy and Code of Conduct wording is a draft.",
  "Executive Council roster, term and election rules are TBA. The Council has equal authority and no president.",
] as const;
