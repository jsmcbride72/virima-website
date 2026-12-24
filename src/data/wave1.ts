import type { IconName } from "../components/icons";
import { DEMO_URL, DISCOVER_AUTHORITY_URL, DISCOVERY_URL, CMDB_URL, EMA_REPORT_URL, GOVERN_ACTION_URL, ITAM_URL, ITOM_URL, MATURITY_URL, TRIAL_URL, UNDERSTAND_CONTEXT_URL, VIVID_URL } from "./live";

export const ANNOUNCEMENTS = [
  {
    id: "maturity",
    text: "Can AI agents trust your CMDB data? Assess your CMDB maturity across 6 areas.",
    link: "Take the assessment",
    href: MATURITY_URL,
  },
  {
    id: "ema",
    text: "EMA reveals why real-time discovery and CMDB maturity are key to ServiceOps success.",
    link: "Download the EMA Report!",
    href: EMA_REPORT_URL,
  },
  {
    id: "trial",
    text: "First dependency map in under 60 minutes — powered by discovery that keeps your CMDB accurate.",
    link: "Request Free Trial.",
    href: TRIAL_URL,
  },
  {
    id: "demo",
    text: "The agentic IT era runs on runtime truth. Not ticket history, not manual CMDB maintenance.",
    link: "See Virima in action →",
    href: DEMO_URL,
  },
] as const;

export const STACK_LOGOS = [
  { name: "ServiceNow", src: "/assets/logos/stack/servicenow.png", height: 28 },
  { name: "Atlassian", src: "/assets/logos/stack/atlassian.png", height: 28 },
  { name: "AWS", src: "/assets/logos/stack/aws.png", height: 36 },
  { name: "Okta", src: "/assets/logos/stack/okta.png", height: 28 },
  { name: "Microsoft Azure", src: "/assets/logos/stack/azure.png", height: 32 },
  { name: "TeamDynamix", src: "/assets/logos/stack/teamdynamix.png", height: 22 },
  { name: "Hornbill", src: "/assets/logos/stack/hornbill.svg", height: 26 },
  { name: "Ivanti", src: "/assets/logos/stack/ivanti.png", height: 28 },
  { name: "Xurrent", src: "/assets/logos/stack/xurrent.svg", height: 32 },
] as const;

export const PILLARS: {
  number: string;
  title: string;
  body: string;
  href: string;
  icon: IconName;
}[] = [
  {
    number: "01",
    title: "Discover with Authority",
    icon: "discovery",
    body: "Track where every attribute originated, catch stale records before they compound, and let Virima resolve source conflicts automatically — so the data your AI agents rely on is trustworthy, not just available.",
    href: DISCOVER_AUTHORITY_URL,
  },
  {
    number: "02",
    title: "Understand in Context",
    icon: "vivid",
    body: "Virima connects assets to services, dependencies, ownership, change history, vulnerabilities, and blast radius. This moves the conversation from visibility to live, discovery-sourced intelligence — the kind that drives real decisions.",
    href: UNDERSTAND_CONTEXT_URL,
  },
  {
    number: "03",
    title: "Govern Every Action",
    icon: "shield-check",
    body: "Virima makes trust visible. Explainability, change approval workflows, role-based access controls, secure discovery, and auditability — so every human and AI action is backed by verifiable, explainable discovery data.",
    href: GOVERN_ACTION_URL,
  },
] as const;

