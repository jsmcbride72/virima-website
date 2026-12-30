import {
  ABOUT_URL,
  AUDIT_URL,
  AVAILABILITY_URL,
  BLOGS_URL,
  CAREERS_URL,
  CHANGE_URL,
  CLOUD_URL,
  COMPARE_BMC_URL,
  COMPARE_FADDOM_URL,
  COMPARE_LANSWEAPER_URL,
  COMPARE_SNOW_URL,
  COMPARE_URL,
  CONFIG_URL,
  CONTACT_URL,
  EVENTS_URL,
  FAQS_URL,
  INCIDENTS_URL,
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
  USE_CASES_URL,
  VIDEOS_URL,
  WEBINARS_URL,
  WHITEPAPERS_URL,
  WHY_URL,
} from "./live";
import type { IconName } from "../components/icons";

export type NavLink = {
  label: string;
  note?: string;
  to?: string;
  href?: string;
  icon?: IconName;
  dividerBefore?: boolean;
};

export type NavItem = {
  label: string;
  to?: string;
  href?: string;
  icon?: IconName;
  children?: NavLink[];
};

export const NAV: NavItem[] = [
  {
    label: "Platform",
    to: "/platform",
    icon: "layers",
    children: [
      { label: "Platform overview", to: "/platform", note: "Discovery, CMDB, ViVID, ITAM", icon: "layers" },
      { label: "Trusted Runtime Truth", to: "/trusted-runtime-truth", note: "Realtime context for agentic IT", icon: "truth" },
      { label: "IT Discovery", to: "/platform/discovery", note: "Agent, agentless, API", icon: "radar" },
      { label: "CMDB", to: "/platform/cmdb", note: "Health, lifecycle, federation", icon: "database" },
      { label: "ViVID™ Service Mapping", to: "/platform/vivid", note: "Six views and overlays", icon: "vivid" },
      { label: "ITAM", to: "/platform/itam", note: "Licenses, warranty, contracts", icon: "boxes" },
      { label: "ITOM", to: "/platform/itom", note: "Change, incidents, operations", icon: "activity" },
      { label: "Cybersecurity (CAASM)", to: "/platform/security", note: "NIST NVD on the service", icon: "shield" },
      { label: "ITSM module", to: "/platform/itsm", note: "Optional add-on", icon: "ticket", dividerBefore: true },
    ],
  },
  {
    label: "Solutions",
    href: USE_CASES_URL,
    icon: "layout",
    children: [
      { label: "All solutions", href: USE_CASES_URL, icon: "layout" },
      { label: "Resolve Incidents Faster", href: INCIDENTS_URL, icon: "zap" },
      { label: "Ensure Service Availability", href: AVAILABILITY_URL, icon: "heart-pulse" },
      { label: "Manage Change Confidently", href: CHANGE_URL, icon: "git-branch" },
      { label: "Migrate Apps & Data Centers", href: MIGRATE_URL, icon: "arrow-right-left" },
      { label: "Manage Cloud Environments", href: CLOUD_URL, icon: "cloud" },
      { label: "Stay Audit-Ready", href: AUDIT_URL, icon: "audit" },
      { label: "Manage Configurations", href: CONFIG_URL, icon: "settings" },
      { label: "MSP operations", to: "/platform/msp", note: "Multi-tenant client operations", icon: "building" },
    ],
  },
  { label: "Integrations", to: "/integrations/all-integrations", icon: "cable" },
  {
    label: "Compare",
    href: COMPARE_URL,
    icon: "compare",
    children: [
      { label: "All comparisons", href: COMPARE_URL, icon: "compare" },
      { label: "Virima vs Device42 vs ServiceNow", href: COMPARE_SNOW_URL, icon: "scale" },
      { label: "Virima vs Device42 vs BMC", href: COMPARE_BMC_URL, icon: "scale" },
      { label: "Virima vs Lansweeper", href: COMPARE_LANSWEAPER_URL, icon: "scale" },
      { label: "Virima vs Faddom", href: COMPARE_FADDOM_URL, icon: "scale" },
    ],
  },
  { label: "Pricing", to: "/pricing-plans", icon: "pricing" },
  {
    label: "Resources",
    href: RESOURCES_URL,
    icon: "book-open",
    children: [
      { label: "Resource library", href: RESOURCES_URL, icon: "book-open" },
      { label: "Learning center", href: LEARNING_URL, icon: "graduation-cap" },
      { label: "Thought leadership", href: PERSPECTIVES_URL, icon: "lightbulb" },
      { label: "Blogs", href: BLOGS_URL, icon: "pen" },
      { label: "Whitepapers & data sheets", href: WHITEPAPERS_URL, icon: "file-text" },
      { label: "Reviews", href: REVIEWS_URL, icon: "star" },
      { label: "Events", href: EVENTS_URL, icon: "calendar" },
      { label: "Webinars", href: WEBINARS_URL, icon: "messages" },
      { label: "Videos", href: VIDEOS_URL, icon: "video" },
      { label: "FAQs", href: FAQS_URL, icon: "help" },
      { label: "Release notes", href: RELEASE_NOTES_URL, icon: "note" },
      { label: "CMDB maturity", href: MATURITY_URL, note: "6 pillars", icon: "layers" },
      { label: "Support docs", href: SUPPORT_DOCS_URL, icon: "lifebuoy" },
    ],
  },
  {
    label: "Company",
    href: ABOUT_URL,
    icon: "building",
    children: [
      { label: "Why Virima", href: WHY_URL, icon: "truth" },
      { label: "About us", href: ABOUT_URL, icon: "info" },
      { label: "Leadership", href: LEADERSHIP_URL, icon: "user" },
      { label: "Customers", href: REVIEWS_URL, icon: "users" },
      { label: "Careers", href: CAREERS_URL, icon: "briefcase" },
      { label: "News", href: NEWS_URL, icon: "newspaper" },
      { label: "Contact", href: CONTACT_URL, icon: "mail" },
    ],
  },
  {
    label: "Partners",
    href: PARTNERS_URL,
    icon: "handshake",
    children: [
      { label: "Our Partners", href: PARTNERS_URL, icon: "handshake" },
      { label: "Partner Portal", href: PARTNER_PORTAL_URL, icon: "door-open" },
    ],
  },
];

export { LOGIN_URL, SUPPORT_URL, PARTNER_PORTAL_URL };
