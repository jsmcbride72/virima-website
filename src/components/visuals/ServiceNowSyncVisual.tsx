import { useState } from "react";
import { SelectMark, TapHint } from "../affordance";
import { cx } from "../../lib/cx";

const STEPS = [
  {
    title: "Discover & Normalize",
    body: "140+ probes, credentialed agentless scans, lightweight agents, and cloud APIs land in one CI shape. Every attribute keeps its source.",
  },
  {
    title: "Reconcile & Health Check",
    body: "Authority rules pick a winner per attribute. Duplicates drop. Completeness, freshness, and consistency are scored before a record is allowed to sync.",
  },
  {
    title: "Sync via Service Graph / IRE",
    body: "Pick a blueprint, map it to ServiceNow tables — including custom objects — and let Service Graph / IRE correlators stop duplicates. No admin agent. Zero custom code.",
  },
  {
    title: "Surface ViVID™ Maps inside ServiceNow",
    body: "In-record actions open the ViVID™ map from the CI. Incidents, changes, and ownership stay on the ServiceNow record. ServiceNow keeps the workflow.",
  },
] as const;

export function ServiceNowSyncVisual() {
  const [step, setStep] = useState(0);
  const active = STEPS[step];

  return (
    <div className="min-w-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b border-line px-4 py-3">
        <p className="font-mono text-sm font-semibold uppercase tracking-[0.12em] text-pine">ServiceNow sync</p>
        <div className="flex flex-wrap items-center justify-end gap-2">
          <TapHint>Tap a step</TapHint>
          <p className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-slate-200/80 bg-[#F6F8FB] px-3 py-1 text-sm font-semibold text-ink-950">
            <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" aria-hidden="true" />
            No admin agent · Zero custom code
          </p>
        </div>
      </div>
      <div className="p-3 sm:p-4">
        <div className="relative">
          <div className="pointer-events-none absolute left-[12%] right-[12%] top-[2.15rem] hidden h-px bg-line lg:block" aria-hidden="true" />
          <div className="pointer-events-none absolute left-[12%] top-[2.15rem] hidden h-px bg-[#10B981] lg:block" style={{ width: `${(step / 3) * 76}%` }} aria-hidden="true" />
          <ol className="relative grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((item, index) => {
              const on = index === step;
              return (
                <li key={item.title}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => setStep(index)}
                    className={cx("group tap-tile flex h-full min-h-11 w-full flex-col rounded-xl px-3 py-3", on && "tap-tile-on")}
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span
                        className={cx(
                          "grid h-11 w-11 place-items-center rounded-full font-mono text-sm font-semibold",
                          on ? "bg-[#15803D] text-white" : "bg-[#F6F8FB] text-ink-700",
                        )}
                      >
                        0{index + 1}
                      </span>
                      <SelectMark active={on} />
                    </span>
                    <StepIcon index={index} />
                    <span className="mt-2 text-base font-semibold leading-snug text-ink-950">{item.title}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
        <div className="mt-3 rounded-xl border border-slate-200/80 bg-[#F6F8FB] p-4" aria-live="polite">
          <p className="font-mono text-sm uppercase tracking-[0.12em] text-pine">Step 0{step + 1}</p>
          <h3 className="mt-1 text-lg font-semibold text-ink-950">{active.title}</h3>
          <p className="mt-2 text-base leading-relaxed text-ink-700">{active.body}</p>
        </div>
      </div>
    </div>
  );
}

function StepIcon({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 64 28" className="mt-3 h-7 w-16 text-[#0B1F3A]" aria-hidden="true">
      {index === 0 ? (
        <>
          <circle cx="14" cy="14" r="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="32" cy="14" r="4" fill="none" stroke="#10B981" strokeWidth="1.5" />
          <circle cx="50" cy="14" r="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M18 14h10M36 14h10" stroke="#10B981" strokeWidth="1.5" />
        </>
      ) : null}
      {index === 1 ? (
        <>
          <rect x="6" y="8" width="16" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <rect x="24" y="8" width="16" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M46 14.5 l4 4 8-9" fill="none" stroke="#10B981" strokeWidth="1.8" strokeLinecap="round" />
        </>
      ) : null}
      {index === 2 ? (
        <>
          <rect x="4" y="7" width="18" height="14" rx="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <rect x="42" y="7" width="18" height="14" rx="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M24 11h16M40 17H24" fill="none" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M37 8.5 40 11l-3 2.5M27 14.5 24 17l3 2.5" fill="none" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : null}
      {index === 3 ? (
        <>
          <rect x="18" y="4" width="28" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="27" cy="13" r="2" fill="#10B981" />
          <circle cx="37" cy="10" r="2" fill="currentColor" />
          <circle cx="39" cy="16" r="2" fill="currentColor" />
          <path d="M29 13h6M37 12l1.5 2.5" stroke="#10B981" strokeWidth="1.2" />
        </>
      ) : null}
    </svg>
  );
}
