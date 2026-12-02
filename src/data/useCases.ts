export type UseCase = {
  slug: string;
  nav: string;
  title: string;
  description: string;
  problem: string;
  help: string;
  stats?: { value: string; label: string }[];
  capabilities: string[];
  faqs: { question: string; answer: string }[];
  personas: string[];
};

export const PERSONAS: { id: string; label: string; blurb: string; to: string }[] = [
  {
    id: "cio",
    label: "CIO",
    blurb: "Change risk, service availability, and a CMDB the board can ask about.",
    to: "/use-cases/change-management",
  },
  {
    id: "ciso",
    label: "CISO",
    blurb: "NIST NVD findings on the services they threaten, plus audit evidence.",
    to: "/use-cases/audit-readiness",
  },
  {
    id: "it-ops",
    label: "IT Ops",
    blurb: "See the impact, find the cause, and own the fix.",
    to: "/use-cases/incident-response",
  },
  {
    id: "itam",
    label: "ITAM",
    blurb: "Discovery that becomes the asset record, including licenses and owners.",
    to: "/use-cases/it-asset-discovery",
  },
  {
    id: "sre",
    label: "SRE",
    blurb: "Single points of failure and a blast radius before the deploy.",
    to: "/use-cases/service-availability",
  },
];

export const USE_CASES: UseCase[] = [
  {
    slug: "incident-response",
    nav: "Resolve incidents faster",
    title: "See the impact. Find the cause. Own the fix.",
    description: "Incident response on a live service map: fewer handoffs, and a cited 50%+ MTTR reduction for common incident types.",
    problem: "The ticket names a symptom. The cause is two hops away, on a CI nobody opened. Teams lose the first hour redrawing the neighborhood.",
    help: "ViVID puts the open incident on the service it affects. The same map shows the recent change and the owner, so the first person to see the ticket can see the neighborhood.",
    stats: [{ value: "50%+", label: "Reduction in MTTR for common incident types, as Virima states the benefit" }],
    capabilities: [
      "Faster collaboration, because the map is the shared picture.",
      "Better first-touch resolution.",
      "Fewer recurring incidents, because the dependency is visible the next time.",
      "Less business impact, because the blast radius is named early.",
    ],
    faqs: [
      {
        question: "Does this replace the ITSM incident record?",
        answer: "No. The incident stays in ServiceNow, Jira, Ivanti, or whichever ITSM you run. Virima shows where that incident sits.",
      },
    ],
    personas: ["IT Ops", "SRE"],
  },
  {
    slug: "service-availability",
    nav: "Ensure service availability",
    title: "Prevent outages. Plan smarter. Fix faster.",
    description: "Spot single points of failure and aging infrastructure before they become the outage review.",
    problem: "Availability work happens after the page. The single point of failure was on a diagram from the last migration, if it was drawn at all.",
    help: "Service maps show the path a business service actually takes, including aging infrastructure and the hops with no second path. Recovery planning starts from that picture.",
    capabilities: [
      "Fewer unplanned outages.",
      "A lower change-failure rate, because impact is visible first.",
      "Resilient design: single points of failure and aging infrastructure show up on the map.",
      "Shorter recovery when something does fail.",
    ],
    faqs: [
      {
        question: "Is this a monitoring product?",
        answer: "No. Virima is the dependency and configuration picture monitoring and the ITSM both need. Event tools such as LogicMonitor and SolarWinds remain the event sources.",
      },
    ],
    personas: ["SRE", "CIO"],
  },
  {
    slug: "change-management",
    nav: "Manage change confidently",
    title: "Reimagine change management around the blast radius.",
    description: "Virima cites that over 80% of IT-related outages stem from planned changes. The map is how the CAB sees them first.",
    problem: "A change ticket describes the CI being touched. It rarely describes the services that feel it. The outage review is where the dependency gets documented.",
    help: "Service dependency mapping, automated checks after the change, and the same stakeholder list the service owner already maintains. Virima integrates with the ITSM that holds the change record.",
    stats: [{ value: "80%+", label: "Of IT-related outages stem from planned changes, as stated on Virima’s change page" }],
    capabilities: [
      "Blast radius before the window, not after the incident.",
      "Pending and recent changes overlaid on the map.",
      "Stakeholder alignment from the service definition, not from a side spreadsheet.",
    ],
    faqs: [
      {
        question: "Does the CAB have to learn a new ticket tool?",
        answer: "No. The change stays in your ITSM. ViVID is the view of what that change reaches.",
      },
    ],
    personas: ["CIO", "IT Ops"],
  },
  {
    slug: "migrations",
    nav: "Migrate apps and data centers",
    title: "Move the estate without leaving a stranded dependency behind.",
    description: "Map before you move. A healthcare consolidation discovered 7,000+ server configurations, 2,000 applications, and 150+ services.",
    problem: "Migrations fail on the dependency nobody inventoried: the batch job, the identity hop, the queue the application team forgot.",
    help: "Discover the current estate, name the business services, and move against that map. Stakeholders are on the service, so coordination is not a separate project.",
    stats: [
      { value: "7,000+", label: "Server configurations in a healthcare consolidation" },
      { value: "2,000", label: "Applications discovered in that same program" },
      { value: "150+", label: "Enterprise services mapped" },
    ],
    capabilities: [
      "Find stranded dependencies before cutover.",
      "Map the service, then move the infrastructure under it.",
      "Coordinate the owners who are already tagged on the CIs.",
    ],
    faqs: [
      {
        question: "Is the healthcare figure a Virima case?",
        answer: "Yes. It is the Upper Midwest healthcare system case: three organizations consolidated, with those discovery and mapping results.",
      },
    ],
    personas: ["CIO", "IT Ops"],
  },
  {
    slug: "cloud",
    nav: "Manage cloud environments",
    title: "Clear the cloud fog. AWS and Azure, next to the CMDB you already trust.",
    description: "EC2 and Azure VMs discovered beside on-prem assets and tied to business services.",
    problem: "Cloud accounts grow a second inventory. The business service that depends on both an EC2 instance and a rack in the data center is invisible in either tool.",
    help: "API discovery brings AWS and Azure into the same CMDB as everything else. The Discovery App can run inside the cloud. Request, change, and release workflows are what Virima points at to keep sprawl from coming back.",
    capabilities: [
      "AWS EC2 and Azure VMs alongside existing CMDB assets.",
      "Cloud relationships as one of the six ViVID views.",
      "A Discovery App that can run in the cloud account, not only on-prem.",
    ],
    faqs: [
      {
        question: "Is Google Cloud a primary connector?",
        answer: "The integrations directory leads with AWS and Azure, plus AWS EKS and Azure AKS. GCP is named in some running text, including the Lansweeper comparison. It is not a primary directory card.",
      },
    ],
    personas: ["SRE", "IT Ops"],
  },
  {
    slug: "audit-readiness",
    nav: "Stay audit-ready",
    title: "Evidence for the audit, from the record you operate.",
    description: "License, patch, and regulatory scope — including HIPAA, SOX, and PCI DSS — with an evidence trail instead of a scramble.",
    problem: "Audit prep becomes a project because the evidence lives in exports. License position, patch state, and which systems are in scope are three spreadsheets that disagree.",
    help: "Discovery keeps license and patch evidence current. Service maps show regulatory scope as a picture. Change history is the trail. Virima is not claiming a HIPAA, SOX, or PCI certification of its own. These are the programs its customers prepare for.",
    stats: [
      { value: "47%", label: "Exceeded the audit budget — an industry figure Virima cites" },
      { value: "$210k", label: "Average audit-prep cost cited on the same page" },
      { value: "60%", label: "Time automation can cut, as Virima cites it" },
    ],
    capabilities: [
      "License compliance and security or patch compliance from the same discovery pass.",
      "Regulatory scope you can show: healthcare (HIPAA, Joint Commission), financial services (SOX, PCI DSS), plus M&A and MSP contexts.",
      "A change evidence trail, because every CI change can be audited.",
    ],
    faqs: [
      {
        question: "Is Virima HIPAA certified or FedRAMP authorized?",
        answer: "No. Those claims are not on virima.com. What is on the site: SOC 2 Type 2, ISO/IEC 27001:2022, and ISO/IEC 27017:2015, and customers who use the record as audit evidence.",
      },
    ],
    personas: ["CISO", "CIO"],
  },
  {
    slug: "configuration-management",
    nav: "Manage configurations",
    title: "ITIL configuration management without the stale-CMDB problem.",
    description: "Fix drift, silos, and unclear ownership with a visual CMDB fed by discovery.",
    problem: "Configuration management programs stall when the CMDB is a documentation project. Drift, unclear ownership, and siloed imports make the record harder to trust each quarter.",
    help: "Discovery is the feed. Authority rules decide which source wins. The visual CMDB shows the service, not only the CI. Ownership is assigned, not left blank.",
    capabilities: [
      "Drift visible as a lifecycle state, not as a surprise in the next incident.",
      "One record instead of a silo per tool.",
      "Owners and services on the CI an auditor or an agent will ask about.",
    ],
    faqs: [
      {
        question: "Is this a separate module from the CMDB?",
        answer: "No. Configuration management here is the CMDB practice: discovery-sourced, scored, and mapped. There is no per-module fee for it.",
      },
    ],
    personas: ["IT Ops", "ITAM"],
  },
  {
    slug: "build-a-cmdb",
    nav: "Build a CMDB",
    title: "Stop the export, import, and match cycle.",
    description: "Five steps: discover, reconcile, score health, validate before you promote, and map relationships.",
    problem: "CMDB projects stall in the spreadsheet loop. Each import creates duplicates, and nobody can say which source was right.",
    help: "Virima’s build path is operational, not a data-cleansing workshop: discover, reconcile by authority, score health, validate before promoting into the CMDB, then map relationships.",
    capabilities: [
      "Discover first, so the CMDB is not typed in.",
      "Reconcile with source attribution.",
      "Score completeness, freshness, and consistency.",
      "Review before commit.",
      "Map the CI to a service someone can name.",
    ],
    faqs: [
      {
        question: "How fast is a first map?",
        answer: "Virima’s onboarding claim is a first dependency map in about 60 minutes. A full CMDB program is larger than that first map. The first map is how you see whether the approach holds.",
      },
    ],
    personas: ["IT Ops", "CIO"],
  },
  {
    slug: "mergers-acquisitions",
    nav: "Mergers and acquisitions",
    title: "See an acquired estate before you promise a cutover date.",
    description: "Agentless discovery of an acquired network, including medical devices. Segra is the acquisition-mode case.",
    problem: "The acquired company has a network, a spreadsheet, and a cutover date. Nobody has a service map.",
    help: "Agentless discovery over WMI, SSH, and SNMP, with no claimed performance impact, run now or on a schedule. Coverage includes Windows, Unix, Linux, Mac, network gear, the edge, and medical devices. You do not stand up a separate ITAM or CMDB tool to do it.",
    stats: [
      { value: "423k", label: "IP addresses scanned at Segra" },
      { value: "37%", label: "Decrease in Tier 1 ticket volume at Segra" },
    ],
    capabilities: [
      "Scan an estate you do not administer yet.",
      "Land what you find in the CMDB, with owners still to be confirmed through Autonomic Social Discovery.",
      "Segra — fiber, 10,000+ locations, 30,000 miles, 6 data centers, 9 states — is the published acquisition-mode story.",
    ],
    faqs: [
      {
        question: "Who is quoted at Segra?",
        answer: "Robert Roberts, Director of IT Operations and Support. Results Virima publishes include routing to 18 IT departments, 256 weekly discovery scans, a 37% drop in Tier 1 volume, and 423,000 IP addresses scanned.",
      },
    ],
    personas: ["CIO", "ITAM"],
  },
  {
    slug: "it-asset-discovery",
    nav: "IT asset discovery",
    title: "Discovery that the asset team can actually use.",
    description: "The entry point: find hardware, software, and cloud, then keep the license and the owner on the same CI.",
    problem: "Asset discovery that stops at a device list still leaves ITAM reconciling licenses by hand.",
    help: "The same three discovery methods that feed the CMDB feed ITAM. Entitlements versus installs, metering, warranty, and contracts sit on the discovered record. See the ITAM platform page for the full lifecycle.",
    capabilities: [
      "Agent, agentless, and API discovery, including the Work-from-Anywhere agent for roaming PCs.",
      "Software metering and license reclamation.",
      "Warranty lookup and contract context on the asset.",
      "NIST NVD findings on the same CI, included at no charge.",
    ],
    faqs: [
      {
        question: "Is discovery priced separately from ITAM?",
        answer: "No. Discovery, the CMDB, ViVID, and ITAM are in the plan. There are no per-module fees.",
      },
    ],
    personas: ["ITAM", "CISO"],
  },
];

export function getUseCase(slug: string) {
  return USE_CASES.find((item) => item.slug === slug);
}
