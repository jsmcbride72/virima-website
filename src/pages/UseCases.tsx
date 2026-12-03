import { Link, useParams } from "react-router-dom";
import { PERSONAS, USE_CASES, getUseCase } from "../data/useCases";
import { NavMark } from "../components/affordance";
import { Qa } from "../components/Qa";
import { PageHero, Section, SectionHeading } from "../components/Section";
import { Seo } from "../components/Seo";
import { PointCards } from "../components/topicBands";
import { StudioFrame, VISUALS } from "../components/visuals";
import { NotFound } from "./NotFound";

const SPOTLIGHTS = [
  { slug: "audit-readiness", visual: VISUALS.security, badge: "NIST NVD" },
  { slug: "it-asset-discovery", visual: VISUALS.discovery, badge: "Discovery" },
  { slug: "change-management", visual: VISUALS.vivid, badge: "Blast radius" },
  { slug: "build-a-cmdb", visual: VISUALS.runtime, badge: "Runtime truth" },
] as const;

const USE_CASE_VISUAL: Record<string, { badge: string; visual: (typeof VISUALS)[keyof typeof VISUALS] }> = {
  "incident-response": { visual: VISUALS.vivid, badge: "Incident" },
  "service-availability": { visual: VISUALS.vivid, badge: "Availability" },
  "change-management": { visual: VISUALS.vivid, badge: "Change" },
  migrations: { visual: VISUALS.discovery, badge: "Migration" },
  cloud: { visual: VISUALS.discovery, badge: "AWS · Azure" },
  "audit-readiness": { visual: VISUALS.security, badge: "NIST NVD" },
  "configuration-management": { visual: VISUALS.runtime, badge: "Configuration" },
  "build-a-cmdb": { visual: VISUALS.runtime, badge: "CMDB" },
  "mergers-acquisitions": { visual: VISUALS.discovery, badge: "Two estates" },
  "it-asset-discovery": { visual: VISUALS.discovery, badge: "Discovery" },
};

export function UseCases() {
  return (
    <>
      <Seo
        title="Use cases | Virima"
        description="Ten Virima use cases: incidents, availability, change, migration, cloud, audit, configuration, CMDB, M&A, and IT asset discovery. Persona paths for CIO, CISO, IT Ops, ITAM, and SRE."
      />
      <PageHero
        kicker="Use cases"
        title="Ten operational jobs. Pick the one in front of you."
        lede="Incidents, availability, change, migration, cloud, audit, configuration, a new CMDB, an acquisition, and asset discovery. Each page has the problem, what Virima does, and the figures Virima publishes. Or start from the seat you sit in."
        visual={<StudioFrame {...VISUALS.runtime} priority badge="Operational jobs" />}
      />
      <Section className="bg-white">
        <SectionHeading
          kicker="Featured"
          title="Four jobs where the picture does the work."
          lede="Audit evidence, asset discovery, change, and a CMDB you can promote into."
        />
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {SPOTLIGHTS.map((spot) => {
            const item = USE_CASES.find((entry) => entry.slug === spot.slug);
            if (!item) return null;
            return (
              <Link key={item.slug} to={`/use-cases/${item.slug}`} className="card group tap-card flex h-full flex-col p-0">
                <span className="relative block overflow-hidden rounded-t-2xl">
                  <StudioFrame {...spot.visual} alt="" badge={spot.badge} flush aspect="4/3" />
                  <NavMark className="absolute right-3 top-3 z-10" />
                </span>
                <span className="flex flex-1 flex-col p-5">
                  <span className="kicker">{item.nav}</span>
                  <span className="mt-2 text-2xl font-semibold tracking-tight text-ink-950">{item.title}</span>
                  <span className="mt-2 text-sm leading-relaxed text-ink-500">{item.problem}</span>
                  <span className="mt-4 text-sm font-semibold text-pine">Open this use case</span>
                </span>
              </Link>
            );
          })}
        </div>
      </Section>
      <Section className="bg-[#F6F8FB]">
        <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-ink-500">Start from a persona</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {PERSONAS.map((persona) => (
            <Link key={persona.id} to={persona.to} className="card group tap-card block p-4">
              <span className="flex items-start justify-between gap-2">
                <span className="text-lg font-semibold text-ink-950">{persona.label}</span>
                <NavMark />
              </span>
              <span className="mt-1 block text-sm leading-relaxed text-ink-500">{persona.blurb}</span>
            </Link>
          ))}
        </div>
      </Section>
      <Section className="bg-white">
        <SectionHeading kicker="More use cases" title="The rest of the operational list." />
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {USE_CASES.filter((item) => !SPOTLIGHTS.some((spot) => spot.slug === item.slug)).map((item) => (
            <Link key={item.slug} to={`/use-cases/${item.slug}`} className="card group tap-card flex h-full flex-col p-5">
              <span className="flex items-start justify-between gap-3">
                <p className="kicker">{item.nav}</p>
                <NavMark />
              </span>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{item.problem}</p>
              <span className="mt-4 text-sm font-semibold text-pine">Open this use case</span>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}

export function UseCaseDetail() {
  const { slug = "" } = useParams();
  const page = getUseCase(slug);
  if (!page) return <NotFound />;
  const scene = USE_CASE_VISUAL[page.slug];

  return (
    <>
      <Seo title={`${page.nav} | Virima`} description={page.description} />
      <PageHero
        kicker={page.nav}
        title={page.title}
        lede={page.problem}
        visual={scene ? <StudioFrame {...scene.visual} priority badge={scene.badge} /> : undefined}
      >
        <Link to="/free-trial" className="btn-primary">
          See your first map
        </Link>
      </PageHero>
      {page.stats ? (
        <section className="border-b border-line bg-white">
          <dl className="mx-auto grid max-w-7xl gap-4 px-4 py-8 sm:grid-cols-3">
            {page.stats.map((stat) => (
              <div key={stat.label} className="card p-4">
                <dt className="text-3xl font-semibold tracking-tight text-ink-950">{stat.value}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-ink-500">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}
      <Section className="bg-[#F6F8FB]">
        <SectionHeading kicker="How Virima helps" title="What changes in the workflow." lede={page.help} />
        <PointCards points={page.capabilities} className="mt-8 sm:grid-cols-2" />
      </Section>
      <Section className="bg-white">
        <SectionHeading kicker="FAQ" title="The short version." />
        <div className="mt-6">
          <Qa items={page.faqs} />
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {USE_CASES.filter((item) => item.slug !== page.slug)
            .slice(0, 4)
            .map((item) => (
              <Link key={item.slug} to={`/use-cases/${item.slug}`} className="btn-line">
                {item.nav}
              </Link>
            ))}
          <Link to="/use-cases" className="btn-line">
            All use cases
          </Link>
        </div>
      </Section>
    </>
  );
}
