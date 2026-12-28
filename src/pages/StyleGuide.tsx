import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { BusinessProBanner } from "../components/BusinessProBanner";
import { ArrowIcon, CheckIcon } from "../components/Icons";
import { Seo } from "../components/Seo";
import { ChoiceChip } from "../components/affordance";
import { ThemeToggle, useTheme } from "../components/theme";
import { BUILD_WAVES, PROGRESS_LOG, ROLLOUT, STATUS_FILTERS, type BuildStatus, type StatusFilter } from "../data/buildProgression";
import { INTEGRATION_LOGOS, INTEGRATIONS } from "../data/integrations";
import { NAV } from "../data/nav";
import { cx } from "../lib/cx";
import {
  BADGE_CODE,
  BANNER_CODE,
  BUTTON_CODE,
  CARD_CODE,
  CN_CODE,
  COMPONENTS_JSON,
  CSS_DARK,
  CSS_FILE,
  CSS_ROOT,
  INSTALL_CMD,
  INTEGRATION_CODE,
  NAV_CODE,
  PRICING_CODE,
  THEME_SCRIPT,
} from "../style-guide/handoff";
import { BREAKPOINTS, PRIMITIVES, RADII, SHADOWS, SWATCH_GROUPS, TYPE_SCALE } from "../style-guide/palette";
import { CodeBlock, CopyButton, Dual, GuideSection, SwatchCard } from "../style-guide/widgets";

const SECTIONS = [
  { id: "progression", label: "Build Progression", group: "hub" },
  { id: "overview", label: "Overview & Setup", group: "style" },
  { id: "colors", label: "Color Tokens", group: "style" },
  { id: "type", label: "Typography", group: "style" },
  { id: "layout", label: "Layout, Radii & Motion", group: "style" },
  { id: "tokens", label: "shadcn/ui CSS Tokens", group: "style" },
  { id: "buttons", label: "Buttons & Badges", group: "components" },
  { id: "cards", label: "Cards & Surfaces", group: "components" },
  { id: "navigation", label: "Navigation & Promo Banner", group: "components" },
  { id: "pricing", label: "Pricing & Tables", group: "components" },
  { id: "integrations", label: "Integrations & Logo Plates", group: "components" },
  { id: "a11y", label: "Accessibility & Handoff", group: "components" },
] as const;

const HUB = [
  { id: "progression", group: "hub", index: "01", title: "Build Progression", body: "Weekly rollout from Dec 17, 2026 through the March 16, 2027 handoff." },
  { id: "overview", group: "style", index: "02", title: "Style Guide", body: "Light and dark tokens, type, spacing, radii, shadows, and motion." },
  { id: "buttons", group: "components", index: "03", title: "Component Library", body: "Live shadcn/ui previews with copy-paste CVA for every Virima pattern." },
] as const;

const SAMPLE_NAMES = new Set(["ServiceNow", "JIRA Service Management", "Ivanti", "AWS", "Azure", "Okta"]);

const COMPARE_ROWS = [
  { feature: "IT Discovery", pro: "yes", enterprise: "yes" },
  { feature: "Discovery App Installations", pro: "3", enterprise: "Unlimited" },
  { feature: "Multi-Tenant Portal", pro: "no", enterprise: "yes" },
  { feature: "Private Hosting / On-Prem", pro: "no", enterprise: "Available" },
] as const;

const TOKEN_TABS = [
  { id: "root", label: ":root (Light)", code: CSS_ROOT },
  { id: "dark", label: ".dark (Dark)", code: CSS_DARK },
  { id: "file", label: "Complete CSS File", code: CSS_FILE },
  { id: "script", label: "FOUC-Free Theme Script", code: THEME_SCRIPT },
] as const;

const SPY_LINE = 132;

function sectionThreshold(headerHeight: number) {
  return Math.max(SPY_LINE, headerHeight + 8);
}

function sectionInView(headerHeight: number) {
  const line = sectionThreshold(headerHeight);
  const root = document.documentElement;
  const atBottom = window.scrollY + window.innerHeight >= root.scrollHeight - 4;
  if (atBottom) return SECTIONS[SECTIONS.length - 1].id;

  let current: string = SECTIONS[0].id;
  for (const item of SECTIONS) {
    const node = document.getElementById(item.id);
    if (!node) continue;
    if (node.getBoundingClientRect().top <= line) current = item.id;
  }
  return current;
}