export const CAPABILITIES: {
  title: string;
  flagship: boolean;
  body: string;
  cta: string;
  href?: string;
  to?: string;
  icon: IconName;
}[] = [
  {
    title: "Dynamic service mapping",
    flagship: true,
    icon: "vivid",
    body: "Dependency maps that stay current as infrastructure changes. Impact path tracing, blast-radius visibility, and change risk context — so you know what could break before it does.",
    cta: "Explore ViVID™",
    href: VIVID_URL,
  },
  {
    title: "IT Discovery",
    flagship: false,
    icon: "radar",
    body: "Agent and agentless multi-protocol discovery across on-prem, cloud, and hybrid estates. Attribute-level authority with full source traceability and conflict resolution.",
    cta: "Explore IT Discovery",
    href: DISCOVERY_URL,
  },
  {
    title: "Automated CMDB",
    flagship: false,
    icon: "database",
    body: "Live, reconciled configuration records populated from authoritative multi-source discovery. CMDB health scoring and CI lifecycle tracking from deploy through decommission.",
    cta: "Explore CMDB",
    href: CMDB_URL,
  },
  {
    title: "ITAM",
    flagship: false,
    icon: "boxes",
    body: "Hardware and software lifecycle tracking with license compliance, end-of-service alerts, and asset financial visibility. The authoritative asset record AI agents need to govern licenses safely.",
    cta: "Explore ITAM",
    href: ITAM_URL,
  },
  {
    title: "ITOM",
    flagship: false,
    icon: "activity",
    body: "Streamline service delivery, change management, and problem management with contextualized visibility across your IT environment.",
    cta: "Explore ITOM",
    href: ITOM_URL,
  },
  {
    title: "Integrations & Connectors",
    flagship: false,
    icon: "cable",
    body: "Works with ServiceNow, Jira, Ivanti, Halo, Hornbill, Okta, LogicMonitor, SolarWinds, and more — feeding your full stack with live, governed operational context without locking you in.",
    cta: "Explore Integrations",
    to: "/integrations/all-integrations",
  },
] as const;

export const PERSONAS: {
  id: string;
  title: string;
  badge: string;
  body: string;
  focus: string;
  lens: string;
  highlights: readonly string[];
  icon: IconName;
}[] = [
  {
    id: "cio",
    title: "CIO / CTO",
    icon: "landmark",
    badge: "Start here",
    body: "Give AI agents and every IT platform the live, governed runtime truth they need to act safely without being tied to one platform or creating another data silo. High-frequency discovery cycles keep your CMDB up-to-date. ViVID™ service maps show blast radius before changes go live. And every CI traces back to its discovery source, so when your teams act, they act on evidence, not assumptions.",
    focus: "Discovery provenance",
    lens: "Every CI traces back to its discovery source, so teams act on evidence.",
    highlights: [
      "Live, governed runtime truth for AI agents and every IT platform",
      "High-frequency discovery cycles keep the CMDB up-to-date",
      "ViVID™ service maps show blast radius before changes go live",
    ],
  },
  {
    id: "ciso",
    title: "CISO",
    icon: "shield",
    badge: "",
    body: "Secure every action with trusted runtime truth. Virima provides discovery, vulnerability, surface area, and policy monitoring — with SOC 2 Type 2 and ISO/IEC 27001:2022 certifications.",
    focus: "Vulnerability and policy view",
    lens: "Discovery, vulnerability, surface area, and policy monitoring.",
    highlights: [
      "Secure every action with trusted runtime truth",
      "Discovery, vulnerability, surface area, and policy monitoring",
      "SOC 2 Type 2 and ISO/IEC 27001:2022 certifications",
    ],
  },
  {
    id: "ops",
    title: "IT Operations",
    icon: "activity",
    badge: "",
    body: "Recover faster with context, not guesswork. Virima connects service impact, blast radius, and ownership so triage is based on live, authoritative data — not stale records.",
    focus: "Blast-radius view",
    lens: "Service impact, blast radius, and ownership for live triage.",
    highlights: [
      "Recover faster with context, not guesswork",
      "Service impact, blast radius, and ownership in one view",
      "Triage based on live, authoritative data",
    ],
  },
  {
    id: "itam",
    title: "IT Asset Manager",
    icon: "package",
    badge: "",
    body: "AI-native ITAM starts with authoritative assets. Virima reconciles every source into the trusted record AI agents need — accurate inventory, financial visibility, license compliance, and end-of-life tracking across every asset class.",
    focus: "Asset lifecycle",
    lens: "Accurate inventory, license compliance, and end-of-life tracking.",
    highlights: [
      "Authoritative assets reconciled from every source",
      "Accurate inventory and financial visibility",
      "License compliance and end-of-life tracking across every asset class",
    ],
  },
  {
    id: "sre",
    title: "Infrastructure / SRE",
    icon: "server",
    badge: "",
    body: "Discover with authority across every protocol. Reduce toil with live dependency and blast-radius context. Know what could break before automation acts.",
    focus: "Live dependency context",
    lens: "Live dependency and blast-radius context before automation acts.",
    highlights: [
      "Discover with authority across every protocol",
      "Live dependency and blast-radius context",
      "Know what could break before automation acts",
    ],
  },
] as const;

