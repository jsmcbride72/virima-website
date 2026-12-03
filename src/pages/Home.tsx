import { useState } from "react";
import { Link } from "react-router-dom";
import { STORIES } from "../content";
import { SelectMark, TapHint } from "../components/affordance";
import { ArrowIcon, CheckIcon } from "../components/Icons";
import { ProofBar } from "../components/ProofBar";
import { Section, SectionHeading } from "../components/Section";
import { Seo } from "../components/Seo";
import { TourModal } from "../components/TourModal";
import { VividMap } from "../components/VividMap";
import { StaleVsRuntimeVisual, StudioFrame, VISUALS, VividSixViewsVisual } from "../components/visuals";
import { cx } from "../lib/cx";

const STEPS = [
  {
    id: "discover",
    title: "Discover",
    summary: "Scan the estate. Keep the source of every attribute.",
    points: [
      "Agent-based discovery on Windows, macOS, and Linux, plus agentless scans with 140+ probes.",
      "API discovery for AWS, Azure, VMware, and the rest of the control plane.",
      "Scheduled and on-demand scans. Conflicts resolve by authority rules, not by whichever scan finished last.",
    ],
  },
  {
    id: "map",
    title: "Map",
    summary: "Your team names the service. ViVID draws what it depends on.",
    points: [
      "Service definitions are set in the Virima UI or imported from CSV. They are not inferred.",
      "Dependencies under that definition are built from discovery and refreshed as scans land.",
      "Six views — business, application, communication, cloud, network, and topology — share one model.",
    ],
  },
  {
    id: "act",
    title: "Act",
    summary: "See incidents, changes, and NIST NVD findings on the map before the window.",
    points: [
      "Blast radius is visible before approval, not in the incident channel after it.",
      "Open incidents and pending changes sit on the CIs they touch.",
      "ServiceNow, Jira Service Management, and Ivanti keep the workflow. Virima keeps the truth under it.",
    ],
  },
] as const;

const SCENARIOS = [
  {
    id: "change",
    title: "A load-balancer change",
    without: "The ticket is approved. Payments goes down three minutes later.",
    with: "The CAB sees two services, a pending change, and three open incidents — and reschedules.",
  },
  {
    id: "cpu",
    title: "A high-CPU alert",
    without: "An agent restarts the process in 40 seconds. Payments errors 90 seconds later.",
    with: "The engineer sees the blast radius and overrides autonomous execution.",
  },
] as const;

const STEP_VISUAL = {
  discover: VISUALS.discovery,
  map: VISUALS.vivid,
  act: VISUALS.runtime,
} as const;

const STACK_PILLS = ["ServiceNow", "Jira", "Ivanti", "Halo ITSM", "AWS", "Azure"] as const;

const OUTCOMES = [
  {
    name: "Segra",
    detail: "Fiber infrastructure across 10,000+ locations",
    stats: ["37% decrease in Tier 1 ticket volume", "256 weekly discovery scans", "Automated routing to 18 IT departments"],
  },
  {
    name: "Healthcare system",
    detail: "Upper Midwest consolidation",
    stats: ["7,000+ server configurations discovered", "2,000 applications", "150+ enterprise services mapped"],
  },
  {
    name: "The Bancorp",
    detail: "Keith Lee, VP Disaster Recovery and IT Risk",
    stats: ["CMDB integrated into ITIL processes", "ServiceNow stays the system of workflow", "Virima supplies the runtime record"],
  },
] as const;

