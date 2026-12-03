import { useState } from "react";
import { CheckIcon } from "../Icons";
import { cx } from "../../lib/cx";

const AUDIENCE = {
  humans: {
    label: "Humans",
    pill: "Pre-change check · change board",
    body: "The change board sees the payments path, the owner, and the pending change before the window.",
  },
  agents: {
    label: "AI agents",
    pill: "Pre-change check · AI agent",
    body: "An AI agent reads the same radius and the same owner, and holds autonomous execution.",
  },
} as const;

export function StaleVsRuntimeVisual() {
  const [who, setWho] = useState<keyof typeof AUDIENCE>("humans");
  const audience = AUDIENCE[who];

  return (
    <div className="grid gap-3 lg:grid-cols-2">
      <article className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
        <header className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
          <h3 className="text-base font-semibold text-ink-950">Stale CMDB & blind changes</h3>
          <span className="shrink-0 rounded-full bg-ink-100 px-2.5 py-1 font-mono text-sm uppercase tracking-wider text-ink-700">
            118d old
          </span>
        </header>
        <div className="map-grid px-3 py-4 sm:px-4">
          <svg viewBox="0 0 360 168" className="h-auto w-full" aria-hidden="true">
            <path d="M118 92 C136 92 140 52 148 46" fill="none" stroke="#64748B" strokeWidth="1.75" strokeDasharray="4 4" />
            <path d="M230 48 C250 62 250 100 248 112" fill="none" stroke="#64748B" strokeWidth="1.75" strokeDasharray="4 4" />
            <circle cx="186" cy="78" r="13" fill="#fff" stroke="#64748B" />
            <text x="186" y="83" textAnchor="middle" fontSize="16" fontWeight="700" fill="#334155">
              ?
            </text>
            <GraphNode x={8} y={68} label="app-srv-03" tone="stale" />
            <GraphNode x={124} y={18} label="payments" tone="stale" />
            <GraphNode x={236} y={100} label="db-core" tone="stale" />
          </svg>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="rounded-full border border-dashed border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold text-ink-700">
              Owner · unknown
            </span>
            <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-sm font-semibold text-amber-800">
              Outage risk · unflagged
            </span>
          </div>
        </div>
      </article>

      <article className="overflow-hidden rounded-2xl border border-[#16A34A]/35 bg-white shadow-card">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
          <h3 className="text-base font-semibold text-ink-950">Trusted Runtime Truth</h3>
          <div className="flex rounded-full border border-slate-300/80 bg-[#F6F8FB] p-1 shadow-[0_1px_2px_rgba(15,23,42,0.06)]" role="group" aria-label="Who runs the pre-change check">
            {(Object.keys(AUDIENCE) as Array<keyof typeof AUDIENCE>).map((key) => {
              const on = who === key;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setWho(key)}
                  className={cx(
                    "inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full px-3 text-sm font-semibold transition active:scale-[0.985] motion-reduce:active:scale-100",
                    on ? "bg-white text-ink-950 shadow-sm" : "text-ink-700 hover:bg-white/80 hover:text-ink-950",
                  )}
                >
                  {on ? <CheckIcon className="h-3.5 w-3.5 text-[#15803D]" /> : null}
                  {AUDIENCE[key].label}
                </button>
              );
            })}
          </div>
        </header>
        <div className="map-grid px-3 py-4 sm:px-4">
          <svg viewBox="0 0 360 168" className="h-auto w-full" aria-hidden="true">
            <path d="M118 88 C138 88 138 42 140 36" fill="none" stroke="#10B981" strokeWidth="2.25" />
            <path d="M232 36 C252 46 252 96 248 108" fill="none" stroke="#10B981" strokeWidth="2.25" />
            <circle cx="186" cy="70" r="13" fill="#15803D" />
            <path d="M180 70.5 l4 4 8-8" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <GraphNode x={8} y={68} label="app-srv-03" tone="navy" />
            <GraphNode x={124} y={18} label="payments" tone="live" />
            <GraphNode x={236} y={100} label="db-core" tone="live" />
          </svg>
          <div className="mt-3 flex flex-wrap gap-2" aria-live="polite">
            <span className="rounded-full border border-[#16A34A]/30 bg-[#E8F8EE] px-3 py-1.5 text-sm font-semibold text-[#116B34]">
              Owner · Lending · verified
            </span>
            <span className="rounded-full border border-slate-200/80 bg-white px-3 py-1.5 text-sm font-semibold text-ink-950">
              {audience.pill}
            </span>
          </div>
          <p className="mt-3 text-base leading-relaxed text-ink-700">{audience.body}</p>
        </div>
      </article>
    </div>
  );
}

function GraphNode({ x, y, label, tone }: { x: number; y: number; label: string; tone: "stale" | "live" | "navy" }) {
  const fill = tone === "navy" ? "#0B1F3A" : "#FFFFFF";
  const stroke = tone === "stale" ? "#CBD5E1" : tone === "navy" ? "#0B1F3A" : "#16A34A";
  const text = tone === "navy" ? "#FFFFFF" : "#122033";
  return (
    <g>
      <rect x={x} y={y} width="112" height="38" rx="9" fill={fill} stroke={stroke} strokeWidth="1.5" />
      <text x={x + 56} y={y + 24} textAnchor="middle" fontSize="15" fontWeight="650" fill={text} fontFamily="inherit">
        {label}
      </text>
    </g>
  );
}
