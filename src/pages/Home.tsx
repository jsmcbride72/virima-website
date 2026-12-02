import { useState } from "react";
import { Link } from "react-router-dom";
import { INTEGRATIONS, SOLUTIONS, STORIES } from "../content";
import { Estimator } from "../components/Estimator";
import { ArrowIcon, CheckIcon } from "../components/Icons";
import { PriceCards } from "../components/PriceCards";
import { ProofBar } from "../components/ProofBar";
import { Section, SectionHeading } from "../components/Section";
import { Seo } from "../components/Seo";
import { TourModal } from "../components/TourModal";
import { VividMap } from "../components/VividMap";
import { cx } from "../lib/cx";

const STEPS = [
  {
    id: "discover",
    title: "Discover",
    summary: "Scan the estate and keep the source of every attribute.",
    points: [
      "Agent-based discovery on Windows, Mac, and Linux, plus agentless scans where you already have access.",
      "Cloud and API connectors for the control plane, not just the guests.",
      "Each attribute keeps the source that asserted it, so conflicts get resolved instead of averaged away.",
    ],
  },
  {
    id: "map",
    title: "Map",
    summary: "Turn that inventory into a service someone can name.",
    points: [
      "Define a service once, in the product or from a CSV. ViVID draws the dependencies.",
      "The map refreshes when the next scan lands. It is not a workshop poster.",
      "Business, application, communication, cloud, and network views come from the same data.",
    ],
  },
  {
    id: "act",
    title: "Act",
    summary: "Put incidents, changes, and vulnerabilities on that map.",
    points: [
      "Blast radius shows up before the change window, not in the incident channel after it.",
      "Open incidents and pending changes sit on the CIs they touch.",
      "ServiceNow, Jira Service Management, Ivanti, and HaloITSM keep the workflow. Virima keeps the truth under it.",
    ],
  },
] as const;