export function Home() {
  const [tourOpen, setTourOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [scenario, setScenario] = useState<(typeof SCENARIOS)[number]["id"]>("change");
  const active = STEPS[step];
  const scene = SCENARIOS.find((item) => item.id === scenario) ?? SCENARIOS[0];

  return (
    <>
      <Seo
        title="Virima — Trusted Runtime Truth for Agentic IT"
        description="Know what you have, how it's connected, and what breaks before you change it. Discovery, CMDB, and ViVID service maps live in 60 minutes."
      />

      <section className="bg-[#F6F8FB]">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-8 sm:py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-10 lg:py-14">
          <div className="min-w-0">
            <p className="inline-flex max-w-full items-center gap-2 rounded-full bg-pine-soft px-3 py-2 text-sm font-semibold text-pine">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#15803D]" aria-hidden="true" />
              <span>Discovery · CMDB · ViVID™ Service Maps</span>
            </p>
            <p className="mt-4 text-sm font-semibold uppercase tracking-[0.12em] text-ink-700">
              — Trusted Runtime Truth for Agentic IT
            </p>
            <h1 className="mt-3 text-4xl font-semibold leading-[1.15] tracking-tight text-ink-950 text-balance lg:text-[2.7rem]">
              Know what you have, how it's connected, and <span className="text-[#15803D]">what breaks</span> before you change it.
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-700">
              Automated discovery, CMDB, and ViVID™ service maps—live in your environment in 60 minutes, feeding ServiceNow, Jira, and Ivanti.
            </p>
            <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              <Link to="/free-trial" className="btn-primary">
                See Your First Map in 60 Min
                <ArrowIcon />
              </Link>
              <button type="button" className="btn-line" onClick={() => setTourOpen(true)}>
                <span aria-hidden="true">▶</span> Watch 2-Min ViVID Tour
              </button>
            </div>
            <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-base font-semibold text-ink-700">
              <li className="inline-flex items-center gap-1.5">
                <CheckIcon className="h-4 w-4 text-pine" /> SOC 2 Type 2
              </li>
              <li className="inline-flex items-center gap-1.5">
                <CheckIcon className="h-4 w-4 text-pine" /> ISO 27001 / 27017
              </li>
              <li className="inline-flex items-center gap-1.5">
                <CheckIcon className="h-4 w-4 text-pine" /> From $395/mo
              </li>
            </ul>
          </div>
          <VividMap />
        </div>
      </section>

      <ProofBar />

      <Section id="problem" className="bg-[#F6F8FB]">
        <SectionHeading
          kicker="The problem"
          title="Stale CMDBs and blind changes."
          lede="An agent, a change board, and the person on call need the same picture: what exists, how it connects, what changed, and who owns it. A record from last quarter cannot tell them."
        />
        <div className="mt-8">
          <StaleVsRuntimeVisual />
        </div>
        <div className="mt-4 grid gap-3 lg:grid-cols-3">
          {[
            {
              title: "Inventory that drifted",
              body: "Records still name servers that were retired, and miss the ones last night’s pipeline created.",
            },
            {
              title: "Owners nobody can defend",
              body: "The CI exists. The owner field is empty, the service is a guess, and an agent has nothing solid to ask.",
            },
            {
              title: "Changes approved in the dark",
              body: "Impact shows up after the window. The blast radius was knowable. It just was not on the map.",
            },
          ].map((item) => (
            <article key={item.title} className="card p-5">
              <h3 className="text-base font-semibold">{item.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-ink-700">{item.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="how-it-works" className="bg-white">
        <SectionHeading
          kicker="How it works"
          title="Discover. Map. Act."
          lede="One path from a scan to a service map a change window can use. The first map is the point of the 60 minutes."
        />
        <div className="mt-8 flex justify-end">
          <TapHint>Tap a step</TapHint>
        </div>
        <div className="mt-2 grid gap-2 md:grid-cols-3" role="group" aria-label="Discover, map, act">
          {STEPS.map((item, index) => {
            const on = step === index;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={on}
                onClick={() => setStep(index)}
                className={cx("group tap-tile min-h-11 rounded-2xl", on && "tap-tile-on")}
              >
                <span className="block overflow-hidden rounded-t-2xl">
                  <StudioFrame {...STEP_VISUAL[item.id]} alt="" flush aspect="4/3" />
                </span>
                <SelectMark active={on} className="absolute right-3 top-3 z-10" />
                <span className="block px-4 py-3">
                  <span className="font-mono text-sm text-pine">0{index + 1}</span>
                  <span className="mt-1 block text-lg font-semibold">{item.title}</span>
                  <span className="mt-1 block text-base leading-relaxed text-ink-700">{item.summary}</span>
                </span>
              </button>
            );
          })}
        </div>
        <div className="mt-4 grid gap-6 rounded-3xl border border-line bg-[#F6F8FB] p-5 sm:p-6 lg:grid-cols-2" aria-live="polite">
          <div>
            <h3 className="text-2xl font-semibold tracking-tight">{active.title}</h3>
            <ul className="mt-4 space-y-3">
              {active.points.map((point) => (
                <li key={point} className="flex gap-2 text-base leading-relaxed">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-pine" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
          <StepArt id={active.id} />
        </div>
      </Section>

      <Section id="vivid" className="bg-[#F6F8FB]">
        <SectionHeading
          kicker="Interactive ViVID moment"
          title="Click a CI. See the blast radius."
          lede="Open incidents, pending changes, and NIST NVD findings sit on the service — not in a spreadsheet that forgot the service. No form required. Try the map above, or read the two situations ViVID is built for."
        />
        <div className="mt-8">
          <VividSixViewsVisual initial="blast" />
        </div>
        <div className="mt-4 flex justify-end">
          <TapHint>Tap a situation</TapHint>
        </div>
        <div className="mt-2 grid gap-3 md:grid-cols-2">
          {SCENARIOS.map((item) => {
            const on = scenario === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={on}
                onClick={() => setScenario(item.id)}
                className={cx(
                  "group tap-tile flex min-h-11 items-center justify-between gap-3 rounded-2xl px-4 py-3 text-base font-semibold text-ink-950",
                  on && "tap-tile-on",
                )}
              >
                <span>{item.title}</span>
                <SelectMark active={on} />
              </button>
            );
          })}
        </div>
        <div className="mt-3 grid gap-3 md:grid-cols-2" aria-live="polite">
          <article className="card p-5">
            <p className="font-mono text-sm uppercase tracking-[0.12em] text-ink-700">Without ViVID</p>
            <p className="mt-2 text-base leading-relaxed text-ink-950">{scene.without}</p>
          </article>
          <article className="card border-pine/30 bg-pine-soft p-5">
            <p className="font-mono text-sm uppercase tracking-[0.12em] text-pine">With ViVID</p>
            <p className="mt-2 text-base leading-relaxed text-ink-950">{scene.with}</p>
          </article>
        </div>
        <Link to="/platform/vivid" className="btn-line mt-5">
          How ViVID service mapping works
        </Link>
      </Section>

      <Section id="integrations" className="bg-white">
        <SectionHeading
          kicker="Works with your stack"
          title="Virima feeds the tools you already run."
          lede="ServiceNow, Jira, Ivanti, and Halo ITSM keep the workflow. AWS and Azure stay the cloud. Virima adds discovery, the CMDB, and the map. It does not replace your ITSM."
        />
        <div className="relative mt-8 overflow-hidden rounded-2xl border border-slate-200/80 bg-[#F7F6F3] shadow-card">
          <img
            src={VISUALS.integrations.src}
            alt={VISUALS.integrations.alt}
            width={VISUALS.integrations.width}
            height={VISUALS.integrations.height}
            loading="lazy"
            decoding="async"
            className="aspect-[16/9] w-full object-cover"
          />
          <ul className="flex flex-wrap justify-center gap-1.5 border-t border-slate-200/80 bg-white px-3 py-3 sm:absolute sm:inset-x-5 sm:bottom-4 sm:gap-2 sm:border-0 sm:bg-transparent sm:p-0">
            {STACK_PILLS.map((name) => (
              <li key={name}>
                <span className="inline-flex min-h-8 items-center rounded-full border border-slate-200/80 bg-white/95 px-3 py-1.5 text-sm font-semibold text-ink-950 shadow-sm">
                  {name}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <Link to="/integrations" className="btn-line mt-5">
          Browse the integrations directory
        </Link>
      </Section>

      <Section id="customers" className="bg-[#F6F8FB]">
        <SectionHeading
          kicker="Named customer outcomes"
          title="Results with the names attached."
          lede="Hexagon appears as a logo. These three are the published stories: what changed, in the customer’s own environment."
        />
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {OUTCOMES.map((item) => (
            <article key={item.name} className="card flex h-full flex-col p-5">
              <h3 className="text-xl font-semibold tracking-tight">{item.name}</h3>
              <p className="mt-1 text-base text-ink-700">{item.detail}</p>
              <ul className="mt-4 space-y-2 text-base">
                {item.stats.map((stat) => (
                  <li key={stat} className="flex gap-2">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-pine" />
                    <span>{stat}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <figure className="card mt-4 p-5">
          <blockquote className="text-base leading-relaxed text-ink-950">“{STORIES[0].quote}”</blockquote>
          <figcaption className="mt-3 text-base">
            <span className="font-semibold">{STORIES[0].name}</span>
            <span className="text-ink-500"> · {STORIES[0].role}</span>
          </figcaption>
        </figure>
        <Link to="/customers" className="btn-line mt-5">
          Customers, reviews, and certifications
        </Link>
      </Section>

      <Section id="pricing" className="bg-white">
        <SectionHeading
          kicker="Pricing"
          title="Transparent pricing. No per-module fees."
          lede="Business Pro is $395 a month, $4,740 a year, for 2,000 assets. Discovery, CMDB, ViVID™ service mapping, and ITAM are in that price. There is no per-module fee and no mid-contract cost spike for turning a capability on."
        />
        <div className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <article className="rounded-3xl border-2 border-pine bg-white p-6 shadow-card">
            <p className="kicker">Business Pro</p>
            <p className="mt-3 flex items-end gap-1">
              <span className="text-5xl font-semibold tracking-tight">$395</span>
              <span className="mb-1 text-lg font-medium text-ink-500">/mo</span>
            </p>
            <p className="mt-1 text-base font-medium text-ink-700">$4,740/yr · 2,000 assets included</p>
            <Link to="/pricing" className="btn-line mt-5">
              See all plans
            </Link>
          </article>
          <article className="card p-6">
            <p className="kicker">Enterprise</p>
            <p className="mt-3 text-3xl font-semibold tracking-tight">Custom</p>
            <p className="mt-2 text-base leading-relaxed text-ink-700">
              Pricing is based on server operating systems and physical devices. Private hosting, a multi-tenant portal, and a dedicated implementation manager are on this tier.
            </p>
            <Link to="/demo?focus=pricing" className="btn-line mt-5">
              Request a quote
            </Link>
          </article>
        </div>
      </Section>

      <section className="dark-surface relative isolate overflow-hidden bg-[#08172B] text-white">
        <img
          src={VISUALS.cta.src}
          alt=""
          width={VISUALS.cta.width}
          height={VISUALS.cta.height}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 -z-10 h-full w-full object-cover object-right"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#08172B] via-[#08172B]/92 to-[#08172B]/35 lg:bg-gradient-to-r lg:from-[#08172B] lg:via-[#08172B]/88 lg:to-[#08172B]/10" />
        <div className="relative mx-auto grid min-h-[28rem] max-w-7xl items-center px-4 py-14 sm:min-h-[30rem] sm:py-16 lg:min-h-[26rem] lg:grid-cols-2">
          <div className="max-w-xl">
            <p className="font-mono text-sm font-medium uppercase tracking-[0.12em] text-mint">60 minutes</p>
            <h2 className="mt-2 text-3xl font-semibold leading-tight tracking-tight text-balance sm:text-4xl">
              Your first dependency map in 60 minutes
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-[#E6E7E9]">
              A discovery pass and a ViVID™ view, in about 60 minutes. Bring an engineer. Keep your ITSM.
            </p>
            <div className="mt-6 flex flex-col gap-2 sm:flex-row">
              <Link to="/free-trial" className="btn-primary">
                See Your First Map
                <ArrowIcon />
              </Link>
              <button type="button" className="btn-dark" onClick={() => setTourOpen(true)}>
                Watch 2-Min ViVID Tour
              </button>
            </div>
          </div>
        </div>
      </section>
      <TourModal open={tourOpen} onClose={() => setTourOpen(false)} />
    </>
  );
}

function StepArt({ id }: { id: (typeof STEPS)[number]["id"] }) {
  if (id === "discover") {
    return (
      <div className="rounded-2xl border border-line bg-white p-4">
        <p className="font-mono text-sm uppercase tracking-wider text-ink-700">Attribute authority</p>
        <ul className="mt-3 space-y-2 font-mono text-base leading-relaxed">
          <li className="flex justify-between gap-3 border-b border-line pb-2">
            <span>ci</span>
            <span>app-srv-03</span>
          </li>
          <li className="flex justify-between gap-3 border-b border-line pb-2">
            <span>os</span>
            <span className="text-right">Ubuntu 22.04 · agent</span>
          </li>
          <li className="flex justify-between gap-3 border-b border-line pb-2">
            <span>owner</span>
            <span className="text-right">Lending · service owner</span>
          </li>
          <li className="flex justify-between gap-3">
            <span>ip</span>
            <span className="text-right">10.4.12.18 · scan</span>
          </li>
        </ul>
      </div>
    );
  }
  if (id === "map") {
    return (
      <div className="rounded-2xl border border-line bg-white p-4">
        <p className="font-mono text-sm uppercase tracking-wider text-ink-700">Service definition</p>
        <p className="mt-2 text-base leading-relaxed text-ink-700">Defined in the UI or by CSV import. Dependencies underneath are discovered.</p>
        <svg viewBox="0 0 320 210" className="mt-4 h-52 w-full" aria-hidden="true">
          <path d="M60 44 C110 44 110 96 160 96" fill="none" stroke="#15803D" strokeWidth="2.5" />
          <path d="M160 96 C210 96 210 44 260 44" fill="none" stroke="#64748B" strokeWidth="2.5" />
          <path d="M160 96 C160 130 160 148 160 156" fill="none" stroke="#15803D" strokeWidth="2.5" />
          <circle cx="60" cy="44" r="16" fill="#07111F" />
          <circle cx="160" cy="96" r="16" fill="#15803D" />
          <circle cx="260" cy="44" r="16" fill="#fff" stroke="#07111F" strokeWidth="2" />
          <circle cx="160" cy="156" r="16" fill="#fff" stroke="#15803D" strokeWidth="2" />
          <text x="60" y="82" textAnchor="middle" fontSize="16" fontWeight="650" fill="#122033">
            Lending
          </text>
          <text x="260" y="82" textAnchor="middle" fontSize="16" fontWeight="650" fill="#122033">
            Payments
          </text>
          <text x="160" y="134" textAnchor="middle" fontSize="16" fontWeight="650" fill="#122033">
            app-srv-03
          </text>
          <text x="160" y="196" textAnchor="middle" fontSize="16" fontWeight="650" fill="#122033">
            Database
          </text>
        </svg>
        <p className="text-center text-base text-ink-700">Lending → app-srv-03 → database, queue, payments</p>
      </div>
    );
  }
  return (
    <div className="rounded-2xl border border-line bg-white p-4">
      <p className="font-mono text-sm uppercase tracking-wider text-ink-700">Before approval</p>
      <div className="mt-3 rounded-xl bg-ink-950 p-4 text-white">
        <p className="font-mono text-sm uppercase tracking-[0.12em] text-[#D5DEE8]">Blast radius</p>
        <p className="mt-1 text-lg font-semibold">app-srv-03</p>
        <p className="mt-2 text-base leading-relaxed text-rose-100">12 impacted services · 2 open incidents · 1 pending change</p>
      </div>
      <p className="mt-3 text-base leading-relaxed text-ink-700">Sample counts from the ViVID card. The change board sees them before the window.</p>
    </div>
  );
}
