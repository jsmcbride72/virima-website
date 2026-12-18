export type BuildStatus = "live" | "up-next" | "scheduled";

export type BuildPage = {
  label: string;
  href: string;
};

export type BuildWave = {
  id: string;
  title: string;
  window: string;
  status: BuildStatus;
  statusLabel: string;
  pages?: BuildPage[];
  highlights: string[];
};

export type ProgressEntry = {
  date: string;
  title: string;
  notes: string[];
};

export const ROLLOUT = {
  name: "8-Week Section-by-Section Release Plan",
  range: "Dec 17, 2026 – Mar 16, 2027",
  summary: "Wave 1 Live · 8-Week Section-by-Section Release Plan · Dec 17, 2026 – Mar 16, 2027",
  target: "March 16, 2027",
} as const;

/** Append a wave here when a section ships. Status drives the timeline filters. */
export const BUILD_WAVES: BuildWave[] = [
  {
    id: "wave-1",
    title: "Wave 1 — Core Launch",
    window: "Dec 17, 2026 – Jan 8, 2027",
    status: "live",
    statusLabel: "Live in Prototype",
    pages: [
      { label: "Home", href: "/" },
      { label: "Pricing", href: "/pricing-plans" },
      { label: "Feature Integrations", href: "/integrations/all-integrations" },
    ],
    highlights: [
      "Finalized 8-item desktop nav, including the Partners dropdown.",
      "Trusted Runtime Truth (TRT) homepage hierarchy.",
      "Interactive ViVID™ Service Map hero.",
      "Collapsible Business Pro Edition holiday top banner ($395/mo) with the 3D emerald satin bow.",
      "Full Light/Dark Mode foundation.",
    ],
  },
  {
    id: "week-jan-11",
    title: "Week of Jan 11 — Platform & Capabilities",
    window: "Week of Jan 11, 2027",
    status: "up-next",
    statusLabel: "Up Next",
    highlights: [
      "Platform overview.",
      "IT Discovery.",
      "CMDB.",
      "ViVID™ Service Mapping.",
      "ITAM.",
      "Vulnerability & Security.",
      "Trusted Runtime Truth (TRT) deep-dive.",
    ],
  },
  {
    id: "week-jan-18",
    title: "Week of Jan 18 — Compare & Competitive",
    window: "Week of Jan 18, 2027",
    status: "scheduled",
    statusLabel: "Scheduled",
    highlights: [
      "High-intent competitive comparison pages: Virima vs. ServiceNow, BMC, Device42, Flexera, and Lansweeper.",
    ],
  },
  {
    id: "week-jan-25",
    title: "Week of Jan 25 — Solutions & Personas",
    window: "Week of Jan 25, 2027",
    status: "scheduled",
    statusLabel: "Scheduled",
    highlights: ["Role-based and use-case solution pages for CIO / VP IT, IT Ops, Security / SecOps, and FinOps."],
  },
  {
    id: "week-feb-1",
    title: "Week of Feb 1 — Dedicated Integrations",
    window: "Week of Feb 1, 2027",
    status: "scheduled",
    statusLabel: "Scheduled",
    highlights: [
      "Deep-dive individual integration landing pages, including ServiceNow, Jira, Ivanti, HaloITSM, AWS, and Azure.",
    ],
  },
  {
    id: "weeks-feb-8",
    title: "Weeks of Feb 8 – Feb 22 — Resources, Learning Center & High-Traffic Blog / SEO",
    window: "Weeks of Feb 8 – Feb 22, 2027",
    status: "scheduled",
    statusLabel: "Scheduled",
    highlights: ["Resource library, case studies, Learning Center, and the high-traffic SEO blog migration."],
  },
  {
    id: "week-mar-2",
    title: "Week of Mar 2 — Company & Partners",
    window: "Week of Mar 2, 2027",
    status: "scheduled",
    statusLabel: "Scheduled",
    highlights: ["About Virima, Leadership, Careers, Our Partners, and the Partner Portal entry."],
  },
  {
    id: "weeks-mar-9",
    title: "Weeks of Mar 9 – Mar 16 — Full-Site SEO/Redirect QA & Dev Handoff",
    window: "Weeks of Mar 9 – Mar 16, 2027",
    status: "scheduled",
    statusLabel: "Scheduled",
    highlights: [
      "301 redirect verification.",
      "Metadata and schema audit.",
      "WCAG AA accessibility sign-off.",
      "Final shadcn/ui engineering handoff. Target: March 16, 2027.",
    ],
  },
];

/** Newest entry first. Add a row when a week ships — no component changes required. */
export const PROGRESS_LOG: ProgressEntry[] = [
  {
    date: "Dec 18, 2026",
    title: "Wave 1 Prototype, Collapsible Business Pro Banner, Light/Dark Mode & shadcn/ui Design Hub",
    notes: [
      "Home, Pricing, and Feature Integrations are available in the Wave 1 prototype.",
      "The Business Pro banner collapses to a 40px bar and stores its state in localStorage under virima-pro-banner.",
      "Light and dark mode share the virima-theme key, the html.dark class, and the inline script in index.html.",
      "This Design & Build Hub is published at /style-guide for the front-end handoff.",
    ],
  },
];

export const STATUS_FILTERS = [
  { id: "all", label: "All" },
  { id: "live", label: "Live" },
  { id: "up-next", label: "Up Next" },
  { id: "scheduled", label: "Scheduled" },
] as const;

export type StatusFilter = (typeof STATUS_FILTERS)[number]["id"];
