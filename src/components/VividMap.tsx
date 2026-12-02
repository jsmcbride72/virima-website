import { useMemo, useState } from "react";
import { cx } from "../lib/cx";
import { useMedia } from "../lib/useMedia";

type NodeId = "lending" | "appsrv" | "db" | "pay" | "identity" | "queue" | "edge";

type TopologyNode = {
  id: NodeId;
  label: string;
  short: string;
  kind: string;
  owner: string;
  environment: string;
  blurb: string;
  vulns: { severity: string; note: string }[];
};

const NODES: TopologyNode[] = [
  {
    id: "lending",
    label: "Consumer Lending",
    short: "Lending",
    kind: "Business service",
    owner: "Retail banking",
    environment: "Production",
    blurb: "The service this sample is drawn around. Infrastructure hangs under a name the business recognizes.",
    vulns: [],
  },
  {
    id: "appsrv",
    label: "app-srv-03",
    short: "app-srv-03",
    kind: "Application server",
    owner: "Lending platform",
    environment: "Production · us-east",
    blurb: "Runs the lending API. The sample pending change starts here.",
    vulns: [
      { severity: "Critical", note: "Sample finding on the host image." },
      { severity: "High", note: "Sample finding on the proxy in front of this node." },
    ],
  },
  {
    id: "db",
    label: "db-core-01",
    short: "db-core",
    kind: "Database",
    owner: "Lending platform",
    environment: "Production",
    blurb: "System of record for applications. It sits inside the sample blast radius.",
    vulns: [{ severity: "Medium", note: "Sample finding on the database engine." }],
  },
  {
    id: "pay",
    label: "pay-gateway",
    short: "payments",
    kind: "Integration",
    owner: "Payments",
    environment: "Production",
    blurb: "External authorization hop. A change on the app server reaches it.",
    vulns: [],
  },
  {
    id: "identity",
    label: "id-broker",
    short: "identity",
    kind: "Integration",
    owner: "Identity",
    environment: "Production",
    blurb: "OIDC broker. On the map, and outside the sample blast radius.",
    vulns: [],
  },
  {
    id: "queue",
    label: "msg-queue",
    short: "queue",
    kind: "Platform",
    owner: "Lending platform",
    environment: "Production",
    blurb: "Async jobs for decisions and notices. Inside the sample blast radius.",
    vulns: [],
  },
  {
    id: "edge",
    label: "k8s-edge",
    short: "k8s-edge",
    kind: "Platform",
    owner: "Platform engineering",
    environment: "Production",
    blurb: "Ingress for the cluster that hosts app-srv-03. Outside the sample blast radius.",
    vulns: [],
  },
];

const EDGES: [NodeId, NodeId][] = [
  ["lending", "appsrv"],
  ["appsrv", "db"],
  ["appsrv", "pay"],
  ["appsrv", "queue"],
  ["appsrv", "identity"],
  ["edge", "appsrv"],
];

const IMPACTED = new Set<NodeId>(["lending", "appsrv", "db", "pay", "queue"]);

const DESKTOP: Record<NodeId, { x: number; y: number }> = {
  lending: { x: 16, y: 28 },
  appsrv: { x: 42, y: 48 },
  db: { x: 68, y: 22 },
  pay: { x: 86, y: 46 },
  identity: { x: 16, y: 74 },
  queue: { x: 44, y: 78 },
  edge: { x: 72, y: 74 },
};

const MOBILE: Record<NodeId, { x: number; y: number }> = {
  lending: { x: 50, y: 12 },
  appsrv: { x: 50, y: 32 },
  db: { x: 24, y: 52 },
  pay: { x: 76, y: 52 },
  identity: { x: 24, y: 76 },
  queue: { x: 50, y: 76 },
  edge: { x: 76, y: 76 },
};

const NODE_MAP = Object.fromEntries(NODES.map((node) => [node.id, node])) as Record<NodeId, TopologyNode>;

function neighbors(id: NodeId): string[] {
  const names = new Set<string>();
  for (const [from, to] of EDGES) {
    if (from === id) names.add(NODE_MAP[to].label);
    if (to === id) names.add(NODE_MAP[from].label);
  }
  return [...names];
}

