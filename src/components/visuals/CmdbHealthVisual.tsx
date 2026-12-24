import { useState } from "react";
import { SelectMark, TapHint } from "../affordance";
import { cx } from "../../lib/cx";

const METERS = [
  {
    id: "completeness",
    label: "Completeness",
    hint: "Required attributes",
    score: 92,
    note: "Owner, service, and the required attributes are filled on this cycle.",
  },
  {
    id: "reconciliation",
    label: "Reconciliation",
    hint: "Duplicate removal",
    score: 88,
    note: "Duplicate CIs are removed. Each attribute keeps the source that won.",
  },
  {
    id: "freshness",
    label: "Freshness",
    hint: "Last successful scan",
    score: 96,
    note: "The last successful scan is inside the policy window.",
  },
] as const;

const STAGES = [
  {
    id: "discovered",
    label: "Discovered",
    ci: "vm-batch-19",
    state: "New",
    detail: "Seen by an SSH probe 6 minutes ago. Not promoted yet. The owner field is still blank.",
  },
  {
    id: "verified",
    label: "Verified",
    ci: "app-srv-03",
    state: "Checked",
    detail: "Authority rules applied. Owner is Lending. OS came from the agent. IP came from the scan.",
  },
  {
    id: "production",
    label: "Production",
    ci: "db-core-01",
    state: "In record",
    detail: "In the system of record. A change can be scored against this CI before the window.",
  },
  {
    id: "retired",
    label: "Retired",
    ci: "vm-old-14",
    state: "Retained",
    detail: "Absent from discovery and flagged retired. Kept for audit. Not deleted.",
  },
] as const;

export function CmdbHealthVisual() {
  const [meterId, setMeterId] = useState<(typeof METERS)[number]["id"]>("completeness");
  const [stageId, setStageId] = useState<(typeof STAGES)[number]["id"]>("verified");
  const meter = METERS.find((item) => item.id === meterId) ?? METERS[0];
  const stage = STAGES.find((item) => item.id === stageId) ?? STAGES[1];

  return (
    <div className="visual-panel min-w-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
        <div>
          <p className="font-mono text-sm font-semibold uppercase tracking-[0.12em] text-pine">CMDB health</p>
          <h3 className="mt-1 text-lg font-semibold text-ink-950">This cycle</h3>
        </div>
        <p className="text-base text-ink-700">Scores refresh when discovery lands.</p>
      </div>
      <div className="grid gap-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="border-b border-line p-4 sm:p-5 lg:border-b-0 lg:border-r">
          <div className="flex items-center gap-4">
            <ScoreDial score={meter.score} label={meter.label} />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-ink-950">{meter.label}</p>
              <p className="text-base text-ink-700">{meter.hint}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-700">{meter.note}</p>
            </div>
          </div>
          <div className="mt-4 flex justify-end">
            <TapHint>Tap a score</TapHint>
          </div>
          <div className="mt-2 space-y-2" role="group" aria-label="Health scores">
            {METERS.map((item) => {
              const on = item.id === meter.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setMeterId(item.id)}
                  className={cx("group tap-tile block w-full min-h-11 rounded-xl px-3 py-2", on && "tap-tile-on")}
                >
                  <span className="flex items-center justify-between gap-3 text-base font-semibold text-ink-950">
                    <span>{item.label}</span>
                    <span className="flex items-center gap-2">
                      <span className="font-mono text-sm text-ink-700">{item.score}</span>
                      <SelectMark active={on} />
                    </span>
                  </span>
                  <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-ink-100" aria-hidden="true">
                    <span className="block h-full rounded-full bg-[#16A34A]" style={{ width: `${item.score}%` }} />
                  </span>
                  <span className="sr-only">
                    {item.label}, {item.hint}, {item.score} out of 100
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        <div className="p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
            <p className="font-mono text-sm font-semibold uppercase tracking-[0.12em] text-ink-700">CI lifecycle</p>
            <TapHint>Tap a stage</TapHint>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label="CI lifecycle stages">
            {STAGES.map((item, index) => {
              const on = item.id === stage.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setStageId(item.id)}
                  className={cx("group tap-tile min-h-11 min-w-0 rounded-xl px-2.5 py-2 pr-7", on && "tap-tile-on")}
                >
                  <SelectMark active={on} className="absolute right-1.5 top-1.5" />
                  <span className="font-mono text-sm text-pine">0{index + 1}</span>
                  <span className="mt-0.5 block text-[15px] font-semibold leading-snug text-ink-950">{item.label}</span>
                </button>
              );
            })}
          </div>
          <div className="mt-3 rounded-xl border border-slate-200/80 bg-[#F6F8FB] p-3" aria-live="polite">
            <div className="flex items-baseline justify-between gap-3">
              <p className="font-mono text-base font-semibold text-ink-950">{stage.ci}</p>
              <p className="text-sm font-semibold uppercase tracking-wider text-pine">{stage.state}</p>
            </div>
            <p className="mt-2 text-base leading-relaxed text-ink-700">{stage.detail}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ScoreDial({ score, label }: { score: number; label: string }) {
  return (
    <div
      className="score-dial grid h-[4.5rem] w-[4.5rem] shrink-0 place-items-center rounded-full"
      style={{ background: `conic-gradient(#16A34A ${score * 3.6}deg, var(--score-track, #E2E8EF) 0deg)` }}
      role="img"
      aria-label={`${label} ${score} out of 100`}
    >
      <div className="score-dial-core grid h-14 w-14 place-items-center rounded-full bg-white">
        <span className="text-lg font-semibold tracking-tight text-ink-950">{score}</span>
      </div>
    </div>
  );
}
