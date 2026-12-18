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
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-sm leading-relaxed text-[#D5DEE8] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Virima Inc. All rights Reserved</p>
          <p>SOC 2 Type 2 · ISO/IEC 27001:2022 · ISO/IEC 27017:2015</p>
        </div>
      </div>
    </footer>
  );
}
