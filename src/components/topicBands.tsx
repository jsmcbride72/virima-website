import type { ReactNode } from "react";
import type { PlatformTopic } from "../data/platform";
import { cx } from "../lib/cx";
import { type GlyphName } from "./Glyph";
import { IconBadge } from "./icons";
import { ProductShot } from "./ProductShot";
import { HOME_LOOPS, VISUALS, type VisualAsset } from "./visuals";

type TopicSection = PlatformTopic["sections"][number];

const CYCLE: GlyphName[] = ["radar", "layers", "shield", "workflow", "badge", "link", "boxes", "map", "key", "refresh"];

const METHODS: { title: string; badge: string; icon: GlyphName; prefix: string }[] = [
  { title: "Agent-based", badge: "Windows · macOS · Linux", icon: "laptop", prefix: "Agent-based. " },
  { title: "Agentless", badge: "140+ Probes · On-prem creds", icon: "radar", prefix: "Agentless. " },
  { title: "API-based", badge: "AWS · Azure · vCenter", icon: "cloud", prefix: "API-based. " },
];

const FINDS: { title: string; icon: GlyphName }[] = [
  { title: "Servers & VMs", icon: "server" },
  { title: "Cloud resources", icon: "cloud" },
  { title: "Network & storage", icon: "network" },
  { title: "Databases & apps", icon: "database" },
  { title: "OT and IoT", icon: "cpu" },
  { title: "Hardware & software attributes", icon: "layers" },
];

const PIPELINE: { title: string; icon: GlyphName }[] = [
  { title: "Discover", icon: "radar" },
  { title: "Reconcile", icon: "git" },
  { title: "Populate", icon: "database" },
  { title: "Assign owners", icon: "users" },
  { title: "Score health", icon: "activity" },
  { title: "Promote", icon: "clipboard" },
];

const LIFECYCLE: Record<string, { bar: string; pill: string; dot: string; icon: GlyphName }> = {
  Active: { bar: "bg-pine", pill: "bg-pine-soft text-pine-dark", dot: "bg-pine", icon: "badge" },
  Drifted: { bar: "bg-[#D97706]", pill: "lifecycle-drifted", dot: "bg-[#D97706]", icon: "activity" },
  Aged: { bar: "bg-[#64748B]", pill: "lifecycle-aged", dot: "bg-[#64748B]", icon: "archive" },
  Decommissioned: { bar: "bg-ink-700", pill: "lifecycle-retired", dot: "bg-ink-500", icon: "shield" },
};

type Layout =
  | { kind: "methods" }
  | { kind: "finds" }
  | { kind: "pipeline" }
  | { kind: "lifecycle" }
  | { kind: "citation" }
  | { kind: "scenarios" }
  | { kind: "steps"; aside: "map" | "runtime" }
  | { kind: "split"; visual: VisualAsset | (typeof HOME_LOOPS)[keyof typeof HOME_LOOPS]; badge: string }
  | { kind: "grid"; columns: 2 | 3 };

function layoutFor(title: string): Layout {
  switch (title) {
    case "Three methods":
      return { kind: "methods" };
    case "What it finds":
      return { kind: "finds" };
    case "Six-step accuracy pipeline":
      return { kind: "pipeline" };
    case "Lifecycle states":
      return { kind: "lifecycle" };
    case "A cited gap":
      return { kind: "citation" };
    case "With ViVID, and without it":
      return { kind: "scenarios" };
    case "How a map gets made":
      return { kind: "steps", aside: "map" };
    case "How the stack is ordered":
      return { kind: "steps", aside: "runtime" };
    case "Reconciliation and the Work-from-Anywhere agent":
      return { kind: "split", visual: VISUALS.runtime, badge: "Authority rules" };
    case "What the module contains":
      return { kind: "split", visual: VISUALS.integrations, badge: "Optional module" };
    case "What the portal is for":
      return { kind: "split", visual: HOME_LOOPS.stack, badge: "Multi-tenant" };
    case "Six views":
    case "Overlays":
      return { kind: "grid", columns: 3 };
    default:
      return { kind: "grid", columns: 2 };
  }
}