export function Home() {
  const [tourOpen, setTourOpen] = useState(false);
  const [step, setStep] = useState(0);
  const active = STEPS[step];

  return (
    <>
      <Seo
        title="Virima — Trusted Runtime Truth for Agentic IT"
        description="Automated IT discovery, CMDB, and ViVID service mapping, live in about 60 minutes. Business Pro is $395/mo with no per-module fees."
      />
      <section className="bg-paper">
        <div className="mx-auto grid max-w-6xl items-start gap-4 px-4 py-6 sm:py-10 lg:grid-cols-2 lg:gap-6 lg:py-12">
          <div className="dark-surface relative overflow-hidden rounded-3xl bg-ink-950 px-5 py-7 text-white sm:px-8 sm:py-9">
            <div
              className="pointer-events-none absolute inset-0 opacity-70"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
                backgroundSize: "28px 28px",
              }}
            />
            <div className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-pine/40 blur-3xl" />
            <div className="relative">
              <p className="inline-flex max-w-full items-start gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-semibold uppercase leading-snug tracking-[0.08em] sm:items-center sm:text-[11px] sm:tracking-[0.12em]">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-mint sm:mt-0" aria-hidden="true" />
                <span className="text-balance">Trusted Runtime Truth for Agentic IT</span>
              </p>
              <h1 className="mt-4 text-[1.7rem] font-semibold leading-[1.12] tracking-tight text-balance sm:text-4xl lg:text-[2.55rem]">
                Automated IT Discovery, CMDB & Service Mapping—Live in 60 Minutes
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80">
                Know what exists, how it connects, and what a change will break—before you approve it. ViVID™ keeps that
                picture current for your team and your agents.
              </p>
              <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                <Link to="/free-trial" className="btn-primary">
                  See Your First Map in 60 Min
                  <ArrowIcon />
                </Link>
                <button type="button" className="btn-dark" onClick={() => setTourOpen(true)}>
                  Watch 2-Min ViVID Tour
                </button>
              </div>
              <dl className="mt-7 grid grid-cols-3 gap-2 border-t border-white/10 pt-4">
                <div>
                  <dt className="text-[11px] text-white/70">First map</dt>
                  <dd className="text-sm font-semibold">60 min</dd>
                </div>
                <div>
                  <dt className="text-[11px] text-white/70">Business Pro</dt>
                  <dd className="text-sm font-semibold">$395/mo</dd>
                </div>
                <div>
                  <dt className="text-[11px] text-white/70">Per module</dt>
                  <dd className="text-sm font-semibold">$0</dd>
                </div>
              </dl>
              <p className="mt-4 text-xs text-white/75">SOC 2 Type 2 · ISO/IEC 27001 · ISO/IEC 27017</p>
            </div>
          </div>
          <VividMap />
        </div>
      </section>
      <ProofBar />

      <Section id="problem" className="bg-paper">
        <SectionHeading
          kicker="The problem"
          title="Stale CMDBs break agentic IT."
          lede="An agent, a change board, and the person on call all need the same picture: what exists, how it connects, what changed, and who owns it. A record from last quarter cannot tell them."
        />
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <article className="card p-5">
            <h3 className="text-sm font-semibold text-ink-500">What the record says</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>app-srv-03 · owner blank</li>
              <li>Last successful scan, 118 days ago</li>
              <li>No relationship to a business service</li>
            </ul>
          </article>
          <article className="rounded-2xl bg-ink-950 p-5 text-white">
            <h3 className="text-sm font-semibold text-white/70">What runtime is doing</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>Same host, new image last night</li>
              <li>Serves Consumer Lending</li>
              <li>A pending change reaches 4 CIs</li>
            </ul>
          </article>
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
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{item.body}</p>
            </article>
          ))}
        </div>
        <div className="mt-6 flex flex-col gap-2 sm:flex-row">
          <Link to="/maturity" className="btn-primary">
            CMDB maturity quick-check
          </Link>
          <Link to="/platform" className="btn-line">
            How the platform closes the gap
          </Link>
        </div>
      </Section>

      <Section id="how-it-works" className="bg-white">
        <SectionHeading
          kicker="How it works"
          title="Discover. Map. Act."
          lede="One path from a scan to a service map you can use in a change window. The first map is the point of the 60 minutes."
        />
        <div className="mt-8 grid gap-2 md:grid-cols-3" role="group" aria-label="Discover, map, act">
          {STEPS.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={step === index}
              onClick={() => setStep(index)}
              className={cx(
                "rounded-2xl border px-4 py-3 text-left",
                step === index ? "border-pine bg-pine-soft shadow-sm" : "border-line bg-paper",
              )}
            >
              <span className="font-mono text-[11px] text-pine">0{index + 1}</span>
              <span className="mt-1 block text-base font-semibold">{item.title}</span>
              <span className="mt-1 block text-sm leading-snug text-ink-500">{item.summary}</span>
            </button>
          ))}
        </div>
        <div className="mt-4 grid gap-6 rounded-3xl border border-line bg-paper p-5 sm:p-6 lg:grid-cols-2" aria-live="polite">
          <div>
            <h3 className="text-2xl font-semibold tracking-tight">{active.title}</h3>
            <ul className="mt-4 space-y-3">
              {active.points.map((point) => (
                <li key={point} className="flex gap-2 text-sm leading-relaxed">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-pine" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
          <StepArt id={active.id} />
        </div>
      </Section>

      <Section id="integrations" className="bg-paper">
        <SectionHeading
          kicker="Integrations"
          title="Works with the stack you already run."
          lede="These are connectors, not customers. Virima feeds your ITSM, cloud platforms, and scanners. It does not replace them."
        />
        <ul className="mt-8 flex flex-wrap gap-2">
          {INTEGRATIONS.map((item) => (
            <li key={item.name} className="flex items-center gap-2 rounded-xl border border-line bg-white px-3 py-2">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-paper font-mono text-[10px] font-medium text-ink-700">
                {item.abbr}
              </span>
              <span className="text-sm font-semibold">{item.name}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-500">
          The same sync pattern covers other ITSM tools teams already run, including Hornbill, TeamDynamix, and Xurrent.
          Incident and change overlays need one of the supported ITSM connections.
        </p>
      </Section>

      <Section id="solutions" className="bg-white">
        <SectionHeading
          kicker="Use cases"
          title="Three jobs. One runtime picture."
          lede="IT operations, security, and change each feel the stale CMDB differently. They should not need three products to fix it."
        />
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {SOLUTIONS.map((item, index) => (
            <article key={item.title} className="card flex h-full flex-col p-5">
              <p className="font-mono text-[11px] text-pine">0{index + 1}</p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{item.lede}</p>
              <ul className="mt-4 space-y-2 text-sm">
                {item.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-pine" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <Link to={item.href} className="btn-line mt-auto w-full pt-5">
                {item.cta}
              </Link>
            </article>
          ))}
        </div>
      </Section>

      <Section id="pricing-preview" className="bg-paper">
        <SectionHeading
          kicker="Pricing"
          title="Public price. No per-module fees."
          lede="Business Pro is $395 a month, $4,740 a year, for up to 2,000 assets. Discovery, CMDB, and ViVID™ mapping are included. Enterprise is a custom quote."
        />
        <div className="mt-8">
          <PriceCards compact />
        </div>
        <div className="mt-4">
          <Estimator compact />
        </div>
      </Section>

      <Section id="customers-preview" className="bg-white">
        <SectionHeading
          kicker="Customer proof"
          title="Named teams. Published words."
          lede="The Bancorp and Hexagon sit with the other teams Virima is public about. The quotes below are the ones those teams and EMA put their names on."
        />
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {STORIES.map((story) => (
            <figure key={story.name} className="card flex h-full flex-col p-5">
              <blockquote className="text-sm leading-relaxed text-ink-900">“{story.quote}”</blockquote>
              <figcaption className="mt-4 border-t border-line pt-3">
                <p className="text-sm font-semibold">{story.name}</p>
                <p className="text-sm text-ink-500">{story.role}</p>
              </figcaption>
              <p className="mt-3 text-sm leading-relaxed text-ink-500">
                <span className="font-semibold text-ink-950">What it shows. </span>
                {story.outcome}
              </p>
            </figure>
          ))}
        </div>
        <Link to="/customers" className="btn-line mt-5">
          Ratings, EMA quote, and stories
        </Link>
      </Section>

      <section className="bg-paper px-4 pb-14 sm:pb-20">
        <div className="dark-surface mx-auto max-w-6xl rounded-3xl bg-ink-950 px-5 py-8 text-white sm:px-10 sm:py-12">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-mint">Start</p>
          <h2 className="mt-2 max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            See your first map before you sign anything.
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/80">
            A discovery pass and a ViVID™ view in about 60 minutes. Bring an engineer. Keep your ITSM.
          </p>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row">
            <Link to="/free-trial" className="btn-primary">
              See Your First Map in 60 Min
              <ArrowIcon />
            </Link>
            <Link to="/demo" className="btn-dark">
              Schedule a demo
            </Link>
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
        <p className="font-mono text-[11px] uppercase tracking-wider text-ink-500">Attribute authority</p>
        <ul className="mt-3 space-y-2 font-mono text-xs leading-relaxed">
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
        <p className="font-mono text-[11px] uppercase tracking-wider text-ink-500">Service map</p>
        <svg viewBox="0 0 320 160" className="mt-3 h-40 w-full" aria-hidden="true">
          <line x1="60" y1="80" x2="160" y2="40" stroke="#C5D0DC" strokeWidth="2" />
          <line x1="160" y1="40" x2="260" y2="80" stroke="#C5D0DC" strokeWidth="2" />
          <line x1="160" y1="40" x2="160" y2="120" stroke="#0E7C4F" strokeWidth="2" />
          <circle cx="60" cy="80" r="16" fill="#07111F" />
          <circle cx="160" cy="40" r="16" fill="#0E7C4F" />
          <circle cx="260" cy="80" r="16" fill="#fff" stroke="#07111F" strokeWidth="2" />
          <circle cx="160" cy="120" r="16" fill="#fff" stroke="#0E7C4F" strokeWidth="2" />
        </svg>
        <p className="text-center text-xs text-ink-500">Lending → app-srv-03 → database, queue, payments</p>
      </div>
    );
  }
  return (
    <div className="rounded-2xl border border-line bg-white p-4">
      <p className="font-mono text-[11px] uppercase tracking-wider text-ink-500">Before approval</p>
      <div className="mt-3 rounded-xl bg-ink-950 p-4 text-white">
        <p className="text-xs text-white/70">CHG-1048 · pending</p>
        <p className="mt-1 text-base font-semibold">Patch app-srv-03 image</p>
        <p className="mt-3 text-sm text-mint">Blast radius known · 4 CIs in this sample</p>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-ink-500">The change board sees the reach before the window, not after the page.</p>
    </div>
  );
}
