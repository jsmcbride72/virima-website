export type NavLink = { label: string; to: string; note?: string };

export type NavItem = {
  label: string;
  to: string;
  children?: NavLink[];
};

export const NAV: NavItem[] = [
  {
    label: "Platform",
    to: "/platform",
    children: [
      { label: "Platform overview", to: "/platform" },
      { label: "Discovery", to: "/platform/discovery", note: "Agent, agentless, API" },
      { label: "Automated CMDB", to: "/platform/cmdb", note: "Health, lifecycle, federation" },
      { label: "ViVID™ service maps", to: "/platform/vivid", note: "Six views and overlays" },
      { label: "ITAM", to: "/platform/itam" },
      { label: "ITOM", to: "/platform/itom" },
      { label: "Cybersecurity assets", to: "/platform/security", note: "NIST NVD overlays" },
      { label: "MSP / multi-tenant", to: "/platform/msp" },
      { label: "Trusted Runtime Truth", to: "/trusted-runtime-truth" },
    ],
  },
  {
    label: "Use Cases",
    to: "/use-cases",
    children: [
      { label: "All use cases", to: "/use-cases" },
      { label: "Incident response", to: "/use-cases/incident-response" },
      { label: "Service availability", to: "/use-cases/service-availability" },
      { label: "Change management", to: "/use-cases/change-management" },
      { label: "Migrations", to: "/use-cases/migrations" },
      { label: "Cloud environments", to: "/use-cases/cloud" },
      { label: "Audit readiness", to: "/use-cases/audit-readiness" },
      { label: "Configuration management", to: "/use-cases/configuration-management" },
      { label: "Build a CMDB", to: "/use-cases/build-a-cmdb" },
      { label: "Mergers & acquisitions", to: "/use-cases/mergers-acquisitions" },
      { label: "IT asset discovery", to: "/use-cases/it-asset-discovery" },
    ],
  },
  { label: "Integrations", to: "/integrations" },
  {
    label: "Compare",
    to: "/compare",
    children: [
      { label: "All comparisons", to: "/compare" },
      { label: "Device42 + ServiceNow", to: "/compare/device42-servicenow" },
      { label: "Device42 + BMC", to: "/compare/device42-bmc" },
      { label: "Lansweeper", to: "/compare/lansweeper" },
      { label: "Faddom", to: "/compare/faddom" },
    ],
  },
  { label: "Customers", to: "/customers" },
  { label: "Pricing", to: "/pricing" },
  {
    label: "Resources",
    to: "/resources",
    children: [
      { label: "Resource library", to: "/resources" },
      { label: "Whitepapers", to: "/resources#whitepapers" },
      { label: "Learning center", to: "/resources#learning" },
      { label: "FAQs", to: "/resources#faqs" },
      { label: "CMDB maturity", to: "/maturity", note: "6 pillars" },
    ],
  },
  {
    label: "Company",
    to: "/company",
    children: [
      { label: "Why Virima", to: "/company#why" },
      { label: "About", to: "/company#about" },
      { label: "Partners", to: "/partners" },
      { label: "Contact", to: "/contact" },
    ],
  },
];

export const LOGIN_URL = "https://login.virima.com/www_em/pages/signin/";
export const SUPPORT_URL = "https://support.virima.com/v6/Default.htm";
export const PARTNER_PORTAL_URL = "https://partnerportal.virima.com/";
