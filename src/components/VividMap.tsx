import { useMemo, useState } from "react";
import { VIVID_URL } from "../data/live";
import { SiteLink } from "./SiteLink";
import { ArrowUpRight, choiceChipClass, TapHint } from "./affordance";
import { CheckIcon } from "./Icons";
import { cx } from "../lib/cx";
import { useMedia } from "../lib/useMedia";

type NodeId =
  | "lending"
  | "lb"
  | "appsrv"
  | "db"
  | "pay"
  | "identity"
  | "queue"
  | "edge"
  | "cache";

type Tone = "green" | "blue" | "amber" | "red";
type IconName = "service" | "lb" | "server" | "db" | "pay" | "id" | "queue" | "k8s" | "cache";

type MapNode = {
  id: NodeId;
  label: string;
  short: string;
  kind: string;
  tone: Tone;
  icon: IconName;
  incident?: boolean;
  pendingChange?: boolean;
  vuln?: boolean;
  impacted: NodeId[];
  blast: { services: number; incidents: number; changes: number; summary: string };
};

const NODES: MapNode[] = [
  {
    id: "lending",
    label: "Consumer Lending",
    short: "Lending",
    kind: "Business service",
    tone: "green",
    icon: "service",
    incident: true,
    impacted: ["lending", "lb", "appsrv", "db", "queue", "pay"],
    blast: { services: 6, incidents: 2, changes: 1, summary: "The business service this sample is drawn around." },
  },
  {
    id: "lb",
    label: "lb-edge-01",
    short: "lb-edge",
    kind: "Load balancer",
    tone: "green",
    icon: "lb",
    pendingChange: true,
    impacted: ["lb", "lending", "appsrv", "pay"],
    blast: { services: 4, incidents: 1, changes: 1, summary: "Front door for Consumer Lending. A change here reaches payments." },
  },
  {
    id: "appsrv",
    label: "app-srv-03",
    short: "app-srv-03",
    kind: "Application server",
    tone: "red",
    icon: "server",
    incident: true,
    pendingChange: true,
    vuln: true,
    impacted: ["lending", "lb", "appsrv", "db", "queue", "pay", "identity"],
    blast: {
      services: 12,
      incidents: 2,
      changes: 1,
      summary: "Pending image patch. Lending, payments, the database, and the queue sit inside this radius.",
    },
  },
  {
    id: "db",
    label: "db-core-01",
    short: "db-core",
    kind: "Database",
    tone: "blue",
    icon: "db",
    vuln: true,
    impacted: ["db", "appsrv", "lending", "queue"],
    blast: { services: 3, incidents: 0, changes: 1, summary: "System of record for applications. Inside the app-server radius." },
  },
  {
    id: "pay",
    label: "pay-gateway",
    short: "payments",
    kind: "Integration",
    tone: "amber",
    icon: "pay",
    pendingChange: true,
    impacted: ["pay", "appsrv", "lending"],
    blast: { services: 2, incidents: 1, changes: 0, summary: "External authorization hop reached by the app server." },
  },
  {
    id: "identity",
    label: "id-broker",
    short: "identity",
    kind: "Identity",
    tone: "blue",
    icon: "id",
    impacted: ["identity", "appsrv", "lb"],
    blast: { services: 2, incidents: 0, changes: 0, summary: "OIDC broker. On the map, outside the sample change window." },
  },
  {
    id: "queue",
    label: "msg-queue",
    short: "queue",
    kind: "Queue",
    tone: "amber",
    icon: "queue",
    pendingChange: true,
    impacted: ["queue", "appsrv", "db"],
    blast: { services: 3, incidents: 1, changes: 1, summary: "Async jobs for decisions and notices." },
  },
  {
    id: "edge",
    label: "k8s-edge",
    short: "k8s-edge",
    kind: "Platform",
    tone: "green",
    icon: "k8s",
    vuln: true,
    impacted: ["edge", "appsrv", "cache"],
    blast: { services: 5, incidents: 0, changes: 1, summary: "Ingress for the cluster that hosts app-srv-03." },
  },
  {
    id: "cache",
    label: "cache-01",
    short: "cache",
    kind: "Cache",
    tone: "blue",
    icon: "cache",
    impacted: ["cache", "edge"],
    blast: { services: 1, incidents: 0, changes: 0, summary: "Session cache. Outside the sample app-server radius." },
  },
];

