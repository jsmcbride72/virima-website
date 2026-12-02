import { useState } from "react";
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
          <h3 className="text-sm font-semibold text-ink-950">Stale CMDB & blind changes</h3>
          <span className="shrink-0 rounded-full bg-ink-100 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-500">
            118d old
          </span>
        </header>
        <div className="map-grid px-3 py-4 sm:px-4">
          <svg viewBox="0 0 360 148" className="h-auto w-full" aria-hidden="true">
            <path d="M108 78 C124 78 128 46 140 40" fill="none" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 4" />
            <path d="M214 44 C236 58 236 86 250 98" fill="none" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 4" />
            <circle cx="186" cy="70" r="11" fill="#fff" stroke="#E2E8EF" />
            <text x="186" y="74" textAnchor="middle" fontSize="12" fontWeight="700" fill="#94A3B8">
              ?
            </text>
            <GraphNode x={12} y={58} label="app-srv-03" tone="stale" />
            <GraphNode x={134} y={16} label="payments" tone="stale" />
            <GraphNode x={250} y={86} label="db-core" tone="stale" />
          </svg>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="rounded-full border border-dashed border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-ink-500">
              Owner · unknown
            </span>
            <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800">
              Outage risk · unflagged
            </span>
          </div>
        </div>
      </article>

      <article className="overflow-hidden rounded-2xl border border-[#16A34A]/35 bg-white shadow-card">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
          <h3 className="text-sm font-semibold text-ink-950">Trusted Runtime Truth</h3>
          <div className="flex rounded-full border border-line bg-[#F6F8FB] p-0.5" role="group" aria-label="Who runs the pre-change check">
            {(Object.keys(AUDIENCE) as Array<keyof typeof AUDIENCE>).map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={who === key}
                onClick={() => setWho(key)}
                className={cx(
                  "rounded-full px-2.5 py-1 text-[11px] font-semibold",
                  who === key ? "bg-white text-ink-950 shadow-sm" : "text-ink-500",
                )}
              >
                {AUDIENCE[key].label}
              </button>
            ))}
          </div>
        </header>
        <div className="map-grid px-3 py-4 sm:px-4">
          <svg viewBox="0 0 360 148" className="h-auto w-full" aria-hidden="true">
            <path d="M108 74 C128 74 128 36 134 32" fill="none" stroke="#10B981" strokeWidth="2" />
            <path d="M226 32 C248 40 248 78 250 86" fill="none" stroke="#10B981" strokeWidth="2" />
            <circle cx="186" cy="62" r="11" fill="#16A34A" />
            <path d="M181 62.5 l3.2 3.2 6-6.4" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <GraphNode x={12} y={58} label="app-srv-03" tone="navy" />
            <GraphNode x={134} y={16} label="payments" tone="live" />
            <GraphNode x={250} y={86} label="db-core" tone="live" />
          </svg>
          <div className="mt-3 flex flex-wrap gap-2" aria-live="polite">
            <span className="rounded-full border border-[#16A34A]/30 bg-[#E8F8EE] px-2.5 py-1 text-xs font-semibold text-[#116B34]">
              Owner · Lending · verified
            </span>
            <span className="rounded-full border border-slate-200/80 bg-white px-2.5 py-1 text-xs font-semibold text-ink-950">
              {audience.pill}
            </span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-ink-700">{audience.body}</p>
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
      <rect x={x} y={y} width="96" height="32" rx="8" fill={fill} stroke={stroke} strokeWidth="1.5" />
      <text x={x + 48} y={y + 20} textAnchor="middle" fontSize="11" fontWeight="650" fill={text} fontFamily="inherit">
        {label}
      </text>
    </g>
  );
}
