export type ComparisonRow = {
  feature: string;
  tip?: string;
  pro: string;
  proTip?: string;
  enterprise: string;
  enterpriseTip?: string;
};

export type ComparisonGroup = {
  id: string;
  label: string;
  rows: ComparisonRow[];
};

const yes = "yes";

export const COMPARISON: ComparisonGroup[] = [
  {
    id: "discovery",
    label: "Discovery",
    rows: [
      { feature: "IT Discovery", pro: yes, enterprise: yes },
      { feature: "Cloud Discovery", pro: yes, enterprise: yes },
      {
        feature: "Work from Anywhere (hosted discovery app)",
        pro: "Add-on",
        enterprise: "1 included, additional billed",
      },
      { feature: "Warranty Collection", pro: yes, enterprise: yes },
      { feature: "Agentless IT Discovery", pro: yes, enterprise: yes },
      { feature: "Agent-based (Windows, Mac, Linux)", pro: yes, enterprise: yes },
      { feature: "Discovery Connectors", pro: yes, enterprise: yes },
      { feature: "Discovery App Installations", pro: "3", enterprise: "Unlimited" },
    ],
  },
  {
    id: "cmdb",
    label: "CMDB",
    rows: [
      { feature: "CMDB (Designed under the ITIL® framework)", pro: yes, enterprise: yes },
      { feature: "1,000+ asset types out-of-the-box (customizable)", pro: yes, enterprise: yes },
      { feature: "Normalization (Business Rules)", pro: yes, enterprise: yes },
      { feature: "Overviews & Pages", pro: yes, enterprise: yes },
      { feature: "Saved Filters", pro: yes, enterprise: yes },
      { feature: "Customize (properties, asset type, relationships, statuses)", pro: yes, enterprise: yes },
      { feature: "De-Duplication", pro: yes, enterprise: yes },
      { feature: "Attachments", pro: "Unlimited", enterprise: "Unlimited" },
      { feature: "Federation (multi-installation consolidation)", pro: "Unlimited", enterprise: "Unlimited" },
    ],
  },
  {
    id: "vivid-maps",
    label: "ViVID™ Service Maps",
    rows: [
      { feature: "Business Service Mapping", pro: yes, enterprise: yes },
      { feature: "Application Dependency Mapping", pro: yes, enterprise: yes },
      { feature: "Communication View", pro: yes, enterprise: yes },
      { feature: "Cloud Relationships", pro: yes, enterprise: yes },
      { feature: "Network Device Dependencies", pro: yes, enterprise: yes },
      { feature: "Service Topology View", pro: yes, enterprise: yes },
    ],
  },
  {
    id: "vivid-insights",
    label: "ViVID™ Insights",
    rows: [
      { feature: "Blast Radius", pro: yes, enterprise: yes },
      {
        feature: "CI Incident & Changes",
        tip: "Requires ITSM Integration",
        pro: yes,
        enterprise: yes,
      },
      {
        feature: "Vulnerabilities",
        tip: "NIST NVD and VulnCheck Lookup",
        pro: yes,
        enterprise: yes,
      },
      { feature: "Host down", pro: yes, enterprise: yes },
      { feature: "Impacted CIs", pro: yes, enterprise: yes },
    ],
  },
  {
    id: "itam",
    label: "ITAM",
    rows: [
      { feature: "Hardware asset management", pro: yes, enterprise: yes },
      { feature: "Software asset management", pro: yes, enterprise: yes },
      { feature: "Certificate Management", pro: yes, enterprise: yes },
      { feature: "Software usage metering", pro: yes, enterprise: yes },
      { feature: "License management", pro: yes, enterprise: yes },
      { feature: "Contract management", pro: yes, enterprise: yes },
      { feature: "IT Finance management", pro: yes, enterprise: yes },
      { feature: "Inventory management", pro: yes, enterprise: yes },
      { feature: "Vendor management", pro: yes, enterprise: yes },
      { feature: "Stockroom", pro: yes, enterprise: yes },
    ],
  },
  {
    id: "reporting",
    label: "Reporting",
    rows: [
      { feature: "Dashboards", pro: yes, enterprise: yes },
      { feature: "Report Builder", pro: yes, enterprise: yes },
      { feature: "Report Library", pro: yes, enterprise: yes },
      { feature: "Share and export", pro: yes, enterprise: yes },
    ],
  },
  {
    id: "workflows",
    label: "Workflows & Automation",
    rows: [
      { feature: "Runbooks (event-triggered automation, CMDB-aware, no-code)", pro: yes, enterprise: yes },
      { feature: "Business Rules (data-level conditional logic)", pro: yes, enterprise: yes },
    ],
  },
  {
    id: "integrations",
    label: "Integrations & API",
    rows: [
      { feature: "3rd Party ITSM Integration (bi-directional)", pro: yes, enterprise: yes },
      { feature: "Full REST API Access", pro: yes, enterprise: yes },
      { feature: "Bulk Export", pro: yes, enterprise: yes },
    ],
  },
  {
    id: "admin",
    label: "Admin & Security",
    rows: [
      { feature: "Single Sign-On (SSO)", pro: yes, enterprise: yes },
      { feature: "Advanced Permissions", pro: yes, enterprise: yes },
      { feature: "MFA", pro: yes, enterprise: yes },
      { feature: "Site Branding", pro: yes, enterprise: yes },
      { feature: "Multi-Tenant Portal", pro: "no", enterprise: yes },
      { feature: "Private Hosting / On-Prem", pro: "no", enterprise: "Available" },
      { feature: "Dedicated Hosted Environment", pro: "no", enterprise: "Available" },
    ],
  },
  {
    id: "onboarding",
    label: "Onboarding & Support",
    rows: [
      { feature: "Technical Support Tier", pro: "Standard", enterprise: "Premium" },
      { feature: "99.999% availability commitment", pro: yes, enterprise: yes },
      { feature: "In-app Support", pro: yes, enterprise: yes },
      { feature: "Feature Request", pro: yes, enterprise: yes },
      { feature: "Dedicated Implementation Success Manager", pro: "no", enterprise: yes },
      {
        feature: "Onboarding support",
        pro: yes,
        proTip: "3 hrs professional consultation; additional packs available",
        enterprise: yes,
        enterpriseTip: "Custom quote",
      },
      { feature: "Assistance for Global Deployments", pro: "no", enterprise: yes },
      { feature: "White Glove Concierge Service", pro: "no", enterprise: "Add-on" },
    ],
  },
];

export const COMPARISON_TABS = ["All", ...COMPARISON.map((group) => group.label)] as const;