function splitLead(point: string): { title: string; body: string } {
  const dash = point.split(" — ");
  if (dash.length > 1 && dash[0].length <= 52) {
    return { title: dash[0].replace(/\.$/, ""), body: dash.slice(1).join(" — ") };
  }
  const colon = point.indexOf(": ");
  if (colon > 0 && colon <= 42) {
    return { title: point.slice(0, colon), body: point.slice(colon + 2) };
  }
  const dot = point.indexOf(". ");
  if (dot > 0 && dot <= 42) {
    return { title: point.slice(0, dot), body: point.slice(dot + 2) };
  }
  return { title: "", body: point };
}

function BandHeading({ title, body }: { title: string; body?: string }) {
  return (
    <div className="max-w-3xl">
      <h2 className="text-[1.875rem] font-semibold leading-tight tracking-tight text-balance text-ink-950 sm:text-4xl">{title}</h2>
      {body ? <p className="mt-3 text-lg leading-relaxed text-pretty text-ink-700">{body}</p> : null}
    </div>
  );
}

const GLYPH_ICON = {
  radar: "radar",
  cloud: "cloud",
  laptop: "laptop",
  server: "server",
  network: "network",
  database: "database",
  cpu: "cpu",
  layers: "layers",
  activity: "activity",
  shield: "shield",
  users: "users",
  git: "git-branch",
  clipboard: "audit",
  key: "key",
  refresh: "refresh",
  boxes: "boxes",
  workflow: "workflow",
  map: "map",
  archive: "archive",
  building: "building",
  link: "cable",
  badge: "badge-check",
} as const;

function IconWell({ name, tone = "pine" }: { name: GlyphName; tone?: "pine" | "ink" }) {
  return <IconBadge name={GLYPH_ICON[name]} variant={tone === "pine" ? "emerald" : "subtle"} size="md" />;
}

