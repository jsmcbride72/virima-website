import { Link } from "react-router-dom";
import { EMA_QUOTE } from "../content";

function Stars({ value }: { value: number }) {
  return (
    <span className="relative inline-block align-middle" aria-hidden="true">
      <span className="flex gap-0.5 text-ink-100">
        {Array.from({ length: 5 }, (_, index) => (
          <Star key={index} />
        ))}
      </span>
      <span className="absolute left-0 top-0 h-full overflow-hidden" style={{ width: `${(value / 5) * 100}%` }}>
        <span className="flex w-max gap-0.5 text-amber-600">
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
    <svg viewBox="0 0 20 20" className="h-4 w-4">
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
      <div className="mx-auto grid max-w-6xl sm:grid-cols-2 lg:grid-cols-4">
        <div className="border-b border-line px-4 py-4 sm:border-r lg:border-b-0">
          <p className="kicker">Customer proof</p>
          <ul className="mt-3 space-y-1">
            <li className="text-lg font-semibold tracking-tight text-ink-950">The Bancorp</li>
            <li className="whitespace-nowrap text-lg font-semibold tracking-wide text-ink-950">HEXAGON</li>
          </ul>
          <Link to="/customers" className="mt-2 inline-block text-sm font-semibold text-pine">
            Stories and reviews
          </Link>
        </div>
        <div className="border-b border-line px-4 py-4 lg:border-b-0 lg:border-r">
          <p className="kicker">Analyst</p>
          <blockquote className="mt-3 text-sm leading-relaxed text-ink-900">“{EMA_QUOTE.split(" — ")[0]}.”</blockquote>
          <p className="mt-2 text-xs font-medium text-ink-500">EMA Product Brief</p>
        </div>
        <div className="border-b border-line px-4 py-4 sm:border-r lg:border-b-0">
          <p className="kicker">Reviews</p>
          <div className="mt-3 space-y-2">
            <p className="flex items-center gap-2">
              <span className="text-2xl font-semibold tracking-tight">4.6</span>
              <span className="text-sm">
                <span className="sr-only">out of 5 on </span>
                <Stars value={4.6} />
                <span className="mt-0.5 block font-medium text-ink-500">Capterra</span>
              </span>
            </p>
            <p className="flex items-center gap-2">
              <span className="text-2xl font-semibold tracking-tight">4.5</span>
              <span className="text-sm">
                <span className="sr-only">out of 5 on </span>
                <Stars value={4.5} />
                <span className="mt-0.5 block font-medium text-ink-500">Gartner Peer Insights</span>
              </span>
            </p>
          </div>
        </div>
        <div className="px-4 py-4">
          <p className="kicker">Security</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <p className="font-semibold text-ink-950">SOC 2 Type 2</p>
              <p className="text-ink-500">Audited controls</p>
            </li>
            <li>
              <p className="font-semibold text-ink-950">ISO/IEC 27001:2022</p>
              <p className="text-ink-500">Information security</p>
            </li>
            <li>
              <p className="font-semibold text-ink-950">ISO/IEC 27017:2015</p>
              <p className="text-ink-500">Cloud security controls</p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