const EDGES: [NodeId, NodeId][] = [
  ["lending", "lb"],
  ["lending", "appsrv"],
  ["lb", "appsrv"],
  ["appsrv", "db"],
  ["appsrv", "queue"],
  ["appsrv", "pay"],
  ["appsrv", "identity"],
  ["appsrv", "edge"],
  ["edge", "cache"],
  ["db", "queue"],
  ["identity", "lb"],
];

const DESKTOP: Record<NodeId, { x: number; y: number }> = {
  lending: { x: 18, y: 30 },
  lb: { x: 38, y: 14 },
  identity: { x: 16, y: 56 },
  appsrv: { x: 40, y: 46 },
  db: { x: 16, y: 82 },
  queue: { x: 40, y: 78 },
  pay: { x: 60, y: 82 },
  edge: { x: 58, y: 18 },
  cache: { x: 74, y: 84 },
};

const MOBILE: Record<NodeId, { x: number; y: number }> = {
  lending: { x: 50, y: 12 },
  lb: { x: 18, y: 30 },
  appsrv: { x: 82, y: 30 },
  identity: { x: 18, y: 52 },
  db: { x: 50, y: 50 },
  pay: { x: 82, y: 52 },
  queue: { x: 18, y: 76 },
  edge: { x: 50, y: 74 },
  cache: { x: 82, y: 76 },
};

const NODE_MAP = Object.fromEntries(NODES.map((node) => [node.id, node])) as Record<NodeId, MapNode>;

const TONE: Record<Tone, { box: string; icon: string }> = {
  green: { box: "border-emerald-500 bg-emerald-50 dark:border-emerald-300 dark:bg-emerald-400/15", icon: "text-emerald-700 dark:text-emerald-300" },
  blue: { box: "border-sky-500 bg-sky-50 dark:border-sky-300 dark:bg-sky-400/15", icon: "text-sky-700 dark:text-sky-300" },
  amber: { box: "border-amber-500 bg-amber-50 dark:border-amber-300 dark:bg-amber-300/15", icon: "text-amber-700 dark:text-amber-200" },
  red: { box: "border-red-500 bg-red-50 dark:border-red-300 dark:bg-red-400/15", icon: "text-red-700 dark:text-red-300" },
};

function curve(from: { x: number; y: number }, to: { x: number; y: number }) {
  const mx = (from.x + to.x) / 2;
  const my = (from.y + to.y) / 2;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  const ox = (-dy / len) * 6;
  const oy = (dx / len) * 6;
  return `M ${from.x} ${from.y} Q ${mx + ox} ${my + oy} ${to.x} ${to.y}`;
}

function NodeGlyph({ name }: { name: IconName }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      {name === "service" ? <path {...common} d="M12 3.5 19 7.5v9L12 20.5 5 16.5v-9L12 3.5zM12 8v5" /> : null}
      {name === "lb" ? <path {...common} d="M5 7h14M7 7v4a5 5 0 0 0 10 0V7M12 16v4M8 20h8" /> : null}
      {name === "server" ? <path {...common} d="M5 6h14v4H5zM5 14h14v4H5zM8 8h.1M8 16h.1" /> : null}
      {name === "db" ? <path {...common} d="M6 7c0-1.7 2.7-3 6-3s6 1.3 6 3-2.7 3-6 3-6-1.3-6-3zm12 0v10c0 1.7-2.7 3-6 3s-6-1.3-6-3V7m12 5c0 1.7-2.7 3-6 3s-6-1.3-6-3" /> : null}
      {name === "pay" ? <path {...common} d="M5 8h14v9H5zM5 11h14M8 14h3" /> : null}
      {name === "id" ? <path {...common} d="M12 12a3 3 0 1 0-3-3 3 3 0 0 0 3 3zm-6 7.5a6 6 0 0 1 12 0" /> : null}
      {name === "queue" ? <path {...common} d="M7 7h10M7 12h10M7 17h6" /> : null}
      {name === "k8s" ? <path {...common} d="M12 4 5 8v8l7 4 7-4V8l-7-4zM12 12l7-4M12 12v8M12 12 5 8" /> : null}
      {name === "cache" ? <path {...common} d="M7 8h10l-1 9H8L7 8zm2 0V6h6v2" /> : null}
    </svg>
  );
}

