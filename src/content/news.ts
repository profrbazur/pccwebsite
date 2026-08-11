/**
 * DEMO / PLACEHOLDER CONTENT — no actual news articles or events were
 * supplied with the PCC source material. These exist to give the News and
 * Events pages a real layout to validate against, and are explicitly
 * labeled as demo content in the UI (see NewsCard/EventCard `isDemo` badge).
 * Replace with real content from a CMS/API/SharePoint before launch —
 * see docs/CONTENT_SOURCE_AUDIT.md.
 */
export interface NewsArticle {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  isDemo: true;
}

export interface CampusEvent {
  slug: string;
  title: string;
  date: string;
  location: string;
  description: string;
  isDemo: true;
}

export const demoNews: NewsArticle[] = [
  {
    slug: "welcome-new-academic-year",
    title: "Welcome to a New Academic Year at PCC",
    date: "2026-06-01",
    excerpt:
      "Polangui Community College opens its doors for another academic year of accessible, quality higher education.",
    isDemo: true,
  },
  {
    slug: "copc-compliance-milestone",
    title: "PCC Sustains 100% COPC Compliance Across Degree Programs",
    date: "2026-03-15",
    excerpt:
      "The college continues to meet CHED's Certificate of Program Compliance standards across all offered degree programs.",
    isDemo: true,
  },
  {
    slug: "community-extension-outreach",
    title: "PCC Faculty and Students Conduct Community Extension Outreach",
    date: "2026-02-10",
    excerpt:
      "In line with its developmental goals, PCC continues to strengthen partnerships with local government and community organizations.",
    isDemo: true,
  },
];

export const demoEvents: CampusEvent[] = [
  {
    slug: "freshman-orientation",
    title: "Freshman Orientation",
    date: "2026-08-01",
    location: "PCC Campus, Alnay, Polangui, Albay",
    description:
      "An orientation program welcoming incoming first-year students to college life at PCC.",
    isDemo: true,
  },
  {
    slug: "research-colloquium",
    title: "Institutional Research Colloquium",
    date: "2026-09-12",
    location: "PCC Campus, Alnay, Polangui, Albay",
    description:
      "Faculty and student researchers present ongoing local and regional research initiatives.",
    isDemo: true,
  },
  {
    slug: "community-extension-day",
    title: "Community Extension Day",
    date: "2026-10-05",
    location: "Polangui, Albay",
    description:
      "A college-wide extension activity in partnership with LGU and community stakeholders.",
    isDemo: true,
  },
];
