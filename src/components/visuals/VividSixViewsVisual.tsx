import { useId, useState } from "react";
import { SelectMark, TapHint } from "../affordance";
import { useTheme } from "../theme";
import { useMedia } from "../../lib/useMedia";
import { cx } from "../../lib/cx";

type NodeKey = "lending" | "lb" | "api" | "pay" | "db" | "srv";
type Swatch = "emerald" | "navy" | "amber" | "coral" | "rose" | "slate";
type Overlay = "none" | "blast" | "nvd" | "incident";

type View = {
  id: "infra" | "app" | "business" | "blast" | "nvd" | "incident";
  tab: string;
  title: string;
  summary: string;
  links: Array<[NodeKey, NodeKey]>;
  active: NodeKey[];
  focus?: NodeKey;
  overlay: Overlay;
  legend: Array<{ swatch: Swatch; label: string }>;
};

const NODES: Record<NodeKey, { x: number; y: number; label: string }> = {
  lending: { x: 180, y: 32, label: "Lending" },
  lb: { x: 58, y: 108, label: "lb-edge" },
  api: { x: 180, y: 114, label: "API" },
  pay: { x: 302, y: 108, label: "Payments" },
  db: { x: 112, y: 190, label: "db-core" },
  srv: { x: 250, y: 190, label: "app-srv" },
};

const SWATCH: Record<Swatch, string> = {
  emerald: "bg-[#10B981]",
  navy: "bg-[#0B1F3A]",
  amber: "bg-[#F59E0B]",
  coral: "bg-[#E07A5F]",
  rose: "bg-[#FB7185]",
  slate: "bg-slate-300",
};

const VIEWS: View[] = [
  {
    id: "infra",
    tab: "Infrastructure",
    title: "Infrastructure Topology",
    summary: "The load balancer, the server, and the database under the service. No business layer in this view.",
    links: [
      ["lb", "srv"],
      ["srv", "db"],
      ["lb", "db"],
    ],
    active: ["lb", "srv", "db"],
    overlay: "none",
    legend: [
      { swatch: "navy", label: "Compute and network" },
      { swatch: "emerald", label: "Infrastructure link" },
    ],
  },
  {
    id: "app",
    tab: "Application",
    title: "Application Dependency",
    summary: "lending-api depends on the host, the database, and payments.",
    links: [
      ["api", "srv"],
      ["api", "db"],
      ["api", "pay"],
    ],
    active: ["api", "srv", "db", "pay"],
    focus: "api",
    overlay: "none",
    legend: [
      { swatch: "emerald", label: "Application dependency" },
      { swatch: "navy", label: "Runtime it calls" },
    ],
  },
  {
    id: "business",
    tab: "Business service",
    title: "Business Service",
    summary: "Consumer Lending is named by the team. ViVID draws the dependencies under that definition.",
    links: [
      ["lending", "api"],
      ["api", "pay"],
      ["api", "db"],
    ],
    active: ["lending", "api", "pay", "db"],
    focus: "lending",
    overlay: "none",
    legend: [
      { swatch: "emerald", label: "Business service" },
      { swatch: "navy", label: "Supporting CI" },
    ],
  },
  {
    id: "blast",
    tab: "Blast radius",
    title: "Change Impact / Blast Radius",
    summary: "A change on app-srv-03 reaches the API, Lending, payments, and the database.",
    links: [
      ["srv", "api"],
      ["api", "lending"],
      ["api", "pay"],
      ["srv", "db"],
    ],
    active: ["srv", "api", "lending", "pay", "db"],
    focus: "srv",
    overlay: "blast",
    legend: [
      { swatch: "amber", label: "Pending change" },
      { swatch: "emerald", label: "Inside the radius" },
    ],
  },
  {
    id: "nvd",
    tab: "NIST NVD",
    title: "NIST NVD Vulnerability Overlay",
    summary: "One finding, on the CI it sits on, weighted by the business service above it.",
    links: [
      ["srv", "api"],
      ["api", "lending"],
    ],
    active: ["srv", "api", "lending"],
    focus: "srv",
    overlay: "nvd",
    legend: [
      { swatch: "coral", label: "NVD finding" },
      { swatch: "emerald", label: "Exposed service" },
    ],
  },
  {
    id: "incident",
    tab: "Incidents",
    title: "Incident Overlay",
    summary: "The open incident sits on payments, one hop from the business service.",
    links: [
      ["pay", "api"],
      ["api", "lending"],
      ["api", "srv"],
    ],
    active: ["pay", "api", "lending", "srv"],
    focus: "pay",
    overlay: "incident",
    legend: [
      { swatch: "rose", label: "Open incident" },
      { swatch: "navy", label: "Related CI" },
    ],
  },
];

