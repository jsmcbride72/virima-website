import type { IconName } from "../components/icons";
import { HOME_LOOPS, VISUALS, type VisualAsset } from "../components/visuals";

export type PlatformTopic = {
  slug: string;
  kicker: string;
  navLabel: string;
  title: string;
  lede: string;
  description: string;
  icon: IconName;
  hero: VisualAsset | (typeof HOME_LOOPS)[keyof typeof HOME_LOOPS];
  badge: string;
  related: string[];
  sections: { title: string; body?: string; points: string[] }[];
};

export const PLATFORM_TOPICS: PlatformTopic[] = [
  {
    slug: "discovery",
    kicker: "IT discovery",
    navLabel: "IT Discovery",
    icon: "radar",
    hero: VISUALS.discovery,
    badge: "3 sources",
    related: ["cmdb", "vivid", "itam"],
    title: "Three ways to see the estate. One record that remembers the source.",
    description: "Agent-based, agentless, and API discovery. 140+ probes. Credentials stay on the Discovery App.",
    lede: "Virima discovers physical, virtual, cloud, and network infrastructure, then tags every attribute with the source and the time it was seen. Most tools overwrite on the last scan. Virima decides by authority.",
    sections: [
      {
        title: "Three methods",
        points: [
          "Agent-based. A lightweight agent on Windows, macOS, and Linux. It works regardless of connectivity, which is how remote and roaming endpoints stay in the record. Deploy it from the Discovery App or from SCCM.",
          "Agentless. Over 140 extendable probes across SNMP, WMI, SSH, and the rest. Nothing is installed on the endpoint. Credentials stay on-prem, encrypted on the Discovery App server, and are never transmitted externally.",
          "API-based. AWS, Azure, VMware vCenter, Hyper-V, and third-party event-management tools. Cloud discovery is led by AWS and Azure.",
        ],
      },
      {
        title: "What it finds",
        points: [
          "Physical servers and workstations. VMs and containers on VMware vCenter, Hyper-V, and Kubernetes.",
          "Cloud resources such as AWS EC2, Azure VMs, VPCs, and App Gateways.",
          "Network devices: routers, switches, firewalls, and load balancers. Storage: SAN and NAS.",
          "Databases and applications: installed software, running services, and open ports. The software and license footprint.",
          "OT and IoT where the device is network-accessible and the protocol is supported.",
          "Hundreds of hardware and software attributes — OS version, patch level, CPU, RAM, disk, serials, NICs, running processes, installed certificates, and relationships. Each attribute has a source tag and a timestamp.",
        ],
      },
      {
        title: "Reconciliation and the Work-from-Anywhere agent",
        body: "Conflict resolution is by rule, not by timestamp. Authority rules decide per attribute, and the history is kept. Scans run on a schedule and on demand.",
        points: [
          "The Discovery Agent tracks remote PC configuration changes and software usage over the internet, which supports metering and license reclamation. It is the alternative where agentless credentials are restricted.",
          "Credentials stay local, encrypted in transit, with RBAC and a full audit trail.",
          "A practical order of work: pick the method by coverage, start with the easiest environments, scan often and vary the timing, then close the exceptions — credentials, permissions, and systems that were busy.",
        ],
      },
      {
        title: "A cited gap",
        points: [
          "Flexera’s 2026 State of ITAM report, as cited by Virima: 64% of enterprise IT teams lack complete visibility across their assets, and visibility fell 7 points in a year.",
        ],
      },
    ],
  },
  {
    slug: "cmdb",
    kicker: "Automated CMDB",
    navLabel: "CMDB",
    icon: "database",
    hero: VISUALS.runtime,
    badge: "Health scoring",
    related: ["discovery", "vivid", "itam"],
    title: "A discovery-sourced CMDB: live, governed, and built for agentic IT.",
    description: "Health scoring, CI lifecycle, federation, and reconciliation by authority. Designed under the ITIL framework.",
    lede: "Designed under ITIL and certified for Service Asset and Configuration Management (PinkVERIFY ITIL v4 SACM). Four questions before an agent acts on a CI: what exists, how it is connected, what is governed, and who owns it.",
    sections: [
      {
        title: "Six-step accuracy pipeline",
        points: [
          "High-frequency multi-source discovery.",
          "Multi-source reconciliation by authority rules, with history retained.",
          "CMDB auto-population: source, freshness timestamp, and relationships. No manual entry for a CI that discovery can see.",
          "Ownership assignment from rules and from ITSM data.",
          "A health score on every CI each cycle — completeness, freshness, and consistency.",
          "Lifecycle tracking, and a review-before-commit step so a scan does not land in the system of record until someone promotes it.",
        ],
      },
      {
        title: "Lifecycle states",
        points: [
          "Active — currently in discovery scope, within the expected operational state.",
          "Drifted — configuration deviates from the last known good.",
          "Aged — absent from recent discovery.",
          "Decommissioned — flagged and retained for audit, not deleted.",
        ],
      },
      {
        title: "What a low score can do",
        body: "Health-score actions include rescans, a flag for human review, and blocking changes on low-confidence records.",
        points: [
          "Six practices Virima recommends: discovery as the primary feed, attribute authority rules, bi-directional ITSM sync, ownership plus service context, an audit of every CI change, and mapping each CI to a service.",
          "Federation consolidates multiple installations. It is included, and it is unlimited on both plans.",
          "ViVID, CI health scoring, and bi-directional ITSM sync are included in every plan.",
          "Flexera 2025, as cited by Virima: 45% of organizations spent more than $1M on software audit remediation over three years, and 23% spent more than $5M.",
        ],
      },
    ],
  },
  {
    slug: "vivid",
    kicker: "ViVID™ service mapping",
    navLabel: "ViVID™ Service Mapping",
    icon: "vivid",
    hero: VISUALS.vivid,
    badge: "Blast radius",
    related: ["cmdb", "discovery", "security"],
    title: "Live dependency maps. The service is defined by your team.",
    description: "Six ViVID views, ITSM and NIST NVD overlays, and the with/without scenarios change boards actually hit.",
    lede: "ViVID updates as scan data arrives. There is no manual redraw. Service definitions are not inferred: your team defines them once in the Virima UI or by CSV import, or brings them from an integration such as LeanIX. ViVID builds the dependency structure underneath.",
    sections: [
      {
        title: "How a map gets made",
        points: [
          "Discovery data lands.",
          "The team defines the service once, in the UI or from a CSV.",
          "ViVID builds the dependency structure from that definition and from discovery.",
          "The live map refreshes. It is included in every Virima plan, not an add-on.",
        ],
      },
      {
        title: "Six views",
        points: [
          "Business service map.",
          "Application dependency mapping.",
          "Communication flows — server to server, with ports and protocols, including “ghost machines” not yet in the CMDB.",
          "Cloud relationships — EC2, VPCs, VMs, and App Gateways on AWS and Azure.",
          "Network device dependencies — VLANs, routers, switches, firewalls, and load balancers.",
          "Service topology — hierarchies such as website to database. Dependency types use distinct colors.",
        ],
      },
      {
        title: "Overlays",
        body: "Live, through the bi-directional ITSM connection.",
        points: [
          "Active incidents, pending changes, and recent changes.",
          "NIST NVD vulnerabilities, weighted by how critical the business service is.",
          "Stakeholders, host down, and impacted CIs.",
        ],
      },
      {
        title: "With ViVID, and without it",
        points: [
          "A load-balancer change is approved on a ticket. Payments goes down three minutes later. With ViVID, the CAB sees two services, a pending change, and three open incidents, and reschedules.",
          "A high-CPU alert fires. An agent restarts the process in 40 seconds. Payments errors 90 seconds later. With ViVID, the engineer overrides autonomous execution.",
        ],
      },
      {
        title: "Where it is used",
        points: [
          "Change impact, root cause, vulnerability prioritization, and single points of failure.",
          "Audit visuals for programs such as SOX, HIPAA, and PCI.",
          "Migration planning.",
          "ViVID complements your ITSM. It does not replace it. Jira users get the same blast radius as ServiceNow users.",
          "Virima cites a 70% improvement in MTTR from EMA Research, 2025, on the why-Virima page.",
        ],
      },
    ],
  },
  {
    slug: "itam",
    kicker: "ITAM",
    navLabel: "ITAM",
    icon: "boxes",
    hero: VISUALS.runtime,
    badge: "Asset record",
    related: ["discovery", "cmdb", "security"],
    title: "Hardware, software, cloud, and the asset that only has a tag.",
    description: "License position, metering, warranty, contracts, stockroom, and IT finance — included, not a second product.",
    lede: "ITAM is the third layer of Trusted Runtime Truth, after discovery and the CMDB. The same record that feeds ViVID feeds the license position.",
    sections: [
      {
        title: "What the lifecycle covers",
        points: [
          "Hardware, software, cloud, and non-IT assets identified by an asset tag.",
          "Configurable statuses: requested, ordered, development, production, decommissioned.",
          "License entitlements versus installs, down to the device and the owner.",
          "Software usage metering through the Windows agent, so unused licenses can be reclaimed.",
          "Warranty lookup by serial for HP, Dell, and Lenovo. Apple warranty lookup arrived in release 6.2.",
          "Vendor SLAs, contract renewals, stockroom and inventory, procurement, and IT finance.",
          "KPI dashboards and reporting.",
          "NIST NVD vulnerability lookup is included. The service is multi-region and hosted on AWS.",
        ],
      },
    ],
  },
  {
    slug: "itom",
    kicker: "ITOM",
    navLabel: "ITOM",
    icon: "activity",
    hero: HOME_LOOPS.stack,
    badge: "Multi-source",
    related: ["discovery", "cmdb", "vivid"],
    title: "IT operations management built on trusted runtime truth.",
    description: "Discovery, a discovery-sourced CMDB, ViVID, and an API — so operations is not guessing from a stale record.",
    lede: "The ITOM page on virima.com is organized around three benefits: know the health of operations, take risk out of change, and accelerate incident response.",
    sections: [
      {
        title: "How the stack is ordered",
        points: [
          "Authoritative multi-source discovery.",
          "A discovery-sourced CMDB.",
          "ViVID, so impact is visible.",
          "API integrations that make the same data consumable by the tools you already run.",
          "Virima publishes an ITOM feature matrix against ServiceNow. It is listed with the whitepapers.",
        ],
      },
      {
        title: "What runtime truth delivers",
        points: [
          "Ensure ITOM health — ViVID service maps support operations, asset, service, security, risk, and compliance work.",
          "Take the risk out of change — impact analysis needs complete configuration and dependency data, plus the right stakeholders.",
          "Accelerate incident response — dynamic business service maps show dependent infrastructure, recent changes, and open tickets.",
        ],
      },
    ],
  },
  {
    slug: "security",
    kicker: "Cybersecurity asset management",
    navLabel: "Cybersecurity (CAASM)",
    icon: "shield",
    hero: VISUALS.security,
    badge: "NIST NVD",
    related: ["discovery", "vivid", "cmdb"],
    title: "Vulnerability context from NIST NVD, prioritized by the service.",
    description: "Inventory including rogue devices, Service Value Rating, and NIST NVD overlays. Virima is not a scanner.",
    lede: "Cybersecurity asset management starts with an inventory you can trust, including rogue and unmanaged devices, then puts findings on the services they threaten. Vulnerability intelligence comes from NIST NVD, included at no charge. Virima does not list Qualys, Tenable, or CrowdStrike as integrations.",
    sections: [
      {
        title: "What the practice includes",
        points: [
          "An accurate inventory, including devices that were never handed in.",
          "Configuration, installed software, and Windows patch status.",
          "ViVID, so a finding is attached to a service instead of floating in a list.",
          "Service Value Rating: per-asset criticality to business services, used for remediation priority, policy, and SLA.",
          "NIST NVD vulnerability management, change context, and risk assessment.",
          "Autonomic Social Discovery to capture ownership, criticality, policies, and SLAs that a probe cannot learn.",
          "Use cases Virima names: reporting and auditing, and a guide titled “What to do after a data breach: 7 CSAM tips.”",
        ],
      },
      {
        title: "Service Value Rating",
        body: "SVR is a customizable criticality score for services, applications, and assets.",
        points: [
          "SVR 3 — mission critical. One hour of downtime means lost revenue.",
          "SVR 2 — operations critical. Moderate downtime will impact operating efficiency.",
          "SVR 1 — non-critical. Workarounds are available.",
        ],
      },
    ],
  },
  {
    slug: "itsm",
    kicker: "ITSM module",
    navLabel: "ITSM module",
    icon: "ticket",
    hero: HOME_LOOPS.teams,
    badge: "Optional module",
    related: ["cmdb", "vivid", "itam"],
    title: "Virima feeds your ITSM. A native module is also available.",
    description: "Optional ITIL incident, change, request, problem, and knowledge. The hero position is still: enrich the ITSM you have.",
    lede: "Current positioning is that Virima does not replace ServiceNow or the ITSM you run. The ITSM module is still offered: ITIL-aligned incident, change, request fulfilment, problem, and knowledge, with PinkVERIFY processes, plus a self-service portal.",
    sections: [
      {
        title: "What the module contains",
        points: [
          "Incident, change, request fulfilment, problem, and knowledge.",
          "A self-service portal and service catalog.",
          "A workflow generator, runbooks (password reset, reboot after patch), and business service rules.",
          "Release management, project and program management, time tracking, a risk register, and KPI dashboards.",
          "The Segra story is built on this module. Treat the module as optional. The default story is still the one in the hero: feed and enrich the ITSM you already have.",
        ],
      },
    ],
  },
  {
    slug: "msp",
    kicker: "MSP",
    navLabel: "MSP operations",
    icon: "building",
    hero: VISUALS.integrations,
    badge: "Multi-tenant",
    related: ["discovery", "cmdb", "itam"],
    title: "Multi-tenant operations, with client data kept apart.",
    description: "A central portal, templated client instances, and roll-up reporting. The multi-tenant portal is an Enterprise capability.",
    lede: "MSPs run Virima as a multi-tenant service: full client data segmentation, a central portal, and client instances spun up from a template. On the pricing matrix, the multi-tenant portal is Enterprise only.",
    sections: [
      {
        title: "What the portal is for",
        points: [
          "Roll-up reports and dashboards across clients.",
          "SSO, monitoring, and help-desk integrations.",
          "White-labeling.",
          "Project-based pricing, monthly billing for hosted services, and a low start-up cost — as Virima describes the motion.",
          "Offers Virima names: discovery, CMDB, or ITAM as a service; managed IT and help desk; third-party maintenance; asset disposition; and post-merger work.",
        ],
      },
    ],
  },
];

export function getPlatformTopic(slug: string) {
  return PLATFORM_TOPICS.find((item) => item.slug === slug);
}
