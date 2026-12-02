import { Link } from "react-router-dom";
import { Logo } from "./Logo";

const columns = [
  {
    title: "Product",
    links: [
      { to: "/platform", label: "Platform" },
      { to: "/pricing", label: "Pricing" },
      { to: "/free-trial", label: "60-minute first map" },
      { to: "/demo", label: "Schedule a demo" },
      { to: "/maturity", label: "CMDB quick-check" },
    ],
  },
  {
    title: "Explore",
    links: [
      { to: "/#solutions", label: "Use cases" },
      { to: "/#integrations", label: "Integrations" },
      { to: "/#how-it-works", label: "How it works" },
      { to: "/#problem", label: "The CMDB problem" },
    ],
  },
  {
    title: "Customers",
    links: [
      { to: "/customers", label: "Stories" },
      { to: "/customers#reviews", label: "Capterra and Gartner" },
      { to: "/customers#ema", label: "EMA product brief" },
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="dark-surface bg-ink-950 text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo tone="light" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/75">
            Trusted Runtime Truth for agentic IT. Discovery, CMDB, and ViVID™ service mapping in one platform.
          </p>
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
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 text-xs leading-relaxed text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Virima. SOC 2 Type 2 · ISO/IEC 27001:2022 · ISO/IEC 27017:2015.</p>
          <p>ViVID and Trusted Runtime Truth are Virima product names.</p>
        </div>
      </div>
    </footer>
  );
}
