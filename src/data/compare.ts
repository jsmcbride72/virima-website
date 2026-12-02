export type MatrixRow =
  | { type: "group"; label: string }
  | { type: "row"; feature: string; cells: string[] };

export type CompareProfile = {
  name: string;
  strengths: string[];
  limitations: string[];
  choose: string;
};

export type CompareEntry = {
  slug: string;
  title: string;
  description: string;
  kicker: string;
  headline: string;
  lede: string;
  context: string;
  columns: string[];
  rows: MatrixRow[];
  capabilities: { title: string; body: string }[];
  profiles: CompareProfile[];
  faqs: { question: string; answer: string }[];
  related: { slug: string; label: string }[];
};

export const COMPARE_UPDATED = "Last updated September 2026, based on publicly available information.";

export const COMPARE_DISCLAIMER =
  "ServiceNow, Device42, BMC, Lansweeper, Faddom, Freshworks, Freshservice, Redjack, and other names are trademarks of their respective owners, used here for identification. This comparison is Virima’s reading of publicly available information. It is not an endorsement, and it is not affiliated with those vendors. Feature availability changes — confirm current details with each vendor.";

const yes = "yes";
const no = "no";

export const COMPARES: CompareEntry[] = [
  {
    slug: "device42-servicenow",
    title: "Virima vs Device42 vs ServiceNow",
    description:
      "CMDB and IT discovery compared for 2026: Virima, Device42, and ServiceNow Discovery across reconciliation, ViVID overlays, ITSM portability, and pricing.",
    kicker: "Compare · 2026",
    headline: "CMDB and IT discovery compared for 2026.",
    lede: "Virima is the independent operational context layer — portable by design. Device42 and ServiceNow Discovery each keep more of the picture inside one suite.",
    context:
      "Freshworks completed its absorption of Device42 into Freshservice. Device42 is no longer positioned as an independent discovery engine — multi-ITSM users should expect its roadmap to prioritize Freshservice. ServiceNow Discovery keeps operational data inside the Now Platform ecosystem, which drives module cost as you scale.",
    columns: ["Virima", "Device42", "ServiceNow"],
    rows: [
      { type: "row", feature: "Multi-source discovery, on-prem + cloud", cells: [yes, yes, yes] },
      { type: "row", feature: "Detailed inventory (physical, virtual, network, storage)", cells: [yes, yes, yes] },
      { type: "row", feature: "Bi-directional integrations with major ITSM platforms", cells: [yes, no, no] },
      { type: "row", feature: "ITSM and vulnerability overlays", cells: [yes, no, no] },
      { type: "row", feature: "Agent-based discovery Win/Mac/Linux", cells: [yes, yes, yes] },
      { type: "row", feature: "Off-network discovery", cells: [yes, yes, yes] },
      { type: "row", feature: "Software license metering", cells: [yes, no, "Add-on"] },
      { type: "row", feature: "Multi-source CMDB", cells: [yes, no, yes] },
      { type: "row", feature: "Certificate management", cells: [yes, yes, yes] },
      { type: "row", feature: "Visually appealing service maps, filterable and savable", cells: [yes, no, no] },
    ],
    capabilities: [
      {
        title: "Discovery method",
        body: "Virima: agent-based, agentless, and API, across on-prem, cloud, virtual, and network. Device42: primarily agentless, shipped as a customer-deployed appliance. ServiceNow: pattern-based via MID Server, scoped to the ServiceNow ecosystem.",
      },
      {
        title: "CMDB auto-population",
        body: "Virima: high-frequency discovery, multi-source reconciliation, attribute-level source tracking, and ownership tagging on every record. Device42: one-way sync to ServiceNow, without attribute-level source tracking. ServiceNow: a native CMDB that requires the Discovery module license and is complex to maintain at scale.",
      },
      {
        title: "Multi-source reconciliation",
        body: "Virima keeps a single authoritative record with conflict resolution and source attribution. Device42 is limited to a single source per record. ServiceNow reconciliation is partial, and it stays inside ServiceNow.",
      },
      {
        title: "Service mapping",
        body: "ViVID™ overlays live ITSM context — incidents, changes, and vulnerabilities. Service definitions come from manual input, a spreadsheet, or an integration such as LeanIX. Device42 maps dependencies without an ITSM overlay. ServiceNow Service Mapping is the Visibility module, sold separately.",
      },
      {
        title: "Agentic IT readiness",
        body: "Virima puts blast radius, ownership, and source attribution on every CI, on SOC 2 Type 2 and ISO 27001:2022 certified discovery infrastructure. Device42 is not architected as a governed context layer. ServiceNow agents (Now Assist) stay inside the ServiceNow estate.",
      },
      {
        title: "Deployment and portability",
        body: "Virima is cloud-native SaaS: a first service dependency map in under 60 minutes, a no-code ServiceNow integration, and no admin agent. It syncs bi-directionally with ServiceNow, Ivanti, Jira Service Management, Halo ITSM, Xurrent, Hornbill, and TeamDynamix. Device42 is an appliance, with a roadmap shifting toward Freshservice. ServiceNow needs a MID Server and holds the data inside the platform.",
      },
      {
        title: "Pricing model",
        body: "Virima is asset-based. Service mapping and multi-source discovery are included, with no module surcharges for core capabilities. Device42 is asset-based, with service mapping extra and hosted only as a custom quote. ServiceNow is module-based: Discovery and Visibility are sold separately.",
      },
      {
        title: "Open integration",
        body: "ViVID overlays open incidents, pending changes, recently completed changes, and NIST NVD vulnerabilities on live maps. Virima works with any AI agent via the REST API.",
      },
    ],
    profiles: [
      {
        name: "Virima",
        strengths: [
          "Multi-source reconciliation with attribution",
          "ViVID ITSM overlays",
          "Bi-directional sync across 7 ITSM platforms",
          "SOC 2 Type 2 and ISO 27001:2022",
          "Service mapping included",
        ],
        limitations: ["No DCIM", "Smaller partner ecosystem than ServiceNow"],
        choose: "Choose Virima when the CMDB has to stay portable across more than one ITSM, and the map has to show live operational context.",
      },
      {
        name: "Device42",
        strengths: ["DCIM and IPAM", "Established on-prem discovery", "A broad integration count"],
        limitations: [
          "Roadmap shifting toward Freshworks bundling",
          "No self-serve SaaS",
          "No bi-directional ITSM",
          "No ITSM overlay",
          "No multi-source reconciliation",
        ],
        choose: "Choose Device42 if you use Freshservice or you need specialised DCIM.",
      },
      {
        name: "ServiceNow",
        strengths: ["Native platform integration", "SaaS", "Broad workflow connectivity", "Now Assist"],
        limitations: ["High licensing cost", "Module pricing", "MID Server complexity", "No portability outside the platform"],
        choose: "Choose ServiceNow if your entire IT operation runs within ServiceNow. Virima can complement ServiceNow Discovery.",
      },
    ],
    faqs: [
      {
        question: "What is the practical difference?",
        answer:
          "Virima is built to reconcile many sources and show that record, with ITSM context, on a map you can take to another ITSM. Device42’s roadmap is folding into Freshservice. ServiceNow Discovery is powerful inside the Now Platform and priced as modules.",
      },
      {
        question: "Why does only Virima offer ViVID™?",
        answer:
          "ViVID overlays ITSM records on dependency maps. Device42 does not have bi-directional ITSM. ServiceNow service mapping does not overlay live ITSM context the same way.",
      },
    ],
    related: [
      { slug: "lansweeper", label: "Lansweeper" },
      { slug: "faddom", label: "Faddom" },
    ],
  },
  {
    slug: "device42-bmc",
    title: "Virima vs Device42 vs BMC Discovery",
    description:
      "How Virima compares with Device42 and BMC Helix Discovery on bi-directional ITSM, ViVID overlays, Autonomic Social Discovery, and time to value.",
    kicker: "Compare · 2026",
    headline: "An independent alternative to Device42 and BMC Helix Discovery.",
    lede: "After the Freshworks acquisition, Device42 is increasingly a Freshservice bundle. BMC Helix Discovery remains expensive and tied to the BMC ecosystem. Virima is the cloud-native path between them.",
    context:
      "BMC Helix Discovery remains a resource-intensive option tied to the BMC ecosystem, while Device42 is increasingly focused on Freshservice suite bundling. Virima is the independent alternative: cloud-native multi-source discovery, ViVID™ service maps, and native bi-directional integration across 7 major ITSM platforms.",
    columns: ["Virima", "Device42", "BMC Discovery"],
    rows: [
      { type: "row", feature: "Comprehensive discovery on-prem + cloud", cells: [yes, yes, yes] },
      { type: "row", feature: "Inventory of physical, virtual, network, and storage", cells: [yes, yes, yes] },
      { type: "row", feature: "Bi-directional ITSM integrations", cells: [yes, no, no] },
      { type: "row", feature: "ViVID™ with ITSM and vulnerability overlays", cells: [yes, no, no] },
      { type: "row", feature: "Autonomic Social Discovery™", cells: [yes, no, no] },
      { type: "row", feature: "Easier to implement, faster time to value, lower cost", cells: [yes, no, no] },
      { type: "row", feature: "Agent-based discovery Win/Mac/Linux", cells: [yes, yes, "Expensive add-on"] },
      { type: "row", feature: "Off-network discovery", cells: [yes, yes, no] },
      { type: "row", feature: "Software license metering", cells: [yes, no, no] },
      { type: "row", feature: "Multisource CMDB", cells: [yes, no, no] },
      { type: "row", feature: "Certificate management", cells: [yes, yes, yes] },
      { type: "row", feature: "Service maps with filterable, savable views", cells: [yes, no, yes] },
    ],
    capabilities: [
      {
        title: "Device42",
        body: "Strengths are DCIM, IPAM, and hardware inventory. The limits Virima calls out: on-prem virtual appliances that need significant virtual resources, a complex setup, no bi-directional ITSM, and no ViVID overlays.",
      },
      {
        title: "BMC Helix Discovery",
        body: "Strengths are robust discovery and a vast asset library. The limits: very expensive, difficult and long to implement, heavy infrastructure, no bi-directional ITSM, and no ViVID.",
      },
      {
        title: "Virima",
        body: "SaaS and on-prem options, bi-directional sync across 7 ITSMs, ViVID live incident, change, and vulnerability overlays, multi-source reconciliation with source attribution, and a faster ROI at a lower TCO. The limit Virima states itself: no legacy floor-plan DCIM.",
      },
      {
        title: "Implementation",
        body: "Virima describes white-glove support as project planning, expert advice, guided configuration, go-live support, and training. First service maps are within days. Device42 is described as days or weeks. BMC is described as months.",
      },
    ],
    profiles: [
      {
        name: "Virima",
        strengths: [
          "SaaS and on-prem",
          "Bi-directional sync across 7 ITSMs",
          "ViVID overlays",
          "Multi-source reconciliation with source attribution",
          "Autonomic Social Discovery™",
        ],
        limitations: ["No legacy floor-plan DCIM"],
        choose: "Choose Virima when you want the map and the CMDB without buying a suite to get them.",
      },
      {
        name: "Device42",
        strengths: ["DCIM and IPAM", "Hardware inventory"],
        limitations: ["Appliance footprint", "No bi-directional ITSM", "No ViVID overlays"],
        choose: "Choose Device42 if you use Freshservice or you need specialised DCIM.",
      },
      {
        name: "BMC Discovery",
        strengths: ["Robust discovery", "A large asset library", "Service maps with saved views"],
        limitations: ["Cost", "Long implementation", "Heavy infrastructure", "No bi-directional ITSM", "No ViVID", "No off-network discovery"],
        choose: "Choose BMC when the estate is already standardized on BMC and the implementation budget matches that.",
      },
    ],
    faqs: [
      {
        question: "What is the primary difference?",
        answer: "Ease, service mapping, cost, and implementation complexity. Virima includes ViVID and bi-directional ITSM. Device42 and BMC Discovery do not.",
      },
      {
        question: "Is Virima more cost-effective?",
        answer: "Virima describes itself as significantly more cost-effective than BMC Helix Discovery, and as avoiding Device42’s appliance and add-on service-mapping costs.",
      },
      {
        question: "What implementation support is included?",
        answer: "White glove, in Virima’s words: project planning, expert advice, guided configuration, go-live support, and training.",
      },
      {
        question: "How long does it take?",
        answer: "Virima: first service maps within days. Device42: days or weeks. BMC: months. A first dependency map on Virima is the 60-minute onboarding goal.",
      },
    ],
    related: [
      { slug: "device42-servicenow", label: "Device42 + ServiceNow" },
      { slug: "lansweeper", label: "Lansweeper" },
    ],
  },
  {
    slug: "lansweeper",
    title: "Virima vs Lansweeper",
    description:
      "Lansweeper tells an AI agent what is on the network. Virima tells it what is at stake: a native CMDB, ViVID blast radius, and bi-directional ITSM.",
    kicker: "Compare · 2026",
    headline: "Lansweeper tells your AI agent what’s on the network. Virima tells it what’s at stake.",
    lede: "Both products scan with and without agents. Lansweeper does not include a native CMDB, service maps, ITSM overlays, or change impact analysis. Application dependency mapping comes through Redjack, acquired in July 2025, as a separate add-on.",
    context:
      "Inventory and dependency context are different jobs. Lansweeper is strong at broad asset inventory, including an agent that reached general availability on Windows, Linux, and macOS in November 2025, plus AWS, Azure, and GCP discovery. Virima’s difference is the governed CMDB and the live map on top of that inventory.",
    columns: ["Virima", "Lansweeper"],
    rows: [
      { type: "group", label: "IT discovery" },
      { type: "row", feature: "Agentless IP scanning", cells: [yes, yes] },
      { type: "row", feature: "Agent-based discovery", cells: [yes, yes] },
      { type: "row", feature: "Off-network agent discovery", cells: [yes, yes] },
      { type: "row", feature: "Cloud discovery (AWS, Azure, GCP)", cells: [yes, yes] },
      { type: "row", feature: "Hardware and software inventory", cells: [yes, yes] },
      { type: "row", feature: "Software usage metering", cells: [yes, no] },
      { type: "row", feature: "TLS certificate discovery and management", cells: [yes, no] },
      { type: "row", feature: "Native CMDB included", cells: [yes, no] },
      { type: "row", feature: "CI relationship mapping", cells: [yes, "Device-level only"] },
      { type: "group", label: "Service mapping" },
      { type: "row", feature: "Application dependency mapping", cells: ["Native, ITSM-integrated", "Via Redjack (add-on)"] },
      { type: "row", feature: "ViVID™ blast radius visualization", cells: [yes, no] },
      { type: "row", feature: "Live ITSM context overlay on maps", cells: [yes, no] },
      { type: "row", feature: "Automatic map updates from discovery", cells: [yes, no] },
      { type: "row", feature: "Change advisory board blast-radius views", cells: [yes, no] },
      { type: "group", label: "Operational intelligence" },
      { type: "row", feature: "Change impact analysis", cells: [yes, no] },
      { type: "row", feature: "Change risk assessment", cells: [yes, no] },
      { type: "row", feature: "Incident and alert correlation to service maps", cells: [yes, no] },
      { type: "row", feature: "End-of-life and end-of-support alerts", cells: [yes, yes] },
      { type: "row", feature: "Vulnerability and risk insights", cells: [yes, "Risk Insights module"] },
      { type: "row", feature: "Ownership-tagged CIs", cells: [yes, no] },
      { type: "row", feature: "CMDB health scoring", cells: [yes, no] },
      { type: "group", label: "Bi-directional ITSM" },
      { type: "row", feature: "ServiceNow", cells: [yes, "Connector, one-way"] },
      { type: "row", feature: "Jira Service Management", cells: [yes, "Enrichment only"] },
      { type: "row", feature: "Halo, Ivanti, and Xurrent", cells: [yes, no] },
      { type: "row", feature: "Live ITSM record ingestion into maps", cells: [yes, no] },
      { type: "group", label: "Deployment and value" },
      { type: "row", feature: "Time to first dependency map", cells: ["Under 60 minutes", "N/A"] },
      { type: "row", feature: "Multi-site / multi-tenant", cells: [yes, yes] },
      { type: "row", feature: "REST API", cells: [yes, yes] },
    ],
    capabilities: [
      {
        title: "What Lansweeper does well",
        body: "Agentless scanning across Windows, Mac, Linux, and the network. An agent for Windows, Linux, and macOS (GA November 2025). An off-network IT Agent. Cloud discovery for AWS, Azure, and GCP. End-of-life alerts, a Risk Insights module, and multi-site or multi-tenant deployments.",
      },
      {
        title: "What Virima adds",
        body: "A native CMDB, CI relationships beyond the device, ViVID blast radius, live ITSM overlays, change impact, ownership tags, health scoring, and bi-directional sync with ServiceNow, Jira Service Management, Halo, Ivanti, and Xurrent.",
      },
      {
        title: "Related reading",
        body: "Virima publishes a whitepaper, “Discovery and Service Mapping: Virima vs Lansweeper,” linked from the resources library.",
      },
    ],
    profiles: [
      {
        name: "Virima",
        strengths: ["Native CMDB and service maps", "ViVID blast radius and ITSM overlays", "Bi-directional ITSM", "Software metering and certificates"],
        limitations: ["No DCIM", "Smaller partner ecosystem than ServiceNow"],
        choose: "Choose Virima when the next question after inventory is what breaks, who owns it, and which ITSM ticket it belongs to.",
      },
      {
        name: "Lansweeper",
        strengths: ["Broad agentless inventory", "Agent and off-network coverage", "AWS, Azure, and GCP", "EOL alerts and Risk Insights"],
        limitations: ["No native CMDB", "Dependency mapping is a Redjack add-on", "No live ITSM overlay", "No change impact analysis"],
        choose: "Choose Lansweeper if the primary requirement is broad asset inventory and you don’t need service dependency mapping, change impact analysis, or bi-directional ITSM integration.",
      },
    ],
    faqs: [
      {
        question: "Does Lansweeper include a CMDB?",
        answer: "Not a native CMDB. Relationship mapping on Lansweeper is device-level. Application dependency mapping is via Redjack, a separate add-on.",
      },
      {
        question: "Do both products discover cloud?",
        answer: "Yes. This comparison includes AWS, Azure, and GCP for both. On the rest of the Virima site, cloud discovery is led by AWS and Azure.",
      },
    ],
    related: [
      { slug: "faddom", label: "Faddom" },
      { slug: "device42-servicenow", label: "Device42 + ServiceNow" },
    ],
  },
  {
    slug: "faddom",
    title: "Virima vs Faddom",
    description:
      "Which platform supports complete IT operations visibility? Virima and Faddom compared on discovery, CMDB, CI overlays, ITSM depth, and ITAM.",
    kicker: "Compare · 2026",
    headline: "Which platform supports complete IT operations visibility?",
    lede: "Faddom is traffic-centric dependency mapping. Virima pairs agentless and agent-based discovery with an authoritative CMDB, CI overlays on service maps, and deeper ITSM and ITAM.",
    context:
      "Choose the tool that matches the job. If the job stops at communication flows, Faddom is built for that. If the job includes a CMDB you can govern, vulnerability context, and a bi-directional ITSM, that is the Virima shape.",
    columns: ["Virima", "Faddom"],
    rows: [
      { type: "group", label: "Discovery" },
      { type: "row", feature: "Agentless network discovery", cells: [yes, yes] },
      { type: "row", feature: "Agents for Windows, Mac, and Linux", cells: [yes, no] },
      { type: "row", feature: "Public cloud discovery", cells: [yes, yes] },
      { type: "row", feature: "Off-network discovery", cells: [yes, no] },
      { type: "group", label: "Service and dependency mapping" },
      { type: "row", feature: "No traffic monitoring required", cells: [yes, no] },
      { type: "row", feature: "No agents required", cells: [yes, yes] },
      { type: "row", feature: "Business service mapping", cells: [yes, no] },
      { type: "row", feature: "Communication flow, ADM, cloud, and infrastructure mapping", cells: [yes, yes] },
      { type: "row", feature: "CI status overlays (incidents, changes, vulnerabilities, stakeholders)", cells: [yes, no] },
      { type: "group", label: "Security" },
      { type: "row", feature: "Identify internal and external traffic", cells: [yes, yes] },
      { type: "row", feature: "Vulnerability insights", cells: [yes, no] },
      { type: "row", feature: "TLS certificate discovery and management", cells: [yes, yes] },
      { type: "row", feature: "Identify non-CMDB assets", cells: [yes, no] },
      { type: "group", label: "Configuration management" },
      { type: "row", feature: "Native CMDB", cells: [yes, no] },
      { type: "row", feature: "Certified service asset and configuration management", cells: [yes, no] },
      { type: "row", feature: "Review updates before committing to the CMDB", cells: [yes, no] },
      { type: "row", feature: "CI integrity checks and confidence scoring", cells: [yes, no] },
      { type: "row", feature: "Business rules and runbooks", cells: [yes, no] },
      { type: "group", label: "ITSM integrations" },
      { type: "row", feature: "ServiceNow", cells: ["Bi-directional", "Push only"] },
      { type: "row", feature: "Jira Service Management", cells: ["Bi-directional", "Push only"] },
      { type: "row", feature: "Ivanti/Cherwell, Halo, Xurrent, Hornbill, TeamDynamix", cells: ["Bi-directional", no] },
      { type: "group", label: "ITAM" },
      { type: "row", feature: "Hardware and software inventory", cells: [yes, yes] },
      { type: "row", feature: "Software metering, licenses, contracts, stockroom, vendors, procurement", cells: [yes, no] },
      { type: "row", feature: "IT finance management", cells: [yes, yes] },
      { type: "group", label: "Use cases" },
      { type: "row", feature: "Root cause and faster MTTR", cells: [yes, "Partial"] },
      { type: "row", feature: "Change management and impact", cells: [yes, "Partial"] },
      { type: "row", feature: "Data center migration, cost optimization, audit, M&A", cells: [yes, yes] },
      { type: "group", label: "Deployment and support" },
      { type: "row", feature: "Native SaaS", cells: [yes, no] },
      { type: "row", feature: "Full on-prem available", cells: [yes, yes] },
      { type: "row", feature: "Premium support included", cells: [yes, no] },
      { type: "row", feature: "Advanced adoption services", cells: [yes, no] },
      { type: "row", feature: "Initial setup included", cells: [yes, yes] },
    ],
    capabilities: [
      {
        title: "Virima is a strong fit when",
        body: "You want discovery, a CMDB, and service mapping in one place; CI status and vulnerability overlays on the map; and room to extend into ITAM and IT finance without a second product.",
      },
      {
        title: "Faddom can be a good fit when",
        body: "The primary need is fast, traffic-centric dependency mapping, a separate CMDB or ITSM strategy is already in place, and you are comfortable layering context through other platforms.",
      },
    ],
    profiles: [
      {
        name: "Virima",
        strengths: ["Agents plus agentless and off-network discovery", "Authoritative CMDB", "CI overlays", "Bi-directional ITSM", "ITAM depth", "Native SaaS"],
        limitations: ["No DCIM", "Dependency maps are not built by sniffing traffic"],
        choose: "Choose Virima when operations, security, and the change board need the same governed record.",
      },
      {
        name: "Faddom",
        strengths: ["Traffic-centric maps", "Communication, cloud, and infrastructure mapping", "Certificates", "On-prem deployment", "IT finance"],
        limitations: ["No agents", "No off-network discovery", "No business service map", "No CI overlays", "No native CMDB", "ITSM is push-only where it exists"],
        choose: "Choose Faddom when traffic flows are the question and the CMDB lives somewhere else.",
      },
    ],
    faqs: [
      {
        question: "Does Virima need traffic monitoring to draw a map?",
        answer: "No. Service definitions are entered in the UI or imported by CSV. Dependencies under them come from discovery. Faddom’s maps are traffic-centric.",
      },
      {
        question: "Which ITSM tools sync both ways?",
        answer: "Virima: ServiceNow, Jira Service Management, Ivanti/Cherwell, Halo, Xurrent, Hornbill, and TeamDynamix. Faddom: push-only for ServiceNow and Jira Service Management.",
      },
    ],
    related: [
      { slug: "lansweeper", label: "Lansweeper" },
      { slug: "device42-bmc", label: "Device42 + BMC" },
    ],
  },
];

export function getCompare(slug: string) {
  return COMPARES.find((item) => item.slug === slug);
}
