import {
  ABOUT_URL,
  AUDIT_URL,
  AVAILABILITY_URL,
  BLOGS_URL,
  CAREERS_URL,
  CHANGE_URL,
  CLOUD_URL,
  CMDB_URL,
  COMPARE_BMC_URL,
  COMPARE_FADDOM_URL,
  COMPARE_LANSWEAPER_URL,
  COMPARE_SNOW_URL,
  COMPARE_URL,
  CONFIG_URL,
  CONTACT_URL,
  DISCOVERY_URL,
  EVENTS_URL,
  FAQS_URL,
  INCIDENTS_URL,
  ITAM_URL,
  ITOM_URL,
  LEARNING_URL,
  LEADERSHIP_URL,
  LOGIN_URL,
  MATURITY_URL,
  MIGRATE_URL,
  NEWS_URL,
  PARTNERS_URL,
  PARTNER_PORTAL_URL,
  PERSPECTIVES_URL,
  RELEASE_NOTES_URL,
  RESOURCES_URL,
  REVIEWS_URL,
  SUPPORT_DOCS_URL,
  SUPPORT_URL,
  TRT_URL,
  USE_CASES_URL,
  VIDEOS_URL,
  VIVID_URL,
  WEBINARS_URL,
  WHITEPAPERS_URL,
  WHY_URL,
} from "./live";

export type NavLink = {
  label: string;
  note?: string;
  to?: string;
  href?: string;
};

export type NavItem = {
  label: string;
  to?: string;
  href?: string;
  children?: NavLink[];
};

export const NAV: NavItem[] = [
  {
    label: "Platform",
    href: TRT_URL,
    children: [
      { label: "Trusted Runtime Truth", href: TRT_URL, note: "Realtime context for agentic IT" },
      { label: "IT Discovery", href: DISCOVERY_URL, note: "Agent, agentless, API" },
      { label: "CMDB", href: CMDB_URL, note: "Health, lifecycle, federation" },
      { label: "ViVID™ Service Mapping", href: VIVID_URL, note: "Six views and overlays" },
      { label: "ITAM", href: ITAM_URL },
      { label: "ITOM", href: ITOM_URL },
    ],
  },
  {
    label: "Solutions",
    href: USE_CASES_URL,
    children: [
      { label: "All solutions", href: USE_CASES_URL },
      { label: "Resolve Incidents Faster", href: INCIDENTS_URL },
      { label: "Ensure Service Availability", href: AVAILABILITY_URL },
      { label: "Manage Change Confidently", href: CHANGE_URL },
      { label: "Migrate Apps & Data Centers", href: MIGRATE_URL },
      { label: "Manage Cloud Environments", href: CLOUD_URL },
      { label: "Stay Audit-Ready", href: AUDIT_URL },
      { label: "Manage Configurations", href: CONFIG_URL },
    ],
  },
  { label: "Integrations", to: "/integrations/all-integrations" },
  {
    label: "Compare",
    href: COMPARE_URL,
    children: [
      { label: "All comparisons", href: COMPARE_URL },
      { label: "Virima vs Device42 vs ServiceNow", href: COMPARE_SNOW_URL },
      { label: "Virima vs Device42 vs BMC", href: COMPARE_BMC_URL },
      { label: "Virima vs Lansweeper", href: COMPARE_LANSWEAPER_URL },
      { label: "Virima vs Faddom", href: COMPARE_FADDOM_URL },
    ],
  },
  { label: "Pricing", to: "/pricing-plans" },
  {
    label: "Resources",
    href: RESOURCES_URL,
    children: [
      { label: "Resource library", href: RESOURCES_URL },
      { label: "Learning center", href: LEARNING_URL },
      { label: "Thought leadership", href: PERSPECTIVES_URL },
      { label: "Blogs", href: BLOGS_URL },
      { label: "Whitepapers & data sheets", href: WHITEPAPERS_URL },
      { label: "Reviews", href: REVIEWS_URL },
      { label: "Events", href: EVENTS_URL },
      { label: "Webinars", href: WEBINARS_URL },
      { label: "Videos", href: VIDEOS_URL },
      { label: "FAQs", href: FAQS_URL },
      { label: "Release notes", href: RELEASE_NOTES_URL },
      { label: "CMDB maturity", href: MATURITY_URL, note: "6 pillars" },
      { label: "Support docs", href: SUPPORT_DOCS_URL },
    ],
  },
  {
    label: "Company",
    href: ABOUT_URL,
    children: [
      { label: "Why Virima", href: WHY_URL },
      { label: "About us", href: ABOUT_URL },
      { label: "Leadership", href: LEADERSHIP_URL },
      { label: "Customers", href: REVIEWS_URL },
      { label: "Careers", href: CAREERS_URL },
      { label: "News", href: NEWS_URL },
      { label: "Contact", href: CONTACT_URL },
    ],
  },
  {
    label: "Partners",
    href: PARTNERS_URL,
    children: [
      { label: "Our Partners", href: PARTNERS_URL },
      { label: "Partner Portal", href: PARTNER_PORTAL_URL },
    ],
  },
];

export { LOGIN_URL, SUPPORT_URL, PARTNER_PORTAL_URL };
