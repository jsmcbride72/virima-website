import { Link, useParams } from "react-router-dom";
import { PERSONAS, USE_CASES, getUseCase } from "../data/useCases";
import { CheckIcon } from "../components/Icons";
import { Qa } from "../components/Qa";
import { PageHero, Section, SectionHeading } from "../components/Section";
import { Seo } from "../components/Seo";
import { NotFound } from "./NotFound";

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
      />
      <Section className="bg-white">
        <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-ink-500">Start from a persona</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {PERSONAS.map((persona) => (
            <Link key={persona.id} to={persona.to} className="card p-4 hover:border-pine/40">
              <p className="text-lg font-semibold">{persona.label}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-500">{persona.blurb}</p>
            </Link>
          ))}
        </div>
      </Section>
      <Section className="bg-[#F6F8FB]">
        <div className="grid gap-4 md:grid-cols-2">
          {USE_CASES.map((item) => (
            <Link key={item.slug} to={`/use-cases/${item.slug}`} className="card flex h-full flex-col p-5 hover:border-pine/40">
              <p className="kicker">{item.nav}</p>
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

  return (
    <>
      <Seo title={`${page.nav} | Virima`} description={page.description} />
      <PageHero kicker={page.nav} title={page.title} lede={page.problem}>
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
        <ul className="mt-6 grid gap-3 md:grid-cols-2">
          {page.capabilities.map((item) => (
            <li key={item} className="card flex gap-2 p-4 text-sm leading-relaxed">
              <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-pine" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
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