function BlastCard({ node, className }: { node: MapNode; className?: string }) {
  return (
    <aside className={cx("blast-card rounded-2xl border border-white/10 bg-ink-950 p-4 text-white shadow-[0_18px_40px_rgba(7,17,31,0.28)]", className)}>
      <p className="font-mono text-sm font-semibold uppercase tracking-[0.12em] text-[#D5DEE8]">Blast radius</p>
      <p className="mt-1 text-lg font-semibold tracking-tight">{node.label}</p>
      <ul className="mt-3 space-y-2 text-base font-semibold leading-snug">
        <li className="flex min-h-11 items-center gap-2 rounded-lg bg-rose-500/15 px-3 py-2 text-rose-100">
          <span className="h-2 w-2 shrink-0 rounded-full bg-rose-300" aria-hidden="true" />
          {node.blast.services} impacted {node.blast.services === 1 ? "service" : "services"}
        </li>
        <li className="flex min-h-11 items-center gap-2 rounded-lg bg-amber-400/15 px-3 py-2 text-amber-100">
          <span className="h-2 w-2 shrink-0 rounded-full bg-amber-300" aria-hidden="true" />
          {node.blast.incidents} open {node.blast.incidents === 1 ? "incident" : "incidents"}
        </li>
        <li className="flex min-h-11 items-center gap-2 rounded-lg bg-sky-400/15 px-3 py-2 text-sky-100">
          <span className="h-2 w-2 shrink-0 rounded-full bg-sky-300" aria-hidden="true" />
          {node.blast.changes} pending {node.blast.changes === 1 ? "change" : "changes"}
        </li>
      </ul>
      <SiteLink
        href={VIVID_URL}
        onClick={(event) => event.stopPropagation()}
        className="mt-2 inline-flex min-h-11 items-center gap-1 text-base font-semibold text-mint hover:text-white"
      >
        View full impact
        <ArrowUpRight className="h-3.5 w-3.5" />
      </SiteLink>
    </aside>
  );
}