export const CERTIFICATIONS = [
  {
    title: "SOC 2 Type 2",
    badge: "/assets/logos/badges/soc2.png",
    badgeAlt: "AICPA SOC 2",
    body: "Independently audited security controls that meet enterprise governance and compliance standards.",
  },
  {
    title: "ISO/IEC 27001:2022",
    badge: "/assets/logos/badges/iso-27001.png",
    badgeAlt: "ISO 27001",
    body: "Independently certified information security management — audited against the world's most recognized standard for data protection.",
  },
  {
    title: "ISO/IEC 27017:2015",
    badge: "/assets/logos/badges/iso-27017.png",
    badgeAlt: "ISO/IEC 27017:2015",
    body: "Independently certified cloud security controls — extending ISO 27001 with additional safeguards built specifically for cloud service environments.",
  },
] as const;

export const HOME_FAQS: { id: string; question: string; answer: string }[] = [
  {
    id: "trt",
    question: 'What is "Trusted Runtime Truth"?',
    answer:
      "Trusted Runtime Truth is live, authoritative operational data that IT teams can rely on before they act — covering what exists, how it's connected, what changed, and who owns it. It differs from a CMDB snapshot or aggregated workflow history because it is governed by policy, traceable to its source, and validated through regular discovery scans across your estate. Virima delivers Trusted Runtime Truth through multi-source discovery across on-premises, cloud, and hybrid environments.",
  },
  {
    id: "what",
    question: "What does Virima do?",
    answer:
      "Virima delivers Trusted Runtime Truth for IT operations — live, governed, traceable data about what exists in your IT environment, how assets connect, what changed, and what could break. IT teams use Virima to act with confidence before making changes, running audits, or deploying AI agents across hybrid infrastructure.",
  },
  {
    id: "who",
    question: "Who is Virima built for?",
    answer:
      "Virima is built for enterprise IT teams managing complex hybrid environments, including IT Operations, ITAM, Infrastructure, and compliance and GRC leaders who need governed operational context for audit readiness. If your team needs accurate, explainable asset and service data to support ITSM workflows, Virima is built for that environment. Unlike platforms that depend primarily on manual imports or agent-forwarded records, Virima runs its own agent-based and agentless multi-source discovery — so the records in your CMDB reflect your live estate, not just what was last manually entered.",
  },
  {
    id: "cmdb",
    question: "How is Virima different from a CMDB?",
    answer:
      "A CMDB stores records. Virima adds four things CMDB records alone cannot provide: freshness validation and source traceability that makes confidence in data explicit; live service dependency context including blast radius, ownership, and change impact; policy rules that flag non-compliant configuration states before a change is approved; and explainability that traces every data point back to its discovery source. The CMDB is the foundation. Virima is the governance and context layer on top of it.",
  },
  {
    id: "replace",
    question: "Does Virima replace our existing ITSM platform?",
    answer:
      "Virima augments your existing ITSM rather than replacing it. It enriches the configuration data inside platforms like ServiceNow, Jira, Ivanti, and others with Trusted Runtime Truth built from live discovery — reducing duplicate records, closing data gaps, and making asset and service data more accurate and actionable. Your ITSM workflows remain intact; Virima improves the data quality those workflows depend on.",
  },
  {
    id: "platforms",
    question: "What platforms does Virima integrate with?",
    answer:
      "Virima supports bidirectional sync with popular ITSM platforms including ServiceNow, Jira Service Management, Ivanti, Halo, Xurrent, Hornbill, and TeamDynamix. Most enterprises run several ITSM tools, discovery sources, and cloud environments. Virima delivers Trusted Runtime Truth across that whole estate and feeds your ITSM, so teams are not tied to a single ITSM vendor.",
  },
  {
    id: "vivid",
    question: "What is ViVID™?",
    answer:
      "ViVID™ (Virima Visual Impact Display) is Virima's service dependency visualization engine. It renders dynamic, interactive maps that show how IT assets connect, which services they support, and the impact scope of any change or incident — including overlays for active incidents, open changes, and vulnerabilities sourced from live ITSM data. ViVID™ turns discovery data and service definitions into visual Trusted Runtime Truth, giving every team involved in a change or incident immediate context on what is at risk.",
  },
  {
    id: "discovery",
    question: "How does Virima run discovery across hybrid environments?",
    answer:
      "Virima runs discovery on a cadence you define — high-frequency cycles for environments that change often, down to weekly sweeps for stable areas. You control the schedule for each environment segment independently, so your most dynamic infrastructure is scanned on the tightest cycle. Virima supports both agent-based and agentless discovery methods, and most enterprise deployments use a combination of both depending on environment type and access requirements.",
  },
  {
    id: "security",
    question: "What security certifications does Virima hold?",
    answer:
      "Virima holds SOC 2 Type 2 and ISO/IEC 27001:2022 certifications, both independently audited and validated against internationally recognized standards. These certifications give procurement, security, and compliance teams the audit evidence they need to approve a discovery layer with access to the full IT estate — without creating new governance risk.",
  },
];

