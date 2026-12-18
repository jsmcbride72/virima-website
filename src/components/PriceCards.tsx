import { Link } from "react-router-dom";
import { BUSINESS_PRO_POINTS, ENTERPRISE_POINTS } from "../content";
import { CheckIcon } from "./Icons";

export function PriceCards({ compact = false }: { compact?: boolean }) {
  const pro = compact ? BUSINESS_PRO_POINTS.slice(0, 4) : BUSINESS_PRO_POINTS;
  const enterprise = compact ? ENTERPRISE_POINTS.slice(0, 4) : ENTERPRISE_POINTS;

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <article className="rise-card flex flex-col rounded-3xl border-2 border-pine bg-white p-6 shadow-card">
        <p className="kicker">Business Pro</p>
        <p className="mt-3 text-sm text-ink-500">Small and midsize estates</p>
        <p className="mt-2 flex items-end gap-1">
          <span className="text-5xl font-semibold tracking-tight">$395</span>
          <span className="mb-1 text-lg font-medium text-ink-500">/mo</span>
        </p>
        <p className="mt-1 text-sm font-medium text-ink-700">$4,740/yr · up to 2,000 assets included</p>
        <ul className="mt-5 space-y-2 text-sm">
          {pro.map((point) => (
            <li key={point} className="flex gap-2">
              <CheckIcon className="rise-mark mt-0.5 h-4 w-4 shrink-0 text-pine" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
        <Link to="/free-trial" className="btn-primary mt-6 w-full">
          See your first map
        </Link>
      </article>
      <article className="card rise-card flex flex-col p-6">
        <p className="kicker">Enterprise</p>
        <p className="mt-3 text-sm text-ink-500">Large estates and private hosting</p>
        <p className="mt-2 text-5xl font-semibold tracking-tight">Custom</p>
        <p className="mt-1 text-sm font-medium text-ink-700">Scoped to your asset count</p>
        <ul className="mt-5 space-y-2 text-sm">
          {enterprise.map((point) => (
            <li key={point} className="flex gap-2">
              <CheckIcon className="rise-mark mt-0.5 h-4 w-4 shrink-0 text-pine" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
        <Link to="/demo?focus=pricing" className="btn-line mt-6 w-full">
          Request a quote
        </Link>
      </article>
    </div>
  );
}
