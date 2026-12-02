import { Link } from "react-router-dom";
import { LOGIN_URL, PARTNER_PORTAL_URL, SUPPORT_URL } from "../data/nav";
import { Logo } from "./Logo";

const columns = [
  {
    title: "Platform",
    links: [
      { to: "/platform", label: "Overview" },
      { to: "/platform/discovery", label: "Discovery" },
      { to: "/platform/cmdb", label: "CMDB" },
      { to: "/platform/vivid", label: "ViVID service maps" },
      { to: "/platform/itam", label: "ITAM" },
      { to: "/trusted-runtime-truth", label: "Trusted Runtime Truth" },
    ],
  },
  {
    title: "Use cases",
    links: [
      { to: "/use-cases", label: "All use cases" },
      { to: "/use-cases/incident-response", label: "Incident response" },
      { to: "/use-cases/change-management", label: "Change" },
      { to: "/use-cases/audit-readiness", label: "Audit readiness" },
      { to: "/use-cases/mergers-acquisitions", label: "Mergers" },
    ],
  },
  {
    title: "Compare",
    links: [
      { to: "/compare", label: "All comparisons" },
      { to: "/compare/device42-servicenow", label: "Device42 + ServiceNow" },
      { to: "/compare/device42-bmc", label: "Device42 + BMC" },
      { to: "/compare/lansweeper", label: "Lansweeper" },
      { to: "/compare/faddom", label: "Faddom" },
    ],
  },
  {
    title: "Resources",
    links: [
      { to: "/resources", label: "Library" },
      { to: "/resources#whitepapers", label: "Whitepapers" },
      { to: "/resources#faqs", label: "FAQs" },
      { to: "/maturity", label: "CMDB maturity" },
      { to: "/pricing", label: "Pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { to: "/company", label: "Why Virima" },
      { to: "/customers", label: "Customers" },
      { to: "/partners", label: "Partners" },
      { to: "/contact", label: "Contact" },
      { to: "/free-trial", label: "See your first map" },
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="dark-surface bg-ink-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-6">
        <div>
          <Logo tone="light" />
          <p className="mt-4 text-sm leading-relaxed text-white/75">
            Trusted Runtime Truth for agentic IT. Discovery, CMDB, and ViVID™ service mapping in one platform.
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href={LOGIN_URL} className="text-white/80 hover:text-white">
                Log in
              </a>
            </li>
            <li>
              <a href={SUPPORT_URL} className="text-white/80 hover:text-white">
                Support
              </a>
            </li>
            <li>
              <a href={PARTNER_PORTAL_URL} className="text-white/80 hover:text-white">
                Partner portal
              </a>
            </li>
            <li>
              <a href="https://virima.com/privacy-policy" className="text-white/80 hover:text-white">
                Privacy policy
              </a>
            </li>
          </ul>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-mint">{column.title}</p>
            <ul className="mt-3 space-y-2">
              {column.links.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-white/80 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-xs leading-relaxed text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Virima. SOC 2 Type 2 · ISO/IEC 27001:2022 · ISO/IEC 27017:2015.</p>
          <p>ViVID and Trusted Runtime Truth are Virima product names. No per-module fees.</p>
        </div>
      </div>
    </footer>
  );
}
