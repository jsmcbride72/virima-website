import { Link } from "react-router-dom";
import { LOGIN_URL, PARTNER_PORTAL_URL, SUPPORT_URL } from "../data/nav";
import { Logo } from "./Logo";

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
    ],
  },
  {
    title: "Quick Links",
    links: [
      { to: "/", label: "Home" },
      { to: "/pricing-plans", label: "Pricing" },
      { to: "/integrations/all-integrations", label: "Integrations" },
      { to: "/use-cases", label: "Solutions" },
      { to: "/company#why", label: "Why Virima" },
      { to: "/resources#faqs", label: "FAQs" },
    ],
  },
  {
    title: "Compare",
    links: [
      { to: "/compare", label: "All comparisons" },
      { to: "/compare/device42-servicenow", label: "Virima vs Device42 vs ServiceNow" },
      { to: "/compare/device42-bmc", label: "Virima vs Device42 vs BMC" },
      { to: "/compare/lansweeper", label: "Virima vs Lansweeper" },
      { to: "/compare/faddom", label: "Virima vs Faddom" },
    ],
  },
  {
    title: "Resources",
    links: [
      { to: "/resources", label: "Resource library" },
      { to: "/resources#whitepapers", label: "Whitepapers" },
      { to: "/company", label: "About us" },
      { to: "/customers", label: "Customers" },
      { to: "/partners", label: "Partners" },
      { to: "/contact", label: "Contact Us" },
    ],
  },
] as const;

const BADGES = [
  { src: "/assets/logos/badges/footer-aws.webp", alt: "AWS" },
  { src: "/assets/logos/badges/footer-aicpa.webp", alt: "AICPA SOC" },
  { src: "/assets/logos/badges/footer-iso-27001.webp", alt: "ISO 27001" },
  { src: "/assets/logos/badges/footer-iso-27017.webp", alt: "ISO 27017" },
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
              <a href={LOGIN_URL} className="inline-flex min-h-11 items-center text-base text-[#E6E7E9] hover:text-white md:min-h-0 md:text-sm">
                Customer Sign-In
              </a>
            </li>
            <li>
              <a href={SUPPORT_URL} className="inline-flex min-h-11 items-center text-base text-[#E6E7E9] hover:text-white md:min-h-0 md:text-sm">
                Support
              </a>
            </li>
            <li>
              <a href={PARTNER_PORTAL_URL} className="inline-flex min-h-11 items-center text-base text-[#E6E7E9] hover:text-white md:min-h-0 md:text-sm">
                Partner Portal
              </a>
            </li>
            <li>
              <a href="https://virima.com/privacy-policy" className="inline-flex min-h-11 items-center text-base text-[#E6E7E9] hover:text-white md:min-h-0 md:text-sm">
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
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex min-h-11 w-full items-center text-base text-[#E6E7E9] hover:text-white md:min-h-0 md:text-sm"
                  >
                    {link.label}
                  </Link>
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
              <li key={badge.src} className="flex h-14 w-14 items-center justify-center rounded-lg bg-white p-1">
                <img src={badge.src} alt={badge.alt} className="max-h-12 max-w-12 object-contain" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