export function PointCards({ points, className }: { points: readonly string[]; className?: string }) {
  return (
    <ul className={cx("grid gap-3", className)}>
      {points.map((point, index) => {
        const lead = splitLead(point);
        return (
          <li key={point} className="card flex h-full gap-3 p-4 sm:p-5">
            <IconWell name={CYCLE[index % CYCLE.length]} />
            <div className="min-w-0">
              {lead.title ? <p className="text-base font-semibold text-ink-950">{lead.title}</p> : null}
              <p className={cx("text-base leading-relaxed text-pretty text-ink-700", lead.title && "mt-1")}>{lead.body}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function StepCards({ points }: { points: readonly string[] }) {
  return (
    <ol className="grid gap-3">
      {points.map((point, index) => (
        <li key={point} className="card flex gap-3 p-4 sm:p-5">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#E8F8EE] font-mono text-sm font-semibold text-[#116B34]">
            {String(index + 1).padStart(2, "0")}
          </span>
          <p className="min-w-0 self-center text-base leading-relaxed text-pretty text-ink-950">{point}</p>
        </li>
      ))}
    </ol>
  );
}

function AsideVisual({ aside }: { aside: "map" | "runtime" }) {
  if (aside === "map") {
    return (
      <ProductShot
        src="/images/platform/vivid-unique-map.png"
        alt="ViVID map of Lending, Consumer Lending, LaserPro, eps-d02, SQL11, and related servers."
        width={2554}
        height={1283}
        className="xl:sticky xl:top-24"
      />
    );
  }
  return (
    <ProductShot
      src="/images/platform/itom-cmdb.png"
      alt="Virima automated CMDB diagram."
      width={2100}
      height={1200}
      className="w-full"
    />
  );
}

export function TopicBand({ section }: { section: TopicSection }) {
  const layout = layoutFor(section.title);
  const points = section.points;

  if (layout.kind === "methods" && points.length === METHODS.length) {
    return (
      <>
        <BandHeading title={section.title} />
        <ul className="mt-8 grid gap-4 lg:grid-cols-3">
          {METHODS.map((method, index) => {
            const point = points[index];
            const body = point.startsWith(method.prefix) ? point.slice(method.prefix.length) : point;
            return (
              <li key={method.title} className="card flex h-full flex-col overflow-hidden">
                <div className="flex items-center justify-between gap-3 border-b border-line bg-[#F6F8FB] px-5 py-4">
                  <IconWell name={method.icon} />
                  <p className="rounded-full border border-line bg-white px-3 py-1.5 text-right text-sm font-semibold leading-snug text-ink-950">
                    {method.badge}
                  </p>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-xl font-semibold tracking-tight text-ink-950">{method.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-pretty text-ink-700">{body}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </>
    );
  }

  if (layout.kind === "finds" && points.length === FINDS.length) {
    return (
      <>
        <BandHeading title={section.title} />
        <div className="mt-8 grid items-stretch gap-6 xl:grid-cols-2">
          <ul className="grid gap-3 sm:grid-cols-2">
            {FINDS.map((item, index) => (
              <li key={item.title} className="card flex h-full flex-col p-4 sm:p-5">
                <IconWell name={item.icon} />
                <h3 className="mt-3 text-base font-semibold text-ink-950">{item.title}</h3>
                <p className="mt-1 text-base leading-relaxed text-pretty text-ink-700">{points[index]}</p>
              </li>
            ))}
          </ul>
          <div className="flex min-w-0 flex-col">
            <ProductShot
              src="/images/platform/discovery-architecture.png"
              alt="Virima Discovery architecture diagram."
              width={952}
              height={630}
              className="w-full"
            />
          </div>
        </div>
      </>
    );
  }

  if (layout.kind === "pipeline" && points.length === PIPELINE.length) {
    return (
      <>
        <BandHeading title={section.title} />
        <ol className="mt-8 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {PIPELINE.map((step, index) => (
            <li key={step.title} className="card flex h-full flex-col p-5">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-11 min-w-11 items-center justify-center rounded-full bg-[#E8F8EE] px-3 font-mono text-sm font-semibold text-[#116B34]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <IconWell name={step.icon} tone="ink" />
              </div>
              <h3 className="mt-4 text-lg font-semibold tracking-tight text-ink-950">{step.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-pretty text-ink-700">{points[index]}</p>
            </li>
          ))}
        </ol>
      </>
    );
  }

  if (layout.kind === "lifecycle" && points.length === 4) {
    const states = points.map((point) => {
      const [raw, ...rest] = point.split(" — ");
      const label = raw.replace(/\.$/, "");
      return { label, detail: rest.join(" — "), tone: LIFECYCLE[label] };
    });
    if (states.every((state) => state.tone)) {
      return (
        <>
          <BandHeading title={section.title} />
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {states.map((state, index) => (
              <li key={state.label} className="card flex h-full flex-col overflow-hidden">
                <div className={cx("h-1.5", state.tone.bar)} />
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <span className={cx("inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold", state.tone.pill)}>
                      <span className={cx("h-2.5 w-2.5 rounded-full", state.tone.dot)} aria-hidden="true" />
                      {state.label}
                    </span>
                    <span className="font-mono text-sm font-semibold text-ink-700">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="mt-4">
                    <IconWell name={state.tone.icon} tone="ink" />
                  </div>
                  {state.detail ? <p className="mt-3 text-base leading-relaxed text-pretty text-ink-700">{state.detail}</p> : null}
                </div>
              </li>
            ))}
          </ol>
        </>
      );
    }
  }

  if (layout.kind === "citation" && points[0]) {
    return <CitationBand title={section.title} point={points[0]} />;
  }

  if (layout.kind === "scenarios") {
    return (
      <>
        <BandHeading title={section.title} body={section.body} />
        <ul className="mt-8 grid gap-4 lg:grid-cols-2">
          {points.map((point, index) => {
            const marker = "With ViVID,";
            const at = point.indexOf(marker);
            const before = at === -1 ? point : point.slice(0, at).trim();
            const rest = at === -1 ? "" : point.slice(at + marker.length).trim();
            const after = rest ? rest.charAt(0).toUpperCase() + rest.slice(1) : "";
            return (
              <li key={point} className="card overflow-hidden">
                <div className="border-b border-line bg-[#F6F8FB] px-5 py-4">
                  <p className="font-mono text-sm font-semibold uppercase tracking-[0.12em] text-ink-700">Situation {String(index + 1).padStart(2, "0")}</p>
                  <p className="mt-2 text-base leading-relaxed text-pretty text-ink-950">{before}</p>
                </div>
                {after ? (
                  <div className="bg-[#E8F8EE] px-5 py-4">
                    <p className="font-mono text-sm font-semibold uppercase tracking-[0.12em] text-[#116B34]">With ViVID</p>
                    <p className="mt-2 text-base leading-relaxed text-pretty text-ink-950">{after}</p>
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>
      </>
    );
  }

  if (layout.kind === "steps") {
    return (
      <div className="grid items-stretch gap-6 xl:grid-cols-2">
        <div className="min-w-0">
          <BandHeading title={section.title} body={section.body} />
          <div className="mt-6">
            <StepCards points={points} />
          </div>
        </div>
        <div className="flex min-w-0 flex-col">
          <AsideVisual aside={layout.aside} />
        </div>
      </div>
    );
  }

  if (layout.kind === "split") {
    const shot =
      section.title === "What the module contains"
        ? { src: "/images/platform/itsm-incident.png", alt: "Virima ITSM incident management screen.", width: 1256, height: 656 }
        : section.title === "What the portal is for"
          ? { src: "/images/platform/msp-portal.png", alt: "Virima MSP customer portal.", width: 1256, height: 656 }
          : { src: "/images/platform/discovery-architecture.png", alt: "Virima Discovery architecture diagram.", width: 952, height: 630 };
    return (
      <div className="grid items-stretch gap-6 xl:grid-cols-2">
        <div className="min-w-0">
          <BandHeading title={section.title} body={section.body} />
          <PointCards points={points} className="mt-6" />
        </div>
        <div className="flex min-w-0 flex-col">
          <ProductShot {...shot} className="w-full" />
        </div>
      </div>
    );
  }

  return (
    <>
      <BandHeading title={section.title} body={section.body} />
      <PointCards points={points} className={cx("mt-8", layout.kind === "grid" && layout.columns === 3 ? "sm:grid-cols-2 xl:grid-cols-3" : "sm:grid-cols-2")} />
    </>
  );
}

function CitationBand({ title, point }: { title: string; point: string }) {
  const figure = point.match(/(\d+%)/)?.[1];
  const parts = point.split(": ");
  const source = parts.length > 1 ? parts[0] : undefined;
  const claim = parts.length > 1 ? parts.slice(1).join(": ") : point;

  return (
    <>
      <BandHeading title={title} />
      <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card">
        <div className="grid lg:grid-cols-[minmax(0,16rem)_minmax(0,1fr)]">
          <div className="flex flex-col justify-center bg-[#07111F] px-6 py-8 text-white">
            <p className="font-mono text-sm font-semibold uppercase tracking-[0.14em] text-[#10B981]">Cited figure</p>
            {figure ? <p className="mt-3 text-6xl font-semibold tracking-tight">{figure}</p> : <IconBadge name="badge-check" variant="emerald" size="lg" className="mt-3" />}
            {source ? <p className="mt-4 text-base leading-relaxed text-[#E6E7E9]">{source}.</p> : null}
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-8">
            <p className="text-lg leading-relaxed text-pretty text-ink-950">{claim}</p>
          </div>
        </div>
      </div>
    </>
  );
}

export function NumberedNotes({ items }: { items: ReactNode[] }) {
  return (
    <ol className="grid gap-3">
      {items.map((item, index) => (
        <li key={index} className="card flex gap-3 p-4">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#E8F8EE] font-mono text-sm font-semibold text-[#116B34]">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="min-w-0 self-center text-base leading-relaxed text-pretty text-ink-700">{item}</div>
        </li>
      ))}
    </ol>
  );
}