export function VividMap({
  className,
  density = "full",
  initialSelected = "appsrv",
  initialVuln = false,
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
  const [vuln, setVuln] = useState(initialVuln);
  const [change, setChange] = useState(initialChange);
  const selected = NODE_MAP[selectedId];

  const links = useMemo(() => neighbors(selectedId), [selectedId]);

  return (
    <div className={cx("card flex flex-col overflow-hidden", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-3 py-2.5 sm:px-4">
        <p className="text-sm font-semibold text-ink-950">ViVID service map</p>
        <p className="text-xs font-medium text-ink-500">
          Sample topology{change ? " · blast radius on" : ""}
        </p>
      </div>
      <div className="flex flex-wrap gap-2 border-b border-line px-3 py-2.5 sm:px-4">
        <span className="inline-flex min-h-[36px] items-center rounded-full bg-ink-950 px-3 text-xs font-semibold text-white">
          Dependencies · on
        </span>
        <button
          type="button"
          aria-pressed={vuln}
          onClick={() => setVuln((value) => !value)}
          className={cx(
            "inline-flex min-h-[36px] items-center rounded-full border px-3 text-xs font-semibold",
            vuln ? "border-red-700 bg-red-50 text-red-900" : "border-line bg-white text-ink-700",
          )}
        >
          Vulnerabilities
          <span className="ml-1.5 font-mono text-[10px] uppercase tracking-wide">{vuln ? "On" : "Off"}</span>
        </button>
        <button
          type="button"
          aria-pressed={change}
          onClick={() => setChange((value) => !value)}
          className={cx(
            "inline-flex min-h-[36px] items-center rounded-full border px-3 text-xs font-semibold",
            change ? "border-amber-700 bg-amber-50 text-amber-950" : "border-line bg-white text-ink-700",
          )}
        >
          Change impact
          <span className="ml-1.5 font-mono text-[10px] uppercase tracking-wide">{change ? "On" : "Off"}</span>
        </button>
      </div>
      <div>
        <div
          className={cx(
            "map-grid relative w-full",
            density === "compact" ? "aspect-[4/3]" : "aspect-[4/5] sm:aspect-[16/9] sm:min-h-[300px]",
          )}
          role="group"
          aria-label="Sample ViVID topology"
        >
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {EDGES.map(([from, to]) => {
              const hot = change && IMPACTED.has(from) && IMPACTED.has(to);
              return (
                <line
                  key={`${from}-${to}`}
                  x1={positions[from].x}
                  y1={positions[from].y}
                  x2={positions[to].x}
                  y2={positions[to].y}
                  stroke={hot ? "#B45309" : "#C5D0DC"}
                  strokeWidth="1.4"
                  vectorEffect="non-scaling-stroke"
                  strokeDasharray={hot ? "4 5" : undefined}
                  className={hot ? "motion-safe:animate-dash" : undefined}
                />
              );
            })}
          </svg>
          {NODES.map((node) => {
            const point = positions[node.id];
            const active = node.id === selectedId;
            const impacted = change && IMPACTED.has(node.id);
            const vulnCount = vuln ? node.vulns.length : 0;
            return (
              <button
                key={node.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedId(node.id)}
                className={cx("absolute flex flex-col items-center", active ? "z-20" : "z-10")}
                style={{
                  left: `${point.x}%`,
                  top: `${point.y}%`,
                  transform: "translate(-50%, -20px)",
                }}
              >
                <span
                  className={cx(
                    "relative grid h-10 w-10 place-items-center rounded-full border-2 bg-white",
                    active ? "border-pine bg-pine-soft" : impacted ? "border-amber-600 bg-amber-50" : "border-ink-900",
                    node.kind === "Business service" && !active && !impacted ? "bg-ink-950" : "",
                  )}
                >
                  <span
                    className={cx(
                      "h-2.5 w-2.5 rounded-full",
                      node.kind === "Business service" && !active && !impacted ? "bg-mint" : active ? "bg-pine" : "bg-ink-900",
                    )}
                  />
                  {vulnCount > 0 ? (
                    <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-red-700 px-1 text-[10px] font-bold text-white">
                      {vulnCount}
                    </span>
                  ) : null}
                  <span className="sr-only">
                    {node.label}, {node.kind}
                  </span>
                </span>
                <span className="mt-1 whitespace-nowrap text-center text-[10px] font-semibold leading-none text-ink-900 sm:text-[11px]">
                  {node.short}
                </span>
              </button>
            );
          })}
        </div>
        <aside className="border-t border-line bg-white p-4" aria-live="polite">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-ink-500">Selected CI · sample</p>
          <h3 className="mt-1 text-lg font-semibold tracking-tight text-ink-950">{selected.label}</h3>
          <p className="text-sm text-ink-500">{selected.kind}</p>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between gap-3">
              <dt className="text-ink-500">Owner</dt>
              <dd className="text-right font-medium">{selected.owner}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-ink-500">Environment</dt>
              <dd className="text-right font-medium">{selected.environment}</dd>
            </div>
            <div>
              <dt className="text-ink-500">Connected to</dt>
              <dd className="mt-0.5 font-medium leading-snug">{links.join(", ")}</dd>
            </div>
          </dl>
            </div>
            <div>
          {change ? (
            <div className="mt-3 rounded-xl bg-amber-50 p-3 text-sm text-amber-950">
              <p className="font-semibold">Change impact · CHG-1048</p>
              <p className="mt-1 leading-snug">
                {IMPACTED.has(selected.id)
                  ? "Pending image patch on app-srv-03. This CI is inside the sample blast radius, with 2 open incidents on the changed host."
                  : "Pending image patch on app-srv-03. This CI is on the map and outside the sample blast radius."}
              </p>
            </div>
          ) : null}
          {vuln ? (
            <div className="mt-3 rounded-xl bg-red-50 p-3 text-sm text-red-950">
              <p className="font-semibold">Vulnerability overlay</p>
              {selected.vulns.length ? (
                <ul className="mt-1 space-y-1">
                  {selected.vulns.map((item) => (
                    <li key={item.note}>
                      <span className="font-semibold">{item.severity}.</span> {item.note}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-1">No sample findings on this CI.</p>
              )}
            </div>
          ) : null}
          <p className="mt-3 text-sm leading-relaxed text-ink-500">{selected.blurb}</p>
          <p className="mt-3 text-xs leading-relaxed text-ink-500">Illustrative CIs for the layout. Not a live estate.</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
