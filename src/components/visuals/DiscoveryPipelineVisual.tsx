import { useState } from "react";
import { SelectMark, TapHint } from "../affordance";
import { cx } from "../../lib/cx";

const SOURCES = [
  {
    id: "agentless",
    title: "Agentless",
    detail: "140+ probes",
    ci: "app-srv-03",
    klass: "Linux server",
    seen: "4 min ago",
    attributes: [
      ["OS", "Ubuntu 22.04"],
      ["IP", "10.4.12.18"],
      ["Open ports", "443, 8443"],
      ["Source", "SSH probe"],
      ["Confidence", "Credentialed"],
    ],
  },
  {
    id: "cloud",
    title: "Cloud APIs",
    detail: "AWS & Azure",
    ci: "i-0ab3c91",
    klass: "AWS EC2",
    seen: "1 min ago",
    attributes: [
      ["VPC", "vpc-lending"],
      ["Type", "m6i.large"],
      ["Region", "us-east-1"],
      ["Tag", "service=payments"],
      ["Source", "AWS API"],
    ],
  },
  {
    id: "agent",
    title: "Work-from-Anywhere",
    detail: "Agent",
    ci: "laptop-04",
    klass: "Windows laptop",
    seen: "2 min ago",
    attributes: [
      ["OS", "Windows 11"],
      ["Network", "Off-network"],
      ["Metering", "Office · active"],
      ["Owner", "Lending"],
      ["Source", "Discovery agent"],
    ],
  },
] as const;

export function DiscoveryPipelineVisual() {
  const [active, setActive] = useState<(typeof SOURCES)[number]["id"]>("agentless");
  const source = SOURCES.find((item) => item.id === active) ?? SOURCES[0];

  return (
    <div className="visual-panel min-w-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card">
      <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1 border-b border-line px-4 py-3">
        <div className="min-w-0">
          <p className="font-mono text-sm font-semibold uppercase tracking-[0.12em] text-pine">Discovery pipeline</p>
          <p className="mt-1 text-base text-ink-700">The CI keeps the attributes that source just saw.</p>
        </div>
        <TapHint className="ml-auto pt-0.5">Tap a source</TapHint>
      </div>
      <div className="p-3 sm:p-4">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3" role="group" aria-label="Discovery sources">
          {SOURCES.map((item) => {
            const on = item.id === source.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={on}
                onClick={() => setActive(item.id)}
                className={cx("group tap-tile flex min-h-11 min-w-0 items-start justify-between gap-1 rounded-xl px-2.5 py-2", on && "tap-tile-on")}
              >
                <span className="min-w-0">
                  <span className="block text-[15px] font-semibold leading-snug text-ink-950">{item.title}</span>
                  <span className="mt-0.5 block text-sm leading-snug text-ink-700">{item.detail}</span>
                </span>
                <SelectMark active={on} />
              </button>
            );
          })}
        </div>

        <div className="flex justify-center py-1 sm:hidden" aria-hidden="true">
          <span className="h-4 w-px bg-[#10B981]" />
        </div>
        <svg viewBox="0 0 300 36" preserveAspectRatio="none" className="mt-1 hidden h-8 w-full sm:block" aria-hidden="true">
          <Connector d="M50 0 C50 20, 150 16, 150 36" on={source.id === "agentless"} />
          <Connector d="M150 0 V36" on={source.id === "cloud"} />
          <Connector d="M250 0 C250 20, 150 16, 150 36" on={source.id === "agent"} />
        </svg>

        <div className="rounded-xl border border-line bg-[#F6F8FB] px-3 py-2.5 text-center">
          <p className="font-mono text-sm uppercase tracking-[0.12em] text-ink-700">Virima reconciliation</p>
          <p className="mt-0.5 text-base font-semibold text-ink-950">Authority rules · one CI · source kept</p>
        </div>

        <svg viewBox="0 0 300 20" className="mx-auto h-4 w-16" aria-hidden="true">
          <line x1="150" y1="0" x2="150" y2="20" stroke="#10B981" strokeWidth="2" />
        </svg>

        <div className="rounded-xl border border-slate-200/80 bg-white p-3" aria-live="polite">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="font-mono text-sm uppercase tracking-[0.12em] text-pine">Normalized CI · real time</p>
              <p className="mt-1 truncate text-lg font-semibold tracking-tight text-ink-950">{source.ci}</p>
              <p className="text-base text-ink-700">
                {source.klass} · {source.seen}
              </p>
            </div>
            <span className="mt-1 inline-flex min-h-8 shrink-0 items-center gap-1.5 rounded-full bg-[#E8F8EE] px-2.5 py-1 text-sm font-semibold uppercase tracking-wider text-[#116B34]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#16A34A] opacity-60 motion-reduce:animate-none motion-reduce:opacity-0" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
              </span>
              Live
            </span>
          </div>
          <dl className="mt-3 divide-y divide-line">
            {source.attributes.map(([key, value]) => (
              <div key={key} className="flex items-baseline justify-between gap-3 py-1.5">
                <dt className="font-mono text-sm uppercase tracking-[0.12em] text-ink-700">{key}</dt>
                <dd className="text-right text-base font-medium text-ink-950">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}

function Connector({ d, on }: { d: string; on: boolean }) {
  return (
    <path
      d={d}
      fill="none"
      stroke={on ? "#10B981" : "#E2E8EF"}
      strokeWidth={on ? 2.5 : 1.5}
      vectorEffect="non-scaling-stroke"
      className={on ? "motion-safe:animate-dash" : undefined}
      strokeDasharray={on ? "6 6" : undefined}
    />
  );
}