export function VividSixViewsVisual({ initial = "infra" }: { initial?: View["id"] }) {
  const [viewId, setViewId] = useState<View["id"]>(initial);
  const view = VIEWS.find((item) => item.id === viewId) ?? VIEWS[0];
  const uid = useId();
  const { theme } = useTheme();
  const reduceMotion = useMedia("(prefers-reduced-motion: reduce)");
  const dark = theme === "dark";

  return (
    <div className="visual-panel min-w-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card">
      <div className="border-b border-line p-3">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-0.5">
          <p className="font-mono text-sm font-semibold uppercase tracking-[0.12em] text-pine">ViVID™ · six views</p>
          <TapHint>Tap a view</TapHint>
        </div>
        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3" role="group" aria-label="ViVID map views">
          {VIEWS.map((item) => {
            const on = item.id === view.id;
            return (
              <button
                key={item.id}
                type="button"
                id={`${uid}-${item.id}`}
                aria-pressed={on}
                onClick={() => setViewId(item.id)}
                className={cx(
                  "group tap-tile flex min-h-11 min-w-0 items-center justify-between gap-1.5 rounded-xl px-2.5 py-2 text-sm font-semibold leading-snug text-ink-950",
                  on && "tap-tile-on",
                )}
              >
                <span className="min-w-0">{item.tab}</span>
                <SelectMark active={on} />
              </button>
            );
          })}
        </div>
      </div>
      <div key={view.id} className={cx("map-grid p-3 sm:p-4", !reduceMotion && "vivid-view-in")} aria-live="polite">
        <svg viewBox="0 0 360 248" className="h-auto w-full" aria-hidden="true">
          {view.links.map(([from, to]) => {
            const a = NODES[from];
            const b = NODES[to];
            const hot = view.active.includes(from) && view.active.includes(to);
            const stroke = !hot ? (dark ? "#2A4560" : "#E2E8EF") : view.overlay === "blast" ? "#F59E0B" : "#10B981";
            const path = `M${a.x} ${a.y} L${b.x} ${b.y}`;
            return (
              <g key={`${from}-${to}`}>
                <line
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={stroke}
                  strokeWidth={hot ? 2 : 1.25}
                  className={hot && !reduceMotion ? "motion-safe:animate-dash" : undefined}
                  strokeDasharray={hot && !reduceMotion ? "7 7" : undefined}
                />
                {hot && !reduceMotion ? (
                  <circle r="3" fill={stroke}>
                    <animateMotion dur="1.8s" repeatCount="indefinite" path={path} />
                  </circle>
                ) : null}
              </g>
            );
          })}
          {view.overlay === "blast" && view.focus ? <BlastRipple x={NODES[view.focus].x} y={NODES[view.focus].y} reduceMotion={reduceMotion} /> : null}
          {(Object.keys(NODES) as NodeKey[]).map((id) => (
            <TopologyNode key={id} id={id} view={view} dark={dark} />
          ))}
        </svg>
        <p className="mt-3 text-base font-semibold text-ink-950">{view.title}</p>
        <p className="mt-1 text-base leading-relaxed text-ink-700">{view.summary}</p>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {view.legend.map((item) => (
            <li
              key={item.label}
              className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-slate-200/80 bg-white px-3 py-1.5 text-sm font-semibold text-ink-700"
            >
              <span className={cx("h-2 w-2 rounded-full", SWATCH[item.swatch])} aria-hidden="true" />
              {item.label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function BlastRipple({ x, y, reduceMotion }: { x: number; y: number; reduceMotion: boolean }) {
  if (reduceMotion) {
    return <circle cx={x} cy={y} r="34" fill="#F59E0B" fillOpacity="0.1" stroke="#F59E0B" strokeOpacity="0.7" />;
  }
  return (
    <g>
      {[0, 0.55, 1.1].map((delay) => (
        <circle key={delay} cx={x} cy={y} r="18" fill="none" stroke="#F59E0B" strokeWidth="1.6" opacity="0.7">
          <animate attributeName="r" values="16;46" dur="1.8s" begin={`${delay}s`} repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.7;0" dur="1.8s" begin={`${delay}s`} repeatCount="indefinite" />
        </circle>
      ))}
      <circle cx={x} cy={y} r="34" fill="#F59E0B" fillOpacity="0.1" stroke="#F59E0B" strokeOpacity="0.55" />
    </g>
  );
}

function TopologyNode({ id, view, dark }: { id: NodeKey; view: View; dark: boolean }) {
  const node = NODES[id];
  const on = view.active.includes(id);
  const focus = view.focus === id;
  const fill = nodeFill(view, id, on, focus, dark);
  const lightFill = fill === "#FFFFFF" || fill === "#F8FAFC" || fill === "#163044" || fill === "#0D1B2A";
  const ink = lightFill ? (dark ? "#F4F8FC" : "#122033") : "#FFFFFF";
  const stroke = !on ? (dark ? "#2A4560" : "#E2E8EF") : fill === "#FFFFFF" || fill === "#163044" ? (dark ? "#8FB4D4" : "#0B1F3A") : fill;
  return (
    <g opacity={on ? 1 : 0.32}>
      <rect x={node.x - 48} y={node.y - 16} width="96" height="34" rx="8" fill={fill} stroke={stroke} strokeWidth="1.5" />
      <text x={node.x} y={node.y + 5} textAnchor="middle" fontSize="15" fontWeight="650" fill={ink} fontFamily="inherit">
        {node.label}
      </text>
    </g>
  );
}

function nodeFill(view: View, id: NodeKey, on: boolean, focus: boolean, dark: boolean) {
  if (!on) return dark ? "#0D1B2A" : "#F8FAFC";
  if (view.overlay === "nvd" && focus) return "#E07A5F";
  if (view.overlay === "incident" && focus) return "#9F1239";
  if (id === "lending" && view.id === "business") return "#16A34A";
  if (focus) return dark ? "#163044" : "#0B1F3A";
  return dark ? "#163044" : "#FFFFFF";
}