export const TESTIMONIALS = [
  {
    title: "It Just Works",
    quote:
      "Virima's integration with ServiceNow has allowed us to enhance and fully integrate our CMDB into all of our ITIL processes. The seamless integration gives us the ability to leverage the best of both Virima and ServiceNow.",
    name: "Keith Lee",
    role: "VP Disaster Recovery and IT Risk · The Bancorp",
  },
  {
    title: "Finally, a CMDB that Delivers on its Promise",
    quote:
      "We use VIRIMA as our CMDB software to gather information from all our network devices such as servers, desktops, and laptops. The Discovery part of the software is very intuitive and works perfectly. We use it to manage and track assets.",
    name: "Christopher Rodriguez",
    role: "IT Asset Manager · Healthcare and Biotech",
  },
  {
    title: "Visibility Auditors Trust",
    quote:
      "Auditors demand clear evidence of data flow and system communications. With ViVID™, we have complete visibility into every connection, helping us strengthen business continuity, prioritize critical services, and deliver the transparency auditors value.",
    name: "Robert Hanson",
    role: "IT Manager and Director",
  },
] as const;

export const PRO_FEATURES: { text: string; tip?: string }[] = [
  {
    text: "2,000 assets included; expandable up to 10,000",
    tip: "One asset equals one CI record in your CMDB. Every CI counts the same, regardless of source.",
  },
  { text: "Native CMDB + ViVID™ Service Mapping" },
  { text: "IT Asset Management" },
  { text: "3 discovery app installations" },
  { text: "Vulnerability Insights" },
  { text: "All Integrations" },
  { text: "Full Rest API Access" },
  { text: "Onboarding Support", tip: "3 hrs guided installation services; add-on packs available" },
  { text: "Standard Support", tip: "Submit tickets via the in-app Support Portal" },
];

export const ENTERPRISE_FEATURES: { text: string; tip?: string; addon?: boolean }[] = [
  { text: "Everything in Business Pro" },
  {
    text: "Any number of assets",
    tip: "Enterprise pricing is based only on server operating systems and physical devices.",
  },
  { text: "Unlimited discovery app installations" },
  { text: "Dedicated Implementation Success Manager" },
  { text: "White Glove Concierge Service", addon: true },
  { text: "Private hosting / On-prem available" },
  { text: "Onboarding Support", tip: "Custom quote" },
  { text: "Priority Support", tip: "Same-business-day response via the in-app Support Portal" },
];

export const CURRENCIES = [
  { id: "usd", label: "$ USD", note: "" },
  { id: "eur", label: "€ EUR*", note: "Euro invoices are available on request. The published intro price on this page is in USD." },
  { id: "gbp", label: "£ GBP*", note: "Pound invoices are available on request. The published intro price on this page is in USD." },
] as const;
