import { useState } from "react";
import { CONTACT_URL, DEMO_URL } from "../data/live";
import { CAPABILITIES, CERTIFICATIONS, HOME_FAQS, PERSONAS, PILLARS } from "../data/wave1";
import { SelectMark } from "../components/affordance";
import { ArrowIcon } from "../components/Icons";
import { Section, SectionHeading } from "../components/Section";
import { Seo } from "../components/Seo";
import { SiteLink } from "../components/SiteLink";
import { ClosingCta, RichFaq, StackStrip, Testimonials } from "../components/siteBlocks";
import { HeroCarousel } from "../components/HeroCarousel";
import { LoopingVisual } from "../components/visuals/LoopingVisual";
import { MttrHeroVideo } from "../components/visuals/MttrHeroVideo";
import { HOME_LOOPS, VISUALS } from "../components/visuals";
import { cx } from "../lib/cx";

export function Home() {
  const [personaId, setPersonaId] = useState<(typeof PERSONAS)[number]["id"]>("cio");
  const persona = PERSONAS.find((item) => item.id === personaId) ?? PERSONAS[0];

  return (
    <>
      <Seo
        title="Trusted Runtime Truth for Agentic IT | Virima"
        description="Virima's Trusted Runtime Truth gives IT teams live context across assets, dependencies, and blast radius — so agentic AI acts safely. Schedule a demo."
      />

      <section id="home-hero" className="bg-[#F6F8FB]">
        <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 py-6 sm:py-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-8 lg:py-10">
          <div className="min-w-0">
            <p className="kicker">— Discovery · CMDB · Service mapping · ITAM</p>
            <h1 className="mt-3 text-4xl font-semibold leading-[1.12] tracking-tight text-ink-950 text-balance sm:text-5xl lg:text-[3.25rem]">
              Trusted Runtime Truth
              <span className="mt-1 block text-pine">for Agentic IT</span>
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-700">
              Most IT teams don't see problems coming until it's too late. Virima's multi-source IT Discovery and ViVID™
              Service Maps show what exists, how it's connected, what changed, what could break and who owns it, so your
              team can get ahead of problems.
            </p>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              <SiteLink href={DEMO_URL} className="btn-primary">
                Schedule Demo
                <ArrowIcon />
              </SiteLink>
              <SiteLink href={CONTACT_URL} className="btn-line">
                Contact Us
              </SiteLink>
            </div>
          </div>
          <HeroCarousel />
        </div>
      </section>

      <StackStrip />

      <Section id="why" reveal compact className="bg-[#F6F8FB]">
        <SectionHeading
          kicker="— Why trusted runtime truth changes everything"
          title="AI agents fail when your IT infrastructure data is stale, fragmented, and disconnected from service impact."
          lede="Every AI agent and automation workflow depends on real-time, accurate data about your IT infrastructure. Without it, agents act on incomplete inventories, undocumented configurations, stale relationships and dependencies, and outdated ownership records."
        />
        <div className="mt-5">
          <MttrHeroVideo />
        </div>
      </Section>

      <Section id="pillars" reveal compact className="bg-white">
        <SectionHeading kicker="— The trusted runtime truth layer" title="Three pillars for every IT action" />
        <div className="mt-5 grid gap-3 lg:grid-cols-3">
          {PILLARS.map((pillar) => (
            <article key={pillar.number} className="card rise-card flex h-full flex-col p-4">
              <p className="rise-mark font-mono text-sm text-pine">{pillar.number}</p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight">{pillar.title}</h3>
              <p className="mt-2 flex-1 text-base leading-relaxed text-ink-700">{pillar.body}</p>
              <SiteLink href={pillar.href} className="mt-4 inline-flex min-h-11 items-center gap-1 text-base font-semibold text-pine">
                Learn More
                <ArrowIcon />
              </SiteLink>
            </article>
          ))}
        </div>
      </Section>

      <section data-reveal className="bg-ink-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:py-10">
          <dl className="grid gap-6 sm:grid-cols-3">
            {[
              ["60min", "Time to First Map"],
              ["100%", "Attribute authority"],
              ["0", "Duplicates"],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="font-mono text-sm uppercase tracking-[0.14em] text-mint">{label}</dt>
                <dd className="mt-1 text-4xl font-semibold tracking-tight sm:text-5xl">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#E6E7E9]">
            One scan discovers your assets, populates your CMDB with high-authority data, and maps every dependency and
            relationship — streamlined from start to finish.
          </p>
        </div>
      </section>

      <Section id="capabilities" reveal compact className="bg-white">
        <div className="grid items-center gap-5 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-8">
          <SectionHeading
            kicker="— Product capabilities"
            title="Everything needed for trusted runtime truth — built to fit your stack"
          />
          <EditorialLoop visual={HOME_LOOPS.stack} />
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((item) => (
            <article
              key={item.title}
              className={cx("card rise-card flex h-full flex-col p-4", item.flagship && "border-pine ring-1 ring-pine/30")}
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-xl font-semibold tracking-tight">{item.title}</h3>
                {item.flagship ? (
                  <span className="shrink-0 rounded-full bg-pine-soft px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-pine">
                    Flagship
                  </span>
                ) : null}
              </div>
              <p className="mt-2 flex-1 text-base leading-relaxed text-ink-700">{item.body}</p>
              <SiteLink to={"to" in item ? item.to : undefined} href={"href" in item ? item.href : undefined} className="mt-4 inline-flex min-h-11 items-center gap-1 text-base font-semibold text-pine">
                {item.cta}
                <ArrowIcon />
              </SiteLink>
            </article>
          ))}
        </div>
      </Section>

      <Testimonials compact />

      <section data-reveal className="relative isolate overflow-hidden bg-[#F7FBFA]">
        <LoopingVisual
          src={VISUALS.runtime.src}
          video={VISUALS.runtime.video}
          alt=""
          width={VISUALS.runtime.width}
          height={VISUALS.runtime.height}
          decorative
        />
        <div className="runtime-wash absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:py-12">
          <p className="font-mono text-sm font-medium uppercase tracking-[0.14em] text-pine">
            — Virima · See what you're missing
          </p>
          <h2 className="mt-2 max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-balance text-[#0B1220] dark:text-[#F4F8FC] sm:text-4xl">
            The agentic IT era runs on runtime truth.
          </h2>
          <p className="mt-3 max-w-xl text-lg leading-relaxed text-[#334155] dark:text-[#B5C6D8]">
            Not ticket history, not manual CMDB maintenance.
          </p>
          <SiteLink href={DEMO_URL} className="btn-primary mt-5">
            Schedule Demo
            <ArrowIcon />
          </SiteLink>
        </div>
      </section>

      <Section id="personas" reveal compact className="bg-[#F6F8FB]">
        <SectionHeading
          kicker="— Built for the modern IT organization"
          title="Runtime truth for every IT team, every platform, every decision."
        />
        <div className="mt-5 grid items-start gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-6">
          <div className="order-2 min-w-0 lg:order-1">
            <div className="flex gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible" role="tablist" aria-label="IT personas">
              {PERSONAS.map((item) => {
                const on = persona.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    aria-controls="persona-panel"
                    id={`persona-tab-${item.id}`}
                    onClick={() => setPersonaId(item.id)}
                    className={cx(
                      "soft-pill inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold",
                      on ? "border-pine bg-pine-soft text-ink-950" : "border-line bg-white text-ink-700",
                    )}
                  >
                    {item.title}
                    {item.badge ? (
                      <span className="rounded-full bg-pine px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">
                        {item.badge}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>
            <article
              id="persona-panel"
              role="tabpanel"
              aria-labelledby={`persona-tab-${persona.id}`}
              className="card rise-card mt-3 p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-2xl font-semibold tracking-tight">{persona.title}</h3>
                {persona.badge ? <SelectMark active className="static" /> : null}
              </div>
              <p className="mt-2 max-w-3xl text-base leading-relaxed text-ink-700">{persona.body}</p>
            </article>
          </div>
          <EditorialLoop visual={HOME_LOOPS.teams} className="order-1 lg:sticky lg:top-28 lg:order-2" />
        </div>
      </Section>

      <Section id="trust" reveal compact className="bg-white">
        <SectionHeading kicker="— Trust & Security" title="Independently verified. Enterprise-ready." />
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {CERTIFICATIONS.map((item) => (
            <article key={item.title} className="card rise-card flex h-full flex-col items-start p-4">
              <img src={item.badge} alt={item.badgeAlt} className="cert-badge rise-mark h-16 w-16 object-contain" />
              <p className="mt-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-pine">Certified</p>
              <h3 className="mt-1 text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-ink-700">{item.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="faq" reveal compact className="bg-paper">
        <SectionHeading kicker="— Frequently asked questions" title="Trusted Runtime Truth for Agentic IT" />
        <div className="mt-5 grid items-start gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-6">
          <div className="order-2 min-w-0 lg:order-1">
            <RichFaq items={HOME_FAQS} initialId="trt" />
          </div>
          <EditorialLoop visual={HOME_LOOPS.agentic} className="order-1 lg:sticky lg:top-28 lg:order-2" />
        </div>
      </Section>

      <ClosingCta />
    </>
  );
}

function EditorialLoop({
  visual,
  className,
}: {
  visual: (typeof HOME_LOOPS)[keyof typeof HOME_LOOPS];
  className?: string;
}) {
  return (
    <figure
      className={cx(
        "relative overflow-hidden rounded-2xl border border-slate-200/80 bg-[#07111F] shadow-card",
        className,
      )}
    >
      <div className="relative aspect-video w-full">
        <LoopingVisual
          src={visual.src}
          video={visual.video}
          alt={visual.alt}
          width={visual.width}
          height={visual.height}
        />
      </div>
    </figure>
  );
}
