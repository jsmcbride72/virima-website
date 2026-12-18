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
      { label: "Trusted Runtime Truth", to: "/trusted-runtime-truth", note: "Realtime context for agentic IT" },
      { label: "Platform overview", to: "/platform" },
      { label: "IT Discovery", to: "/platform/discovery", note: "Agent, agentless, API" },
      { label: "CMDB", to: "/platform/cmdb", note: "Health, lifecycle, federation" },
      { label: "ViVID™ Service Mapping", to: "/platform/vivid", note: "Six views and overlays" },
      { label: "ITAM", to: "/platform/itam" },
      { label: "ITOM", to: "/platform/itom" },
      { label: "Cybersecurity assets", to: "/platform/security", note: "NIST NVD overlays" },
      { label: "MSP / multi-tenant", to: "/platform/msp" },
    ],
  },
  {
    label: "Solutions",
    to: "/use-cases",
    children: [
      { label: "All solutions", to: "/use-cases" },
      { label: "Resolve Incidents Faster", to: "/use-cases/incident-response" },
      { label: "Ensure Service Availability", to: "/use-cases/service-availability" },
      { label: "Manage Change Confidently", to: "/use-cases/change-management" },
      { label: "Migrate Apps & Data Centers", to: "/use-cases/migrations" },
      { label: "Manage Cloud Environments", to: "/use-cases/cloud" },
      { label: "Stay Audit-Ready", to: "/use-cases/audit-readiness" },
      { label: "Manage Configurations", to: "/use-cases/configuration-management" },
      { label: "Build a CMDB", to: "/use-cases/build-a-cmdb" },
      { label: "Mergers & acquisitions", to: "/use-cases/mergers-acquisitions" },
      { label: "IT asset discovery", to: "/use-cases/it-asset-discovery" },
    ],
  },
  { label: "Integrations", to: "/integrations/all-integrations" },
  {
    label: "Compare",
    to: "/compare",
    children: [
      { label: "All comparisons", to: "/compare" },
      { label: "Virima vs Device42 vs ServiceNow", to: "/compare/device42-servicenow" },
      { label: "Virima vs Device42 vs BMC", to: "/compare/device42-bmc" },
      { label: "Virima vs Lansweeper", to: "/compare/lansweeper" },
      { label: "Virima vs Faddom", to: "/compare/faddom" },
    ],
  },
  { label: "Pricing", to: "/pricing-plans" },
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
      { label: "Customers", to: "/customers" },
      { label: "Partners", to: "/partners" },
      { label: "Contact", to: "/contact" },
    ],
  },
];

export const LOGIN_URL = "https://login.virima.com/www_em/pages/signin/";
export const SUPPORT_URL = "https://support.virima.com/v6/Default.htm";
export const PARTNER_PORTAL_URL = "https://partnerportal.virima.com/";