export function VividMap({
  className,
  density = "full",
  initialSelected = "appsrv",
  initialVuln = true,
  initialChange = true,
}: {
  className?: string;
  density?: "full" | "compact";
  initialSelected?: NodeId;
  initialVuln?: boolean;
  initialChange?: boolean;
}) {
  const narrow = useMedia("(max-width: 767px)");
  const positions = narrow ? MOBILE : DESKTOP;
  const [selectedId, setSelectedId] = useState<NodeId>(initialSelected);
  const [deps, setDeps] = useState(true);
  const [vuln, setVuln] = useState(initialVuln);
  const [change, setChange] = useState(initialChange);
  const selected = NODE_MAP[selectedId];
  const impacted = useMemo(() => new Set(selected.impacted), [selected]);

  const compact = density === "compact";

  return (
    <div className={cx("flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[0_16px_40px_rgba(7,17,31,0.08)]", className)}>
      <div className="flex items-center justify-between gap-2 border-b border-line px-3 py-2.5 sm:px-4">
        <p className="flex min-w-0 items-center gap-2 text-base font-semibold text-ink-950">
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#16A34A]" aria-hidden="true" />
          <span className="truncate">ViVID service map</span>
          <span className="hidden text-ink-500 sm:inline" aria-hidden="true">
            ·
          </span>
          <span className="hidden truncate font-medium text-ink-500 sm:inline">Consumer Lending</span>
        </p>
        <span className="inline-flex min-h-8 shrink-0 items-center gap-1.5 rounded-full bg-pine-soft px-3 py-1 text-sm font-semibold text-pine">
          <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" aria-hidden="true" />
          Live
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-1.5 border-b border-line px-3 py-2 sm:px-4">
        <Toggle pressed={deps} onClick={() => setDeps((value) => !value)} label="Dependencies" />
        <Toggle pressed={vuln} onClick={() => setVuln((value) => !value)} label="Vulnerabilities / NIST NVD" tone="red" />
        <Toggle pressed={change} onClick={() => setChange((value) => !value)} label="Change impact" tone="amber" />
        <TapHint className="ml-auto py-1">Tap a node</TapHint>
      </div>
      <div className="relative">
        <div
          className={cx("map-grid relative w-full", compact ? "aspect-[4/5] sm:aspect-[4/3]" : "aspect-[4/5] sm:aspect-[16/10]")}
          role="group"
          aria-label="Sample ViVID topology. Select a node to update blast radius."
        >
          <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {deps
              ? EDGES.map(([from, to]) => {
                  const hot = change && impacted.has(from) && impacted.has(to);
                  const touch = from === selectedId || to === selectedId;
                  return (
                    <path
                      key={`${from}-${to}`}
                      d={curve(positions[from], positions[to])}
                      fill="none"
                      className={hot ? "vivid-edge vivid-edge-hot motion-safe:animate-dash" : touch ? "vivid-edge vivid-edge-touch" : "vivid-edge"}
                      stroke="currentColor"
                      strokeWidth={hot ? 1.7 : 1.15}
                      vectorEffect="non-scaling-stroke"
                      strokeDasharray={hot ? "5 4" : undefined}
                    />
                  );
                })
              : null}
          </svg>
          {NODES.map((node) => {
            const point = positions[node.id];
            const active = node.id === selectedId;
            const inRadius = change && impacted.has(node.id);
            return (
              <button
                key={node.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedId(node.id)}
                className={cx("group absolute flex min-h-11 min-w-11 cursor-pointer flex-col items-center", active ? "z-20" : "z-10")}
                style={{ left: `${point.x}%`, top: `${point.y}%`, transform: "translate(-50%, -22px)" }}
              >
                <span
                  className={cx(
                    "relative grid h-11 w-11 place-items-center rounded-xl border-2 shadow-[0_2px_6px_rgba(15,23,42,0.12)] transition duration-150 group-hover:-translate-y-0.5 group-hover:shadow-md group-active:scale-95 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 motion-reduce:group-active:scale-100 dark:shadow-[0_2px_10px_rgba(0,0,0,0.35)]",
                    TONE[node.tone].box,
                    active && "ring-2 ring-ink-950 ring-offset-2 dark:ring-emerald-300 dark:ring-offset-[#0A1928]",
                    inRadius && !active && "ring-2 ring-amber-400/80 ring-offset-1 dark:ring-offset-[#0A1928]",
                  )}
                >
                  <span className={TONE[node.tone].icon}>
                    <NodeGlyph name={node.icon} />
                  </span>
                  {node.incident ? (
                    <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border border-white bg-red-600" title="Open incident" />
                  ) : null}
                  {change && node.pendingChange ? (
                    <span className="absolute -left-1.5 -top-2 text-sm leading-none text-amber-800" aria-hidden="true">
                      ▲
                    </span>
                  ) : null}
                  {vuln && node.vuln ? (
                    <span className="absolute -bottom-1.5 -right-2 rounded bg-red-800 px-1 py-0.5 text-[11px] font-bold leading-none text-white">
                      NVD
                    </span>
                  ) : null}
                  {active ? (
                    <span className="absolute bottom-0.5 left-1/2 grid h-3.5 w-3.5 -translate-x-1/2 place-items-center rounded-full border border-white bg-[#15803D] text-white">
                      <CheckIcon className="h-2.5 w-2.5" />
                    </span>
                  ) : null}
                  <span className="sr-only">
                    {node.label}, {node.kind}
                  </span>
                </span>
                <span className="mt-1.5 max-w-full text-center text-[15px] font-semibold leading-tight text-ink-950 md:text-sm">
                  {node.short}
                </span>
              </button>
            );
          })}
          {narrow ? null : (
            <BlastCard node={selected} className="absolute right-3 top-3 z-30 w-[13.5rem]" />
          )}
        </div>
        {narrow ? <BlastCard node={selected} className="mx-3 mb-3" /> : null}
      </div>
      <div className="flex flex-wrap gap-x-3 gap-y-1 border-t border-line px-3 py-3 text-sm font-medium text-ink-700 sm:px-4" aria-hidden="true">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-red-700" /> Open incident
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="text-amber-800">▲</span> Pending change
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-red-700" /> Vulnerability (NVD)
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="h-1.5 w-1.5 bg-ink-500" /> Sample topology
        </span>
      </div>
      <p className="sr-only" aria-live="polite">
        {selected.label}. {selected.blast.services} impacted services, {selected.blast.incidents} open incidents,{" "}
        {selected.blast.changes} pending {selected.blast.changes === 1 ? "change" : "changes"}. {selected.blast.summary}
      </p>
    </div>
  );
}

function Toggle({
  pressed,
  onClick,
  label,
  tone = "green",
}: {
  pressed: boolean;
  onClick: () => void;
  label: string;
  tone?: "green" | "red" | "amber";
}) {
  return (
    <button type="button" aria-pressed={pressed} onClick={onClick} className={cx(choiceChipClass(pressed, tone), "px-3 text-left text-sm leading-snug")}>
      {pressed ? (
        <CheckIcon
          className={cx(
            "h-3.5 w-3.5 shrink-0",
            tone === "red" ? "text-red-800" : tone === "amber" ? "text-amber-800" : "text-[#15803D]",
          )}
        />
      ) : null}
      {label}
    </button>
  );
}
