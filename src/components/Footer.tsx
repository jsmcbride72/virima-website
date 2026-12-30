import {
  ABOUT_URL,
  COMPARE_BMC_URL,
  COMPARE_FADDOM_URL,
  COMPARE_LANSWEAPER_URL,
  COMPARE_SNOW_URL,
  COMPARE_URL,
  CONTACT_URL,
  FAQS_URL,
  LOGIN_URL,
  PARTNERS_URL,
  PARTNER_PORTAL_URL,
  PRIVACY_URL,
  RESOURCES_URL,
  REVIEWS_URL,
  SUPPORT_URL,
  USE_CASES_URL,
  WHITEPAPERS_URL,
  WHY_URL,
} from "../data/live";
import { Logo } from "./Logo";
import { SiteLink } from "./SiteLink";

const columns = [
  {
    title: "Features",
    links: [
      { to: "/trusted-runtime-truth", label: "Trusted Runtime Truth" },
      { to: "/platform/discovery", label: "IT Discovery" },
      { to: "/platform/cmdb", label: "CMDB" },
      { to: "/platform/vivid", label: "ViVID™ Service Mapping" },
      { to: "/platform/itam", label: "IT Asset Management" },
      { to: "/platform/itom", label: "IT Operations Management" },
      { to: "/platform/security", label: "Cybersecurity Asset Management" },
      { to: "/platform/itsm", label: "ITSM module" },
      { to: "/platform/msp", label: "MSP operations" },
    ],
  },
  {
    title: "Quick Links",
    links: [
      { to: "/", label: "Home" },
      { to: "/pricing-plans", label: "Pricing" },
      { to: "/integrations/all-integrations", label: "Integrations" },
      { href: USE_CASES_URL, label: "Solutions" },
      { href: WHY_URL, label: "Why Virima" },
      { href: FAQS_URL, label: "FAQs" },
    ],
  },
  {
    title: "Compare",
    links: [
      { href: COMPARE_URL, label: "All comparisons" },
      { href: COMPARE_SNOW_URL, label: "Virima vs Device42 vs ServiceNow" },
      { href: COMPARE_BMC_URL, label: "Virima vs Device42 vs BMC" },
      { href: COMPARE_LANSWEAPER_URL, label: "Virima vs Lansweeper" },
      { href: COMPARE_FADDOM_URL, label: "Virima vs Faddom" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: RESOURCES_URL, label: "Resource library" },
      { href: WHITEPAPERS_URL, label: "Whitepapers" },
      { href: ABOUT_URL, label: "About us" },
      { href: REVIEWS_URL, label: "Customers" },
      { href: PARTNERS_URL, label: "Partners" },
      { href: CONTACT_URL, label: "Contact Us" },
    ],
  },
] as const;

const BADGES = [
  { src: "/assets/logos/badges/footer-aws.png", alt: "AWS" },
  { src: "/assets/logos/badges/footer-aicpa.png", alt: "AICPA SOC" },
  { src: "/assets/logos/badges/footer-iso-27001.png", alt: "ISO 27001" },
  { src: "/assets/logos/badges/footer-iso-27017.png", alt: "ISO 27017" },
] as const;

export function Footer() {
  return (
    <footer className="dark-surface bg-ink-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <Logo tone="light" />
          <p className="mt-4 text-base leading-relaxed text-[#E6E7E9]">
            Trusted Runtime Truth for agentic IT. Discovery, CMDB, and ViVID™ service mapping in one platform.
          </p>
          <ul className="mt-4">
            <li>
              <a href={LOGIN_URL} target="_blank" rel="noopener noreferrer" className="nav-link nav-link-light inline-flex min-h-11 items-center text-base text-[#E6E7E9] hover:text-white md:min-h-0 md:text-sm">
                Customer Sign-In
              </a>
            </li>
            <li>
              <a href={SUPPORT_URL} target="_blank" rel="noopener noreferrer" className="nav-link nav-link-light inline-flex min-h-11 items-center text-base text-[#E6E7E9] hover:text-white md:min-h-0 md:text-sm">
                Support
              </a>
            </li>
            <li>
              <a href={PARTNER_PORTAL_URL} target="_blank" rel="noopener noreferrer" className="nav-link nav-link-light inline-flex min-h-11 items-center text-base text-[#E6E7E9] hover:text-white md:min-h-0 md:text-sm">
                Partner Portal
              </a>
            </li>
            <li>
              <a href={PRIVACY_URL} target="_blank" rel="noopener noreferrer" className="nav-link nav-link-light inline-flex min-h-11 items-center text-base text-[#E6E7E9] hover:text-white md:min-h-0 md:text-sm">
                Privacy Policy
              </a>
            </li>
          </ul>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <p className="font-mono text-sm font-semibold uppercase tracking-[0.12em] text-mint">{column.title}</p>
            <ul className="mt-2">
              {column.links.map((link) => (
                <li key={link.label}>
                  <SiteLink
                    to={"to" in link ? link.to : undefined}
                    href={"href" in link ? link.href : undefined}
                    className="nav-link nav-link-light inline-flex min-h-11 w-full items-center text-base text-[#E6E7E9] hover:text-white md:min-h-0 md:text-sm"
                  >
                    {link.label}
                  </SiteLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 text-sm leading-relaxed text-[#D5DEE8] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Virima Inc. All rights Reserved</p>
          <ul className="flex items-center gap-2" aria-label="Security and cloud badges">
            {BADGES.map((badge) => (
              <li key={badge.src} className="logo-keep flex h-14 w-14 items-center justify-center rounded-lg bg-white p-1">
                <img src={badge.src} alt={badge.alt} className="max-h-12 max-w-12 object-contain" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