function downloadTokens() {
  const blob = new Blob([CSS_FILE], { type: "text/css" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "virima-shadcn-tokens.css";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export function StyleGuide() {
  const headerRef = useRef<HTMLElement>(null);
  const asideRef = useRef<HTMLElement>(null);
  const lockRef = useRef<string | null>(null);
  const settleRef = useRef(0);
  const { theme } = useTheme();
  const [headerH, setHeaderH] = useState(112);
  const [active, setActive] = useState<string>(SECTIONS[0].id);
  const liveCount = BUILD_WAVES.filter((wave) => wave.status === "live").length;
  const progress = (liveCount / BUILD_WAVES.length) * 100;
  const activeGroup = SECTIONS.find((item) => item.id === active)?.group ?? "hub";
  const dark = theme === "dark";

  const activate = (id: string) => {
    window.clearTimeout(settleRef.current);
    lockRef.current = id;
    setActive(id);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    window.history.replaceState(null, "", `#${id}`);
  };

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const measure = () => setHeaderH(el.getBoundingClientRect().height);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let frame = 0;

    const publish = () => {
      frame = 0;
      if (lockRef.current) return;
      const next = sectionInView(headerH);
      setActive((prev) => (prev === next ? prev : next));
    };

    const requestUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(publish);
    };

    const onScroll = () => {
      const locked = lockRef.current;
      if (locked) {
        window.clearTimeout(settleRef.current);
        settleRef.current = window.setTimeout(() => {
          if (lockRef.current !== locked) return;
          lockRef.current = null;
          publish();
        }, 140);
        return;
      }
      requestUpdate();
    };

    const release = () => {
      if (!lockRef.current) return;
      lockRef.current = null;
      requestUpdate();
    };

    publish();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", requestUpdate);
    window.addEventListener("wheel", release, { passive: true });
    window.addEventListener("touchstart", release, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", requestUpdate);
      window.removeEventListener("wheel", release);
      window.removeEventListener("touchstart", release);
      window.clearTimeout(settleRef.current);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [headerH]);

  useEffect(() => {
    const aside = asideRef.current;
    const link = aside?.querySelector<HTMLElement>(`a[href="#${active}"]`);
    if (!aside || !link) return;
    const linkRect = link.getBoundingClientRect();
    const asideRect = aside.getBoundingClientRect();
    if (linkRect.top < asideRect.top) aside.scrollTop -= asideRect.top - linkRect.top + 8;
    else if (linkRect.bottom > asideRect.bottom) aside.scrollTop += linkRect.bottom - asideRect.bottom + 8;
  }, [active]);

  return (
    <div className="min-h-screen bg-paper text-ink-950" style={{ ["--sg-header" as string]: `${headerH}px` }}>
      <Seo
        title="Virima Website — Design & Build Hub"
        description="Internal Virima design and build hub: weekly rollout, light and dark tokens, and the shadcn/ui component handoff. Prepared by Scott McBride Design."
        robots="noindex, nofollow"
      />
      <a
        href="#guide-main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[80] focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-base focus:font-semibold"
      >
        Skip to content
      </a>
      <header ref={headerRef} className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-[90rem] items-start gap-3 px-4 py-3">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold leading-snug text-ink-950 sm:text-base">
              Virima Design System — shadcn/ui Component Library & Style Guide
            </p>
            <p className="mt-1 text-xs font-medium leading-relaxed text-ink-500 sm:text-sm">
              Wave 1 · Light & Dark Mode · Prepared by Scott McBride Design
            </p>
          </div>
          <ThemeToggle className="shrink-0" />
        </div>
        <div className="border-t border-line px-4 py-2 lg:hidden">
          <label htmlFor="section-jump" className="sr-only">
            Jump to section
          </label>
          <select
            id="section-jump"
            className="field toolbar-control"
            value={active}
            onChange={(event) => activate(event.target.value)}
          >
            {SECTIONS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
      </header>

      <div className="mx-auto flex max-w-[90rem]">
        <aside ref={asideRef} className="sticky top-[var(--sg-header)] hidden h-[calc(100dvh-var(--sg-header))] w-60 shrink-0 overflow-y-auto border-r border-line bg-white py-4 lg:block">
          <p className="px-4 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-ink-500">On this page</p>
          <nav aria-label="Design hub sections" className="mt-2">
            <ul>
              {SECTIONS.map((item) => {
                const on = active === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={on ? "location" : undefined}
                      onClick={(event) => {
                        event.preventDefault();
                        activate(item.id);
                      }}
                      className={cx(
                        "relative block border-l-[3px] px-4 py-2 text-sm leading-snug",
                        on ? "font-semibold" : "border-transparent font-medium text-ink-700 hover:bg-paper hover:text-ink-950",
                      )}
                      style={
                        on
                          ? {
                              borderLeftColor: dark ? "#34D399" : "#15803D",
                              background: dark ? "rgba(16, 185, 129, 0.16)" : "#E8F8EE",
                              color: dark ? "#F4F8FC" : "#07111F",
                            }
                          : undefined
                      }
                    >
                      {on ? (
                        <span
                          aria-hidden="true"
                          className="absolute inset-y-0 left-0 w-1"
                          style={{ background: dark ? "#34D399" : "#15803D" }}
                        />
                      ) : null}
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        <main id="guide-main" tabIndex={-1} className="min-w-0 flex-1 outline-none">
          <div className="border-b border-line bg-white">
            <div className="h-1 bg-pine" />
            <div className="px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
              <p className="kicker">Website build progression</p>
              <h1 className="mt-2 max-w-4xl text-4xl font-semibold leading-[1.12] tracking-tight text-balance text-ink-950 sm:text-5xl">
                Virima Website — Design & Build Hub
              </h1>
              <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink-700">
                The front-end handoff for Wave 1. Weekly rollout, the light and dark style guide, and a live component library
                for shadcn/ui. Prepared by Scott McBride Design in the new build environment.
              </p>
              <div className="mt-6 rounded-2xl border border-line bg-paper p-4">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex min-w-0 flex-wrap items-center gap-2">
                    <p className="pro-live">
                      <span className="live-dot" aria-hidden="true" />
                      Live
                    </p>
                    <p className="min-w-0 text-sm font-semibold leading-snug text-ink-950 sm:text-base">{ROLLOUT.summary}</p>
                  </div>
                  <div className="w-full shrink-0 lg:w-56">
                    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-ink-500">
                      <span>Rollout</span>
                      <span>
                        {liveCount} / {BUILD_WAVES.length} live
                      </span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-ink-100" role="meter" aria-valuemin={0} aria-valuemax={BUILD_WAVES.length} aria-valuenow={liveCount} aria-label="Waves live">
                      <div className="h-full rounded-full bg-pine" style={{ width: `${progress}%` }} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-4 grid gap-3 md:grid-cols-3">
                {HUB.map((card) => {
                  const on = activeGroup === card.group;
                  return (
                    <a
                      key={card.id}
                      href={`#${card.id}`}
                      onClick={(event) => {
                        event.preventDefault();
                        activate(card.id);
                      }}
                      aria-current={on ? "location" : undefined}
                      className={cx("rise-card rounded-2xl border bg-white p-5 shadow-card", on ? "border-pine" : "border-line")}
                    >
                      <p className="font-mono text-sm font-semibold text-pine">{card.index}</p>
                      <h2 className="mt-2 text-xl font-semibold tracking-tight">{card.title}</h2>
                      <p className="mt-2 text-base leading-relaxed text-ink-700">{card.body}</p>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="px-4 sm:px-6 lg:px-8">
            <Progression />
            <Overview />
            <Colors />
            <Type />
            <LayoutMotion />
            <Tokens />
            <Buttons />
            <Cards />
            <NavigationSpec />
            <PricingSpec />
            <IntegrationSpec />
            <A11y />
          </div>
        </main>
      </div>

      <footer className="border-t border-line bg-white">
        <div className="mx-auto flex max-w-[90rem] flex-col gap-2 px-4 py-6 text-sm leading-relaxed text-ink-700 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>Prepared by Scott McBride Design</p>
          <p>Wave 1 · Light & Dark Mode · Design & Build Hub</p>
        </div>
      </footer>
    </div>
  );
}

function StatusBadge({ status, label }: { status: BuildStatus; label: string }) {
  if (status === "live") {
    return (
      <span className="pro-live">
        <span className="live-dot" aria-hidden="true" />
        {label}
      </span>
    );
  }
  if (status === "up-next") {
    return (
      <span className="inline-flex min-h-8 items-center rounded-full border border-[#38BDF8] bg-white px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-ink-950">
        {label}
      </span>
    );
  }
  return (
    <span className="inline-flex min-h-8 items-center rounded-full border border-line bg-paper px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-ink-700">
      {label}
    </span>
  );
}

function Progression() {
  const [filter, setFilter] = useState<StatusFilter>("all");
  const visible = BUILD_WAVES.filter((wave) => filter === "all" || wave.status === filter);

  return (
    <GuideSection
      id="progression"
      kicker="01 · Weekly rollout"
      title="Website build progression"
      lede="Eight sections, from the Wave 1 prototype through the March 16, 2027 engineering handoff. Filter the timeline, then open a live route."
    >
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter the rollout">
        {STATUS_FILTERS.map((item) => {
          const count = item.id === "all" ? BUILD_WAVES.length : BUILD_WAVES.filter((wave) => wave.status === item.id).length;
          return (
            <ChoiceChip key={item.id} active={filter === item.id} onClick={() => setFilter(item.id)}>
              {item.label} {count}
            </ChoiceChip>
          );
        })}
      </div>
      <ol className="mt-5 space-y-4">
        {visible.map((wave, index) => (
          <li key={wave.id} className="card p-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-sm font-semibold text-pine">{String(index + 1).padStart(2, "0")}</span>
              <StatusBadge status={wave.status} label={wave.statusLabel} />
              <p className="font-mono text-xs text-ink-500">{wave.window}</p>
            </div>
            <h3 className="mt-3 text-xl font-semibold tracking-tight text-ink-950">{wave.title}</h3>
            <ul className="mt-3 space-y-2">
              {wave.highlights.map((item) => (
                <li key={item} className="flex gap-2 text-base leading-relaxed text-ink-700">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-pine" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            {wave.pages ? (
              <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                {wave.pages.map((page) => (
                  <Link key={page.href} to={page.href} className="btn-line">
                    Preview {page.label} page
                    <span className="nudge-x" aria-hidden="true">
                      →
                    </span>
                  </Link>
                ))}
              </div>
            ) : null}
          </li>
        ))}
      </ol>
      {visible.length === 0 ? <p className="mt-4 text-base text-ink-700">No waves match that filter.</p> : null}

      <div className="card mt-6 p-5">
        <h3 className="text-xl font-semibold tracking-tight">Weekly progress log</h3>
        <p className="mt-2 max-w-3xl text-base leading-relaxed text-ink-700">
          Append a <span className="font-mono text-sm">ProgressEntry</span> to <span className="font-mono text-sm">PROGRESS_LOG</span> in{" "}
          <span className="font-mono text-sm">src/data/buildProgression.ts</span> when a week ships. Newest entry stays first.
        </p>
        <ol className="mt-4 space-y-4">
          {PROGRESS_LOG.map((entry) => (
            <li key={entry.date} className="border-t border-line pt-4">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-pine">{entry.date}</p>
              <p className="mt-1 text-lg font-semibold leading-snug text-ink-950">{entry.title}</p>
              <ul className="mt-2 space-y-1.5">
                {entry.notes.map((note) => (
                  <li key={note} className="text-base leading-relaxed text-ink-700">
                    {note}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </GuideSection>
  );
}

function Overview() {
  return (
    <GuideSection
      id="overview"
      kicker="02 · Architecture"
      title="shadcn/ui architecture and CLI setup"
      lede="Wave 1 is a Vite app. The March 16 handoff targets a shadcn/ui project with the same color, type, and motion values."
    >
      <div className="grid gap-4 lg:grid-cols-2">
        <article className="card p-5">
          <h3 className="text-lg font-semibold tracking-tight">This repository</h3>
          <ul className="mt-3 space-y-2 text-base leading-relaxed text-ink-700">
            <li>Vite 6, React 18, React Router 6</li>
            <li>Tailwind CSS 3.4, darkMode class</li>
            <li>Plus Jakarta Sans and IBM Plex Mono</li>
            <li>
              Class joiner <span className="font-mono text-sm">cx()</span> in src/lib/cx.ts
            </li>
            <li>Tokens in tailwind.config.cjs and src/index.css</li>
          </ul>
        </article>
        <article className="card p-5">
          <h3 className="text-lg font-semibold tracking-tight">shadcn/ui handoff</h3>
          <ul className="mt-3 space-y-2 text-base leading-relaxed text-ink-700">
            <li>Next.js App Router</li>
            <li>Tailwind CSS</li>
            <li>Radix UI primitives</li>
            <li>lucide-react</li>
            <li>class-variance-authority</li>
            <li>clsx + tailwind-merge cn() helper</li>
          </ul>
        </article>
      </div>

      <div className="card mt-4 min-w-0 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-semibold">components.json</h3>
          <CopyButton text={COMPONENTS_JSON} label="Copy JSON" />
        </div>
        <div className="mt-3">
          <CodeBlock code={COMPONENTS_JSON} />
        </div>
      </div>

      <div className="card mt-4 min-w-0 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-semibold">Install command</h3>
          <CopyButton text={INSTALL_CMD} label="Copy command" />
        </div>
        <pre
          className="mt-3 max-w-full overflow-x-auto rounded-xl p-4 font-mono text-xs leading-relaxed"
          style={{ background: "#07111F", color: "#E7EEF6" }}
        >
          <code className="whitespace-pre">{INSTALL_CMD}</code>
        </pre>
      </div>

      <div className="mt-4 max-w-full overflow-x-auto rounded-2xl border border-line bg-white">
        <table className="w-full min-w-[36rem] text-left text-sm">
          <caption className="sr-only">Virima patterns mapped to shadcn/ui primitives</caption>
          <thead className="border-b border-line bg-paper font-mono text-xs uppercase tracking-[0.12em] text-ink-500">
            <tr>
              <th className="px-4 py-3 font-medium">Virima pattern</th>
              <th className="px-4 py-3 font-medium">shadcn/ui primitive</th>
              <th className="px-4 py-3 font-medium">Source in this repo</th>
            </tr>
          </thead>
          <tbody>
            {PRIMITIVES.map((row) => (
              <tr key={row.pattern} className="border-b border-line last:border-0">
                <td className="px-4 py-3 font-semibold text-ink-950">{row.pattern}</td>
                <td className="px-4 py-3 text-ink-700">{row.primitive}</td>
                <td className="px-4 py-3 font-mono text-xs text-ink-700">{row.source}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4">
        <CodeBlock code={CN_CODE} />
      </div>
    </GuideSection>
  );
}

function Colors() {
  return (
    <GuideSection
      id="colors"
      kicker="03 · Color"
      title="Color system"
      lede="Every swatch is a value already shipping in Tailwind or src/index.css. The large chip follows the live theme. Light and dark stay side by side. Click a card to copy the live hex."
    >
      <div className="space-y-8">
        {SWATCH_GROUPS.map((group) => (
          <div key={group.id}>
            <h3 className="text-lg font-semibold tracking-tight">{group.title}</h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {group.swatches.map((swatch) => (
                <SwatchCard key={swatch.name} swatch={swatch} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </GuideSection>
  );
}

function Type() {
  return (
    <GuideSection
      id="type"
      kicker="04 · Type"
      title="Typography and type scale"
      lede="Plus Jakarta Sans is the sans family (400, 500, 600, 700, 800). IBM Plex Mono is the mono family (400 and 500 loaded in main.tsx). Banner pills request mono 700, which the browser will synthesize from 500."
    >
      <div className="grid gap-3 md:grid-cols-2">
        <article className="card p-5">
          <p className="kicker">Sans</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight">Plus Jakarta Sans</p>
          <p className="mt-2 text-base text-ink-700">400 · 500 · 600 · 700 · 800</p>
        </article>
        <article className="card p-5">
          <p className="kicker">Mono</p>
          <p className="mt-3 font-mono text-3xl font-medium tracking-tight">IBM Plex Mono</p>
          <p className="mt-2 font-mono text-base text-ink-700">400 · 500</p>
        </article>
      </div>
      <div className="mt-2">
        {TYPE_SCALE.map((item) => (
          <div key={item.id} className="grid gap-4 border-b border-line py-6 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start">
            <div className="min-w-0">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink-500">{item.name}</p>
              {"kicker" in item && item.kicker ? (
                <p className="kicker mt-3">{item.sample}</p>
              ) : item.id === "price" && "className" in item ? (
                <p className="mt-3 flex flex-wrap items-end gap-2">
                  <span className={item.className}>{item.sample}</span>
                  <span className="mb-1 text-lg font-medium text-ink-500">/mo</span>
                </p>
              ) : (
                <p className={cx("mt-3 text-balance", "className" in item ? item.className : undefined)}>
                  {item.sample}
                  {"accent" in item ? <span className="mt-1 block text-pine">{item.accent}</span> : null}
                </p>
              )}
            </div>
            <ul className="space-y-1 font-mono text-xs leading-relaxed text-ink-700">
              {item.spec.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </GuideSection>
  );
}

function LayoutMotion() {
  const [open, setOpen] = useState(true);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduce(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  return (
    <GuideSection
      id="layout"
      kicker="05 · Layout"
      title="Spacing, radii, elevation, and motion"
      lede="Containers stay at max-w-7xl (80rem) with px-4. The signature ease is cubic-bezier(0.22, 1, 0.36, 1). Desktop navigation starts at 1280px."
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {BREAKPOINTS.map((item) => (
          <article key={item.name} className="card p-4">
            <p className="font-mono text-sm font-semibold text-pine">{item.name}</p>
            <p className="mt-1 text-2xl font-semibold tracking-tight">{item.value}</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-700">{item.note}</p>
          </article>
        ))}
      </div>

      <h3 className="mt-8 text-lg font-semibold">Radius scale</h3>
      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {RADII.map((item) => (
          <article key={item.name} className="card p-3">
            <div className="h-16 border border-line bg-pine-soft" style={{ borderRadius: item.value }} />
            <p className="mt-2 text-sm font-semibold">{item.name}</p>
            <p className="font-mono text-xs text-ink-500">{item.value}</p>
            <p className="mt-1 text-xs leading-relaxed text-ink-700">{item.note}</p>
          </article>
        ))}
      </div>

      <h3 className="mt-8 text-lg font-semibold">Elevation</h3>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        {SHADOWS.map((item) => {
          const dark = item.name.includes("dark");
          return (
            <article
              key={item.name}
              className="rounded-2xl p-4"
              style={{
                background: dark ? "#112236" : "#FFFFFF",
                color: dark ? "#F4F8FC" : "#07111F",
                boxShadow: item.value,
                border: dark ? "1px solid rgba(148, 198, 228, 0.14)" : "1px solid #E2E8EF",
              }}
            >
              <p className="text-base font-semibold">{item.name}</p>
              <p className="mt-1 font-mono text-xs leading-relaxed" style={{ color: dark ? "#B5C6D8" : "#3E5166" }}>
                {item.note}
              </p>
              <p className="mt-2 break-words font-mono text-[11px] leading-relaxed" style={{ color: dark ? "#7E97B0" : "#3E5166" }}>
                {item.value}
              </p>
            </article>
          );
        })}
      </div>

      <h3 className="mt-8 text-lg font-semibold">Live motion</h3>
      <p className="mt-2 text-sm text-ink-700">
        {reduce ? "prefers-reduced-motion is on. Transitions and the carousel interval are paused." : "prefers-reduced-motion is off. Hover the card and the arrow."}
      </p>
      <div className="mt-3 grid gap-3 lg:grid-cols-2">
        <article className="rise-card card p-5">
          <p className="kicker">Hover lift</p>
          <h3 className="rise-mark mt-2 text-xl font-semibold tracking-tight">Emerald glow card</h3>
          <p className="mt-2 text-base leading-relaxed text-ink-700">
            translateY(-4px) in 320ms, with the radial emerald wash and the dark-mode green ring.
          </p>
        </article>
        <div className="card flex flex-col justify-center gap-3 p-5">
          <button type="button" className="btn-primary w-fit">
            Arrow nudge
            <ArrowIcon />
          </button>
          <p className="text-sm leading-relaxed text-ink-700">.nudge-x moves 4px on hover over 280ms.</p>
          <button type="button" className="pro-toggle w-fit" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
            {open ? "Hide offer" : "Show offer"}
          </button>
          <div className={cx("offer-fold", open && "is-open")}>
            <div>
              <p className="pt-2 text-sm leading-relaxed text-ink-700">
                Collapsible grid-template-rows runs 420ms on the same ease. Opacity fades in 260ms.
              </p>
            </div>
          </div>
        </div>
        <CarouselSpec paused={reduce} />
        <article className="card flex items-center gap-4 p-5">
          <div className="relative h-24 w-24 shrink-0">
            <img src="/assets/virima-holiday-bow.png" alt="" className="h-full w-full object-contain" />
            <span className="bow-sparkle absolute left-[8%] top-[12%] h-3 w-3">
              <svg viewBox="-12 -12 24 24" className="h-full w-full" aria-hidden="true">
                <path d="M0-10L1.6-1.6 10 0 1.6 1.6 0 10-1.6 1.6-10 0-1.6-1.6Z" fill="#F7FEE7" />
              </svg>
            </span>
          </div>
          <div className="min-w-0">
            <p className="text-base font-semibold">Sparkle</p>
            <p className="mt-1 text-sm leading-relaxed text-ink-700">
              bow-twinkle runs 3.1s, scale 0.68 to 1, rotate 0 to 18deg. Reduced motion holds the sparkle at opacity 0.8 with no animation.
            </p>
          </div>
        </article>
      </div>
    </GuideSection>
  );
}

function CarouselSpec({ paused }: { paused: boolean }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % 2), 5000);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <div className="card overflow-hidden p-4">
      <p className="text-base font-semibold">5-second carousel</p>
      <p className="mt-1 text-sm leading-relaxed text-ink-700">hero-track uses translate3d and a 650ms ease. The interval is 5000ms.</p>
      <div className="mt-3 overflow-hidden rounded-2xl border border-line">
        <div className="hero-track" style={{ transform: `translate3d(-${index * 100}%, 0, 0)` }}>
          <div className="flex min-h-24 flex-[0_0_100%] items-center bg-pine-soft px-4 text-base font-semibold text-ink-950">Slide 01 · ViVID™</div>
          <div className="flex min-h-24 flex-[0_0_100%] items-center bg-ink-100 px-4 text-base font-semibold text-ink-950">Slide 02 · Business Pro</div>
        </div>
      </div>
    </div>
  );
}

function Tokens() {
  const [tab, setTab] = useState<(typeof TOKEN_TABS)[number]["id"]>("root");
  const current = TOKEN_TABS.find((item) => item.id === tab) ?? TOKEN_TABS[0];

  return (
    <GuideSection
      id="tokens"
      kicker="06 · Tokens"
      title="Drop-in virima-shadcn-tokens.css"
      lede="Space-separated HSL values for shadcn/ui. Use them as hsl(var(--token)). The download is built in the browser from these exact strings."
    >
      <div className="flex flex-wrap items-center gap-2">
        <div role="tablist" aria-label="Token file sections" className="flex flex-wrap gap-1">
          {TOKEN_TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              className={cx("min-h-11 rounded-full px-3 text-sm font-semibold", tab === item.id ? "bg-pine text-white" : "bg-white text-ink-700")}
              onClick={() => setTab(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <CopyButton text={current.code} />
        <button type="button" className="btn-primary" onClick={downloadTokens}>
          Download virima-shadcn-tokens.css
        </button>
      </div>
      <div className="mt-4" role="tabpanel">
        <CodeBlock code={current.code} />
      </div>
    </GuideSection>
  );
}

function Buttons() {
  return (
    <GuideSection id="buttons" kicker="07 · Controls" title="Buttons, badges, and status pills" lede="These previews use the shipping classes, so the theme toggle repaints them.">
      <div className="space-y-4">
        <Dual
          title="Buttons"
          code={BUTTON_CODE}
          preview={
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <button type="button" className="btn-primary">
                  Primary
                </button>
                <button type="button" className="btn-line">
                  Secondary outline
                </button>
                <button type="button" className="btn bg-transparent text-ink-700 hover:bg-paper">
                  Ghost
                </button>
                <button type="button" className="btn-primary" disabled>
                  Disabled
                </button>
              </div>
              <div className="rounded-2xl bg-ink-950 p-4">
                <button type="button" className="btn-dark">
                  Dark / Navy
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button type="button" className="btn-primary min-h-9 px-3">
                  Small
                </button>
                <button type="button" className="btn-primary">
                  Default
                </button>
                <button type="button" className="btn-primary px-5 py-3 text-base">
                  Large
                </button>
              </div>
              <button type="button" className="pro-cta sm:w-auto">
                <span className="promo-sheen" aria-hidden="true" />
                <span className="relative z-[1]">Explore Now</span>
                <span className="nudge-x relative z-[1]" aria-hidden="true">
                  →
                </span>
              </button>
              <p className="text-sm leading-relaxed text-ink-700">
                Small is min-h-9, the theme toggle height. Default is the 44px .btn. Large matches the promo padding. Below 768px, .btn copy is 1rem.
              </p>
            </div>
          }
        />
        <Dual
          title="Badges"
          code={BADGE_CODE}
          preview={
            <div className="flex flex-col items-start gap-3">
              <p className="pro-live">
                <span className="live-dot" aria-hidden="true" />
                BUSINESS PRO EDITION
              </p>
              <p className="pro-gold">INTRO PRICING ENDS DECEMBER 31</p>
              <span className="pro-save">Save $63</span>
              <div className="flex flex-wrap gap-2">
                <ChoiceChip active onClick={() => undefined}>
                  ITSM
                </ChoiceChip>
                <ChoiceChip active={false} onClick={() => undefined}>
                  Cloud
                </ChoiceChip>
                <ChoiceChip active={false} onClick={() => undefined}>
                  SSO/SAML
                </ChoiceChip>
              </div>
            </div>
          }
        />
      </div>
    </GuideSection>
  );
}

function Cards() {
  return (
    <GuideSection id="cards" kicker="08 · Surfaces" title="Cards and surfaces" lede="Feature, hover, Trusted Runtime Truth, and the homepage KPI treatment.">
      <Dual
        title="Cards"
        code={CARD_CODE}
        preview={
          <div className="grid gap-3 lg:grid-cols-2">
            <article className="card p-5">
              <p className="font-mono text-sm text-pine">01</p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight">Discover with Authority</h3>
              <p className="mt-2 text-base leading-relaxed text-ink-700">
                Track where every attribute originated and let Virima resolve source conflicts.
              </p>
            </article>
            <article className="rise-card card p-5">
              <p className="kicker">Hover</p>
              <h3 className="rise-mark mt-2 text-xl font-semibold tracking-tight">Elevated feature card</h3>
              <p className="mt-2 text-base leading-relaxed text-ink-700">Hover to lift 4px and reveal the emerald glow.</p>
            </article>
            <article className="rise-card rounded-3xl border-2 border-pine bg-white p-5 shadow-card lg:col-span-2">
              <p className="kicker">Trusted Runtime Truth</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                Trusted Runtime Truth <span className="text-pine">for Agentic IT</span>
              </h3>
              <p className="mt-2 max-w-3xl text-base leading-relaxed text-ink-700">
                Multi-source discovery and ViVID™ Service Maps show what exists, how it is connected, what changed, and who owns it.
              </p>
            </article>
            <div className="grid gap-3 sm:grid-cols-3 lg:col-span-2">
              {[
                ["60min", "Time to First Map"],
                ["100%", "Attribute authority"],
                ["0", "Duplicates"],
              ].map(([value, label]) => (
                <article key={label} className="rounded-2xl bg-ink-950 p-4 text-white">
                  <p className="font-mono text-sm uppercase tracking-[0.14em] text-mint">{label}</p>
                  <p className="mt-2 text-4xl font-semibold tracking-tight">{value}</p>
                </article>
              ))}
            </div>
          </div>
        }
      />
    </GuideSection>
  );
}

function NavigationSpec() {
  const [menu, setMenu] = useState<string | null>(null);
  const [sheet, setSheet] = useState(false);

  return (
    <GuideSection
      id="navigation"
      kicker="09 · Chrome"
      title="Navigation, utility bar, and promo banner"
      lede="Eight desktop items, the utility bar, and the collapsible Business Pro banner. The banner below is the shipping component."
    >
      <div className="space-y-4">
        <Dual
          title="Navigation"
          code={NAV_CODE}
          preview={
            <div className="overflow-hidden rounded-2xl border border-line">
              <div className="flex flex-wrap items-center justify-end gap-3 border-b border-line px-3 py-2">
                {["Customer Sign-In", "Partner Portal", "Support"].map((label) => (
                  <span key={label} className="text-sm font-semibold text-ink-700">
                    {label}
                  </span>
                ))}
                <ThemeToggle />
              </div>
              <div className="flex flex-wrap items-center gap-1 px-2 py-2">
                {NAV.map((item) =>
                  item.children ? (
                    <button
                      key={item.label}
                      type="button"
                      className={cx(
                        "nav-link inline-flex min-h-11 items-center gap-1 rounded-full px-2.5 text-sm font-semibold",
                        menu === item.label ? "bg-paper text-ink-950" : "text-ink-700",
                      )}
                      aria-expanded={menu === item.label}
                      onClick={() => setMenu((current) => (current === item.label ? null : item.label))}
                    >
                      {item.label}
                    </button>
                  ) : (
                    <span key={item.label} className="nav-link inline-flex min-h-11 items-center rounded-full px-2.5 text-sm font-semibold text-ink-700">
                      {item.label}
                    </span>
                  ),
                )}
                <button type="button" className="btn-primary ml-auto">
                  Schedule Demo
                  <ArrowIcon />
                </button>
              </div>
              {menu ? (
                <div className="border-t border-line p-3">
                  <p className="font-mono text-xs uppercase tracking-[0.12em] text-ink-500">{menu}</p>
                  <ul className="mt-2 grid gap-1 sm:grid-cols-2">
                    {NAV.find((item) => item.label === menu)?.children?.map((child) => (
                      <li key={child.label} className="nav-drop rounded-xl px-3 py-2 hover:bg-paper">
                        <span className="block text-sm font-semibold">{child.label}</span>
                        {child.note ? <span className="block text-xs text-ink-500">{child.note}</span> : null}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              <div className="border-t border-line p-3">
                <button type="button" className="btn-line" aria-expanded={sheet} onClick={() => setSheet((value) => !value)}>
                  {sheet ? "Close mobile sheet" : "Open mobile sheet"}
                </button>
                {sheet ? (
                  <ul className="mt-3 divide-y divide-line rounded-xl border border-line">
                    {NAV.map((item) => (
                      <li key={item.label} className="px-3 py-3 text-base font-semibold">
                        {item.label}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </div>
          }
        />
        <Dual
          title="Banner"
          code={BANNER_CODE}
          preview={
            <div>
              <div className="overflow-hidden rounded-2xl border border-line">
                <BusinessProBanner />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-700">
                localStorage key virima-pro-banner stores open or closed. The collapsed bar is min-height 2.5rem (40px) with an inset #0EA444 ribbon. Hide offer and Show offer set aria-expanded.
              </p>
            </div>
          }
        />
      </div>
    </GuideSection>
  );
}

function Mark({ value }: { value: string }) {
  if (value === "yes") {
    return (
      <span className="inline-flex text-pine">
        <CheckIcon className="h-4 w-4" />
        <span className="sr-only">Included</span>
      </span>
    );
  }
  if (value === "no") {
    return (
      <span className="font-semibold text-ink-500">
        <span aria-hidden="true">—</span>
        <span className="sr-only">Not included</span>
      </span>
    );
  }
  return <span>{value}</span>;
}

function PricingSpec() {
  return (
    <GuideSection id="pricing" kicker="10 · Pricing" title="Pricing cards and comparison matrix" lede="Business Pro is the highlighted tier at $395 against the $458 list price. Enterprise stays the standard card.">
      <Dual
        title="Pricing"
        code={PRICING_CODE}
        preview={
          <div>
            <div className="grid gap-3 lg:grid-cols-2">
              <article className="rise-card flex flex-col rounded-3xl border-2 border-pine bg-white p-5 shadow-card">
                <p className="kicker">Business Pro</p>
                <p className="mt-3 flex flex-wrap items-end gap-2">
                  <span className="plan-price text-5xl font-semibold tracking-tight">$395</span>
                  <s className="mb-1 text-lg text-ink-500">
                    <span className="sr-only">Previous price </span>$458
                  </s>
                  <span className="mb-1 text-lg font-medium text-ink-500">/mo</span>
                </p>
                <span className="pro-save mt-3 w-fit">Save $63</span>
                <p className="mt-2 text-sm font-medium text-ink-700">Billed annually · $4,740/yr</p>
                <button type="button" className="btn-primary mt-5">
                  Get started
                </button>
              </article>
              <article className="card rise-card flex flex-col p-5">
                <p className="kicker">Enterprise</p>
                <p className="mt-3 text-5xl font-semibold tracking-tight">Custom</p>
                <p className="mt-2 text-sm text-ink-700">Scoped to your asset count</p>
                <button type="button" className="btn-line mt-5">
                  Request a quote
                </button>
              </article>
            </div>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-line">
              <table className="w-full min-w-[32rem] text-left text-sm">
                <caption className="sr-only">Business Pro and Enterprise comparison sample</caption>
                <thead className="border-b border-line bg-paper">
                  <tr>
                    <th className="px-3 py-3 font-semibold">Feature</th>
                    <th className="px-3 py-3 font-semibold">Business Pro</th>
                    <th className="px-3 py-3 font-semibold">Enterprise</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARE_ROWS.map((row) => (
                    <tr key={row.feature} className="compare-row border-b border-line last:border-0">
                      <th className="px-3 py-3 font-medium" scope="row">
                        {row.feature}
                      </th>
                      <td className="px-3 py-3">
                        <Mark value={row.pro} />
                      </td>
                      <td className="px-3 py-3">
                        <Mark value={row.enterprise} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink-700">
              The live pricing page renders “no” as ✕ in PlanMark. This handoff uses a dash for the same not-included state.
            </p>
          </div>
        }
      />
    </GuideSection>
  );
}

function IntegrationSpec() {
  const samples = useMemo(() => INTEGRATIONS.filter((item) => SAMPLE_NAMES.has(item.name)), []);
  const categories = useMemo(() => ["All", ...Array.from(new Set(samples.map((item) => item.category)))], [samples]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const visible = samples.filter((item) => {
    const categoryOk = category === "All" || item.category === category;
    const needle = query.trim().toLowerCase();
    const textOk = !needle || `${item.name} ${item.category}`.toLowerCase().includes(needle);
    return categoryOk && textOk;
  });

  return (
    <GuideSection
      id="integrations"
      kicker="11 · Logos"
      title="Integrations search, filters, and frosted logo plates"
      lede="Multi-color partner marks sit on .logo-plate. In dark mode that plate is rgba(255, 255, 255, 0.96) with a 0.85rem radius. The bg-white/95 utility is remapped to a dark scrim and is only for chrome such as the header."
    >
      <Dual
        title="Integrations"
        code={INTEGRATION_CODE}
        preview={
          <div>
            <label htmlFor="guide-integration-search" className="sr-only">
              Search connectors
            </label>
            <input
              id="guide-integration-search"
              className="field toolbar-control"
              type="search"
              placeholder="Search connectors"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Sample categories">
              {categories.map((item) => (
                <ChoiceChip key={item} active={category === item} onClick={() => setCategory(item)}>
                  {item}
                </ChoiceChip>
              ))}
            </div>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {visible.map((item) => (
                <li key={item.name} className="card rise-card p-4">
                  <div className="logo-plate flex h-14 w-fit max-w-full items-center">
                    <img src={INTEGRATION_LOGOS[item.name]} alt="" className="max-h-10 w-auto max-w-[11rem] object-contain" />
                  </div>
                  <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-pine">{item.category}</p>
                  <h3 className="mt-1 text-lg font-semibold">{item.name}</h3>
                </li>
              ))}
            </ul>
            {visible.length === 0 ? <p className="mt-3 text-base text-ink-700">No connectors match that filter.</p> : null}
          </div>
        }
      />
    </GuideSection>
  );
}

function A11y() {
  const items = [
    "Monochrome wordmarks: virima-header.svg on light, virima-footer.svg on dark. Logo.tsx swaps to the footer file when the theme is dark.",
    "Multi-color partner PNGs use .logo-plate: rgba(255, 255, 255, 0.96), radius 0.85rem, 1px rgba(15, 23, 42, 0.08) border. Do not put those files on bg-white/95. Dark mode remaps that utility to rgba(7, 17, 28, 0.92).",
    "Keep partner marks as local PNGs. Do not hotlink external SVGs. Safari drops those marks. First-party wordmarks stay the local SVG files in /assets/logos.",
    "Keyboard focus is a 2px outline, offset 3px. Light color #07111F. Dark color #34D399. The shadcn equivalent is focus-visible:ring-2 focus-visible:ring-ring with --ring set to those same colors.",
    "The promo banner toggle and every nav dropdown set aria-expanded. The mobile drawer sets aria-controls=\"mobile-nav\".",
    "White on #15803D is 5.02:1. White on #10B981 is 2.54:1 and fails. White on the dark gradient stop #059669 is 3.77:1. Keep white labels on #065F46 (7.68:1) or #047857 (5.48:1). Gold ink #78350F on #F59E0B is 4.22:1; the #FDE68A end of that pill is 7.28:1.",
    "Body copy stays at least 16px below 768px, inputs stay 16px, and .btn targets stay at least 44px tall.",
    "prefers-reduced-motion in src/index.css removes lifts, sheens, the carousel transition, sparkle, and the banner pulse.",
    "This route is /style-guide. It is not in the 8-item customer nav. The page sets robots to noindex, nofollow.",
  ];

  return (
    <GuideSection
      id="a11y"
      kicker="12 · Handoff"
      title="Dark mode assets, logos, and accessibility"
      lede="Check these before the March 16 sign-off. Ratios below were measured from the hex values in this repo."
    >
      <div className="grid gap-3 lg:grid-cols-3">
        <figure className="card p-4">
          <img src="/assets/logos/virima-header.svg" alt="Virima wordmark for light backgrounds" className="h-8 w-auto" />
          <figcaption className="mt-3 text-sm leading-relaxed text-ink-700">Light wordmark, virima-header.svg.</figcaption>
        </figure>
        <figure className="rounded-2xl p-4" style={{ background: "#07111F" }}>
          <img src="/assets/logos/virima-footer.svg" alt="Virima wordmark for dark backgrounds" className="h-8 w-auto" />
          <figcaption className="mt-3 text-sm leading-relaxed" style={{ color: "#F4F8FC" }}>
            Dark wordmark, virima-footer.svg on #07111F.
          </figcaption>
        </figure>
        <figure className="rounded-2xl p-4" style={{ background: "#07111C" }}>
          <div
            className="flex h-14 w-fit items-center"
            style={{
              background: "rgba(255, 255, 255, 0.96)",
              borderRadius: "0.85rem",
              border: "1px solid rgba(15, 23, 42, 0.08)",
              padding: "0.35rem 0.7rem",
            }}
          >
            <img src="/assets/logos/integrations/servicenow.png" alt="" className="max-h-10 w-auto" />
          </div>
          <figcaption className="mt-3 text-sm leading-relaxed" style={{ color: "#B5C6D8" }}>
            Frosted plate on a dark canvas. The live cards above use the .logo-plate class.
          </figcaption>
        </figure>
      </div>
      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li key={item} className="card flex gap-3 p-4">
            <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-pine" />
            <p className="text-base leading-relaxed text-ink-700">{item}</p>
          </li>
        ))}
      </ul>
      <button type="button" className="btn-primary mt-4">
        Focus me
      </button>
    </GuideSection>
  );
}
