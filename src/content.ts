export const ROLES = [
  { value: "it-ops", label: "IT operations" },
  { value: "cmdb", label: "CMDB owner" },
  { value: "secops", label: "Security / vulnerability" },
  { value: "cloud", label: "Cloud / infrastructure" },
  { value: "change", label: "Change management" },
  { value: "executive", label: "Executive" },
  { value: "other", label: "Other" },
] as const;

export const ASSET_RANGES = [
  { value: "under-2000", label: "Under 2,000" },
  { value: "2000-6000", label: "2,000 to 6,000" },
  { value: "over-6000", label: "More than 6,000" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

export const DEMO_FOCUS = [
  { value: "vivid", label: "A first ViVID map" },
  { value: "cmdb", label: "CMDB data quality" },
  { value: "discovery", label: "Discovery coverage" },
  { value: "itsm", label: "ITSM integration" },
  { value: "pricing", label: "Pricing and rollout" },
  { value: "all", label: "A bit of everything" },
] as const;

export const DEMO_TIMING = [
  { value: "week", label: "This week" },
  { value: "month", label: "This month" },
  { value: "exploring", label: "Just exploring" },
] as const;

export const ASSET_MIN = 500;
export const ASSET_MAX = 8000;
export const ASSET_STEP = 100;
export const ASSET_PRESETS = [1000, 2000, 4000, 8000] as const;

export type Estimate = {
  plan: "Business Pro" | "Enterprise";
  mode: "included" | "expansion" | "custom";
  price: string;
  annual: string;
  detail: string;
};

export function estimateAssets(assets: number): Estimate {
  if (assets <= 2000) {
    return {
      plan: "Business Pro",
      mode: "included",
      price: "$395/mo",
      annual: "$4,740 billed annually",
      detail:
        "This estate fits in the 2,000 assets included with Business Pro. Discovery, CMDB, ViVID™ service mapping, and ITAM are in that price.",
    };
  }
  if (assets <= 6000) {
    return {
      plan: "Business Pro",
      mode: "expansion",
      price: "Expansion quote",
      annual: "Base plan $395/mo · $4,740/yr for 2,000 assets",
      detail:
        "Business Pro expands up to 6,000 assets. Added capacity is prorated. Modules stay included — there is no per-module fee.",
    };
  }
  return {
    plan: "Enterprise",
    mode: "custom",
    price: "Custom",
    annual: "Scoped to the estate",
    detail:
      "Past 6,000 assets, Enterprise is the fit. It is the same platform — discovery, CMDB, ViVID™ service mapping, and ITAM included — with unlimited discovery apps and private hosting available.",
  };
}

export function assetRangeFromCount(assets: number): string {
  if (!Number.isFinite(assets) || assets <= 0) return "";
  if (assets <= 2000) return "under-2000";
  if (assets <= 6000) return "2000-6000";
  return "over-6000";
}

export const BUSINESS_PRO_POINTS = [
  "2,000 assets included, expandable to 6,000",
  "Discovery, CMDB, ViVID™ service mapping, and ITAM",
  "No per-module fees, and no mid-contract cost spikes",
  "3 discovery app installations",
  "All integrations and the REST API",
  "Standard support and 3 hours of onboarding",
] as const;

export const ENTERPRISE_POINTS = [
  "Everything in Business Pro",
  "Scale past 6,000 assets",
  "Unlimited discovery app installations",
  "Dedicated implementation manager",
  "Priority support, same business day",
  "Private hosting or on-prem available",
  "Multi-tenant portal",
  "Pricing based on server operating systems and physical devices",
] as const;

export type ComparisonRow = {
  feature: string;
  pro: string;
  enterprise: string;
};

export const COMPARISON: { group: string; rows: ComparisonRow[] }[] = [
  {
    group: "Discovery",
    rows: [
      { feature: "Agentless, agent-based, and API discovery", pro: "Included", enterprise: "Included" },
      { feature: "Discovery app installations", pro: "3", enterprise: "Unlimited" },
      { feature: "Work-from-Anywhere hosted discovery app", pro: "Add-on", enterprise: "1 included" },
      { feature: "Warranty collection", pro: "Included", enterprise: "Included" },
      { feature: "Discovery connectors", pro: "Included", enterprise: "Included" },
    ],
  },
  {
    group: "CMDB",
    rows: [
      { feature: "Native CMDB with normalization and business rules", pro: "Included", enterprise: "Included" },
      { feature: "1,000+ asset types", pro: "Included", enterprise: "Included" },
      { feature: "Assets included", pro: "2,000, up to 6,000", enterprise: "Custom scale" },
      { feature: "Overviews, pages, and saved filters", pro: "Included", enterprise: "Included" },
      { feature: "Customize properties, types, relationships, statuses", pro: "Included", enterprise: "Included" },
      { feature: "Attachments", pro: "Unlimited", enterprise: "Unlimited" },
      { feature: "Federation across installations", pro: "Unlimited", enterprise: "Unlimited" },
      { feature: "CI health scoring and lifecycle states", pro: "Included", enterprise: "Included" },
    ],
  },
  {
    group: "ViVID maps",
    rows: [
      { feature: "Business service map", pro: "Included", enterprise: "Included" },
      { feature: "Application dependency map", pro: "Included", enterprise: "Included" },
      { feature: "Communication view", pro: "Included", enterprise: "Included" },
      { feature: "Cloud relationships", pro: "Included", enterprise: "Included" },
      { feature: "Network device dependencies", pro: "Included", enterprise: "Included" },
      { feature: "Service topology", pro: "Included", enterprise: "Included" },
    ],
  },
  {
    group: "ViVID insights",
    rows: [
      { feature: "Blast radius", pro: "Included", enterprise: "Included" },
      { feature: "CI incidents and changes", pro: "With a supported ITSM", enterprise: "With a supported ITSM" },
      { feature: "Vulnerabilities (NIST NVD)", pro: "Included", enterprise: "Included" },
      { feature: "Host down and impacted CIs", pro: "Included", enterprise: "Included" },
    ],
  },
  {
    group: "ITAM",
    rows: [
      { feature: "Hardware and software inventory", pro: "Included", enterprise: "Included" },
      { feature: "Certificate management", pro: "Included", enterprise: "Included" },
      { feature: "Software metering and license management", pro: "Included", enterprise: "Included" },
      { feature: "Contracts, vendors, and IT finance", pro: "Included", enterprise: "Included" },
      { feature: "Inventory and stockroom", pro: "Included", enterprise: "Included" },
    ],
  },
  {
    group: "Reporting",
    rows: [
      { feature: "Dashboards", pro: "Included", enterprise: "Included" },
      { feature: "Report builder and report library", pro: "Included", enterprise: "Included" },
      { feature: "Share and export", pro: "Included", enterprise: "Included" },
    ],
  },
  {
    group: "Workflows and automation",
    rows: [
      { feature: "Runbooks (event-triggered, CMDB-aware, no-code)", pro: "Included", enterprise: "Included" },
      { feature: "Business rules", pro: "Included", enterprise: "Included" },
    ],
  },
  {
    group: "Integrations and API",
    rows: [
      { feature: "Bi-directional third-party ITSM", pro: "Included", enterprise: "Included" },
      { feature: "Full REST API", pro: "Included", enterprise: "Included" },
      { feature: "Bulk export", pro: "Included", enterprise: "Included" },
    ],
  },
  {
    group: "Admin and security",
    rows: [
      { feature: "SSO, MFA, advanced permissions, site branding", pro: "Included", enterprise: "Included" },
      { feature: "Multi-tenant portal", pro: "—", enterprise: "Included" },
      { feature: "Private hosting or on-prem", pro: "—", enterprise: "Available" },
      { feature: "Dedicated hosted environment", pro: "—", enterprise: "Available" },
    ],
  },
  {
    group: "Support",
    rows: [
      { feature: "Availability commitment", pro: "99.999%", enterprise: "99.999%" },
      { feature: "Support", pro: "Standard", enterprise: "Premium" },
      { feature: "In-app support and feature requests", pro: "Included", enterprise: "Included" },
      { feature: "Implementation", pro: "3 hours onboarding", enterprise: "Dedicated manager" },
      { feature: "Assistance for global deployments", pro: "—", enterprise: "Included" },
    ],
  },
];

export const FAQS: { id: string; question: string; answer: string }[] = [
  {
    id: "asset",
    question: "What counts as an asset?",
    answer:
      "One standalone configuration item in the CMDB. A physical server, virtual machine, cloud instance, network device, laptop, or major software title counts once, whether discovery, an import, or a person created it. Disks, NICs, operating systems, and ordinary installed software do not count unless you promote them to their own CI.",
  },
  {
    id: "vivid",
    question: "Is ViVID service mapping included?",
    answer:
      "Yes. ViVID ships with Business Pro and Enterprise. It is not an add-on. Incident and change overlays on the map need a supported ITSM integration. Vulnerability context is part of the platform.",
  },
  {
    id: "modules",
    question: "Are there per-module fees?",
    answer:
      "No. Discovery, the CMDB, ViVID service mapping, and ITAM are in both plans. Virima’s pricing is no per-module fees, and no cost spikes mid-contract.",
  },
  {
    id: "overage",
    question: "What if we pass the included asset count?",
    answer:
      "Service keeps running and discovery keeps writing. Up to 6,000 assets, Business Pro can expand and the added capacity is prorated. Past 6,000, Enterprise is the fit. You can also retire stale CIs or narrow what discovery is allowed to promote.",
  },
  {
    id: "which",
    question: "Which plan should we start with?",
    answer:
      "Business Pro fits small and midsize estates: 2,000 assets included, room to grow to 6,000, three discovery app installations, and standard support. Choose Enterprise when you need more than 6,000 assets, unlimited discovery apps, a dedicated implementation manager, or private hosting — including some teams under 6,000 assets who need that deployment model.",
  },
  {
    id: "billing",
    question: "How does billing work?",
    answer:
      "Both plans are annual subscriptions, billed once a year. The public Business Pro price is $395 a month, $4,740 for the year. Enterprise is quoted to the estate. There is no mid-contract fee for turning a module on, because the modules are already in the plan.",
  },
  {
    id: "itsm",
    question: "Does Virima replace our ITSM?",
    answer:
      "Virima feeds and enriches your ITSM. Incidents, changes, and requests stay in ServiceNow, Jira Service Management, Ivanti, Halo ITSM, and the other platforms you already run. A native ITSM module is also available.",
  },
];

export const STORIES = [
  {
    quote:
      "Virima’s integration with ServiceNow has allowed us to enhance and fully integrate our CMDB into all of our ITIL processes. The seamless integration gives us the ability to leverage the best of both Virima and ServiceNow.",
    name: "Keith Lee",
    role: "VP Disaster Recovery and IT Risk, The Bancorp",
    outcome: "The CMDB sits inside the ITIL workflow, next to ServiceNow, instead of off to the side.",
  },
  {
    quote:
      "We use VIRIMA as our CMDB software to gather information from all our network devices such as servers, desktops, and laptops. The Discovery part of the software is very intuitive and works perfectly. We use it to manage and track assets.",
    name: "Christopher Rodriguez",
    role: "IT Asset Manager, Healthcare and Biotech",
    outcome: "Discovery is the day-to-day inventory for servers, desktops, and laptops — and the CMDB those records live in.",
  },
  {
    quote:
      "Auditors demand clear evidence of data flow and system communications. With ViVID, we have complete visibility into every connection, helping us strengthen business continuity, prioritize critical services, and deliver the transparency auditors value.",
    name: "Robert Hanson",
    role: "IT Manager and Director, a US-based bank",
    outcome: "Service connections are visible enough to satisfy an auditor and to rank what is actually critical.",
  },
] as const;

export const EMA_QUOTE =
  "With its ViVID interface, Virima uniquely combines machine-driven accuracy with human context — addressing critical visibility gaps no ITSM tool alone can solve.";

export const MATURITY_PILLARS = [
  "Discovery",
  "Data quality",
  "Service mapping",
  "Governance",
  "ITSM integration",
  "AI-readiness",
] as const;

export const MATURITY_QUESTIONS = [
  {
    id: "q1",
    pillar: "Discovery",
    prompt: "How fresh is discovery on the estate you actually run?",
  },
  {
    id: "q2",
    pillar: "Data quality",
    prompt: "Can you trace a CI attribute back to the source that asserted it?",
  },
  {
    id: "q3",
    pillar: "Service mapping",
    prompt: "Are business services tied to the infrastructure that delivers them?",
  },
  {
    id: "q4",
    pillar: "Governance",
    prompt: "Before a change is approved, can you see the blast radius?",
  },
  {
    id: "q5",
    pillar: "ITSM integration",
    prompt: "Does your ITSM receive reconciled CI data, rather than a periodic dump?",
  },
  {
    id: "q6",
    pillar: "AI-readiness",
    prompt: "Could an agent answer what exists, how it connects, and who owns it from the same record?",
  },
] as const;

export const MATURITY_LEVELS = [
  { value: "gap", label: "Gap", points: 0 },
  { value: "partial", label: "Partial", points: 1 },
  { value: "solid", label: "Solid", points: 2 },
] as const;

export function maturityScore(answers: Record<string, string>): number {
  return MATURITY_QUESTIONS.reduce((sum, question) => {
    const level = MATURITY_LEVELS.find((item) => item.value === answers[question.id]);
    return sum + (level?.points ?? 0);
  }, 0);
}

export function maturityBand(score: number): { title: string; body: string } {
  if (score <= 4) {
    return {
      title: "The map will probably surprise you",
      body: "Discovery, ownership, or impact is still a gap. A 60-minute first map is the fastest way to see where the record and the runtime disagree.",
    };
  }
  if (score <= 8) {
    return {
      title: "You have pieces, not one picture",
      body: "Some of this is already true. The usual miss is joining services, changes, and vulnerabilities on a single map. That is what ViVID is for.",
    };
  }
  return {
    title: "The practices are in place",
    body: "You would bet a change window on the record. A first map still earns its hour: it checks whether runtime agrees with the score.",
  };
}
