import { useState } from "react";
import { SelectMark, TapHint } from "../affordance";
import { cx } from "../../lib/cx";

const METRICS = ["Discovery Depth", "ViVID Visual Mapping", "Time to First Map", "Pricing Transparency"] as const;

type Score = { label: string; fill: number };
type Vendor = { name: string; scores: Score[] };

const VIRIMA: Score[] = [
  { label: "Agent, agentless, API", fill: 96 },
  { label: "Six live views", fill: 98 },
  { label: "~60 minutes", fill: 95 },
  { label: "From $395/mo", fill: 94 },
];

const BOARDS: Record<string, Vendor[]> = {
  "device42-servicenow": [
    { name: "Virima", scores: VIRIMA },
    {
      name: "Device42",
      scores: [
        { label: "Agentless appliance", fill: 74 },
        { label: "No ITSM overlay", fill: 18 },
        { label: "Appliance project", fill: 36 },
        { label: "Custom quote", fill: 34 },
      ],
    },
    {
      name: "ServiceNow",
      scores: [
        { label: "MID Server patterns", fill: 82 },
        { label: "Visibility add-on", fill: 46 },
        { label: "Module setup", fill: 30 },
        { label: "Per module", fill: 24 },
      ],
    },
  ],
  "device42-bmc": [
    { name: "Virima", scores: VIRIMA },
    {
      name: "Device42",
      scores: [
        { label: "Agentless appliance", fill: 74 },
        { label: "No ITSM overlay", fill: 18 },
        { label: "Appliance project", fill: 36 },
        { label: "Custom quote", fill: 34 },
      ],
    },
    {
      name: "BMC Discovery",
      scores: [
        { label: "Robust, heavy setup", fill: 76 },
        { label: "No ViVID", fill: 16 },
        { label: "Long implementation", fill: 22 },
        { label: "Enterprise quote", fill: 18 },
      ],
    },
  ],
  lansweeper: [
    { name: "Virima", scores: VIRIMA },
    {
      name: "Lansweeper",
      scores: [
        { label: "Broad inventory", fill: 84 },
        { label: "Redjack add-on", fill: 22 },
        { label: "No service map", fill: 12 },
        { label: "Not covered here", fill: 46 },
      ],
    },
  ],
  faddom: [
    { name: "Virima", scores: VIRIMA },
    {
      name: "Faddom",
      scores: [
        { label: "Traffic-led, no agents", fill: 58 },
        { label: "Flows, no CI overlay", fill: 48 },
        { label: "Traffic map only", fill: 52 },
        { label: "Not covered here", fill: 46 },
      ],
    },
  ],
};

export function CompareScorecardVisual({ slug }: { slug: string }) {
  const vendors = BOARDS[slug];
  const [metric, setMetric] = useState(0);
  if (!vendors) return null;

  return (
    <div className="min-w-0">
      <p className="kicker">Scorecard</p>
      <h2 className="mt-1 text-xl font-semibold tracking-tight text-ink-950 sm:text-2xl">Where the products actually separate.</h2>
      <p className="mt-2 max-w-2xl text-base leading-relaxed text-ink-700">
        A relative reading of this comparison. Bar length summarizes that reading. It is not a third-party benchmark.
      </p>
      <div className="mt-5 overflow-hidden rounded-2xl border border-slate-300/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.06)]">
        <div className="flex items-center justify-between gap-3 border-b border-line px-3 py-3 sm:px-4">
          <p className="text-sm font-semibold text-ink-950">Metrics</p>
          <TapHint>Tap a metric</TapHint>
        </div>
        <ul>
          {METRICS.map((name, index) => {
            const on = metric === index;
            return (
              <li key={name} className="border-b border-line last:border-b-0">
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => setMetric(index)}
                  className={cx("group tap-row flex-col gap-3 px-3 py-3 sm:flex-row sm:px-4", on && "tap-row-on")}
                >
                  <span className="flex min-h-11 shrink-0 items-center justify-between gap-3 sm:w-48 sm:pt-1">
                    <span className="text-base font-semibold text-ink-950">{name}</span>
                    <SelectMark active={on} />
                  </span>
                  <span
                    className={cx(
                      "grid min-w-0 flex-1 gap-3",
                      vendors.length > 2 ? "sm:grid-cols-3" : "sm:grid-cols-2",
                    )}
                  >
                    {vendors.map((vendor) => {
                      const score = vendor.scores[index];
                      const virima = vendor.name === "Virima";
                      return (
                        <span key={vendor.name} className="min-w-0 text-left">
                          <span className={cx("block text-base font-semibold", virima ? "text-[#116B34]" : "text-ink-950")}>
                            {vendor.name}
                          </span>
                          <span className="mt-1.5 block h-2 overflow-hidden rounded-full bg-ink-100" aria-hidden="true">
                            <span
                              className={cx("block h-full rounded-full", virima ? "bg-[#15803D]" : "bg-[#0B1F3A]")}
                              style={{ width: `${score.fill}%` }}
                            />
                          </span>
                          <span className="mt-1 block text-[15px] leading-snug text-ink-700">{score.label.replaceAll("-", "\u2011")}</span>
                        </span>
                      );
                    })}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
