import { Link } from "react-router-dom";
import { ArrowUpRight } from "./affordance";

function Stars({ value }: { value: number }) {
  return (
    <span className="relative inline-block align-middle" aria-hidden="true">
      <span className="flex gap-0.5 text-ink-100">
        {Array.from({ length: 5 }, (_, index) => (
          <Star key={index} />
        ))}
      </span>
      <span className="absolute left-0 top-0 h-full overflow-hidden" style={{ width: `${(value / 5) * 100}%` }}>
        <span className="flex w-max gap-0.5 text-amber-500">
          {Array.from({ length: 5 }, (_, index) => (
            <Star key={index} />
          ))}
        </span>
      </span>
    </span>
  );
}

function Star() {
  return (
    <svg viewBox="0 0 20 20" className="h-3.5 w-3.5">
      <path
        fill="currentColor"
        d="M10 1.8 12.4 7l5.6.5-4.3 3.7 1.3 5.5L10 14.8 4.9 16.7 6.2 11.2 1.9 7.5 7.6 7 10 1.8z"
      />
    </svg>
  );
}

export function ProofBar() {
  return (
    <section aria-label="Customer and analyst proof" className="border-y border-line bg-white">
      <div className="mx-auto grid max-w-7xl sm:grid-cols-2 lg:grid-cols-4">
        <div className="border-b border-line px-4 py-4 sm:border-r lg:border-b-0">
          <p className="kicker">Trusted by</p>
          <p className="mt-3 text-sm font-semibold leading-snug text-ink-950">
            The Bancorp <span className="font-normal text-ink-500">·</span> Hexagon{" "}
            <span className="font-normal text-ink-500">·</span> Segra
          </p>
          <Link to="/customers" className="mt-1 inline-flex min-h-11 items-center gap-1 text-base font-semibold text-pine">
            + more
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="border-b border-line px-4 py-4 lg:border-b-0 lg:border-r">
          <p className="kicker">EMA product brief</p>
          <blockquote className="mt-3 text-sm leading-relaxed text-ink-900">
            “Virima uniquely combines machine-driven accuracy with human context.”
          </blockquote>
          <p className="mt-2 text-xs font-medium text-ink-500">EMA Analyst Research</p>
        </div>
        <div className="border-b border-line px-4 py-4 sm:border-r sm:border-b-0 lg:border-b-0">
          <p className="flex items-end gap-2">
            <span className="text-3xl font-semibold tracking-tight text-ink-950">4.6</span>
            <span className="mb-1 text-sm font-medium text-ink-500">/5</span>
          </p>
          <p className="mt-1">
            <span className="sr-only">4.6 out of 5 on Capterra</span>
            <Stars value={4.6} />
          </p>
          <p className="mt-1 text-sm font-medium text-ink-700">Capterra</p>
        </div>
        <div className="px-4 py-4">
          <p className="flex items-end gap-2">
            <span className="text-3xl font-semibold tracking-tight text-ink-950">4.5</span>
            <span className="mb-1 text-sm font-medium text-ink-500">/5</span>
          </p>
          <p className="mt-1">
            <span className="sr-only">4.5 out of 5 on Gartner Peer Insights</span>
            <Stars value={4.5} />
          </p>
          <p className="mt-1 text-sm font-medium text-ink-700">Gartner Peer Insights</p>
        </div>
      </div>
    </section>
  );
}
