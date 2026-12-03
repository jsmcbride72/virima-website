import { Link, useParams } from "react-router-dom";
import { COMPARE_DISCLAIMER, COMPARE_UPDATED, COMPARES, getCompare } from "../data/compare";
import { STORIES } from "../content";
import { NavMark } from "../components/affordance";
import { CheckIcon } from "../components/Icons";
import { Qa } from "../components/Qa";
import { PageHero, Section, SectionHeading } from "../components/Section";
import { Seo } from "../components/Seo";
import { CompareScorecardVisual, StudioFrame, VISUALS } from "../components/visuals";
import { NotFound } from "./NotFound";

function Mark({ value }: { value: string }) {
  if (value === "yes") {
    return (
      <span className="inline-flex items-center gap-1 font-semibold text-pine">
        <CheckIcon className="h-4 w-4" />
        <span className="sr-only">Yes</span>
      </span>
    );
  }
  if (value === "no") {
    return <span className="font-semibold text-ink-500">No</span>;
  }
  return <span>{value}</span>;
}

export function CompareHub() {
  return (
    <>
      <Seo
        title="Compare Virima | Device42, ServiceNow, BMC, Lansweeper, Faddom"
        description="Side-by-side comparisons of Virima with Device42 plus ServiceNow, Device42 plus BMC Discovery, Lansweeper, and Faddom. Last updated September 2026."
      />
      <PageHero
        kicker="Compare"
        title="Four comparisons. The same public sources."
        lede="Virima’s own reading of Device42, ServiceNow, BMC Discovery, Lansweeper, and Faddom. Each page keeps the capability matrix, the limits Virima states about itself, and the September 2026 note."
        visual={<StudioFrame {...VISUALS.runtime} priority badge="Side by side" />}
      />
      <Section className="bg-[#F6F8FB]">
        <div className="grid gap-4 md:grid-cols-2">
          {COMPARES.map((item) => (
            <Link key={item.slug} to={`/compare/${item.slug}`} className="card group tap-card flex h-full flex-col p-5">
              <span className="flex items-start justify-between gap-3">
                <p className="kicker">{item.kicker}</p>
                <NavMark />
              </span>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">{item.title}</h2>
              <p className="mt-2 text-base leading-relaxed text-ink-700">{item.lede}</p>
              <span className="mt-4 text-base font-semibold text-pine">Read the comparison</span>
            </Link>
          ))}
        </div>
        <p className="mt-6 text-base leading-relaxed text-ink-700">{COMPARE_UPDATED}</p>
      </Section>
    </>
  );
}

export function CompareDetail() {
  const { slug = "" } = useParams();
  const page = getCompare(slug);
  if (!page) return <NotFound />;

  return (
    <>
      <Seo title={`${page.title} | Virima`} description={page.description} />
      <PageHero kicker={page.kicker} title={page.headline} lede={page.lede}>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Link to="/demo" className="btn-primary">
            Schedule a demo
          </Link>
          <a href="#matrix" className="btn-line">
            See the comparison
          </a>
        </div>
      </PageHero>
      <div className="border-b border-line bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:py-10">
          <CompareScorecardVisual slug={page.slug} />
        </div>
      </div>
      <Section className="bg-[#F6F8FB]">
        <div className="grid items-center gap-8 xl:grid-cols-2">
          <SectionHeading kicker="What changed in 2026" title="The context around this comparison." lede={page.context} />
          <StudioFrame {...VISUALS.vivid} badge="ViVID" aspect="16/9" />
        </div>
      </Section>
      <Section id="matrix" className="bg-white">
        <SectionHeading kicker="At a glance" title="Capability by capability." />
        <div className="mt-8 hidden lg:block">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="py-3 pr-4 font-medium text-ink-500">
                  Capability
                </th>
                {page.columns.map((column) => (
                  <th key={column} scope="col" className="py-3 pr-4 font-semibold">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {page.rows.map((row) =>
                row.type === "group" ? (
                  <tr key={row.label}>
                    <th
                      scope="colgroup"
                      colSpan={page.columns.length + 1}
                      className="bg-paper px-3 py-2 text-left font-mono text-[11px] uppercase tracking-[0.14em] text-pine"
                    >
                      {row.label}
                    </th>
                  </tr>
                ) : (
                  <tr key={row.feature} className="border-b border-line">
                    <th scope="row" className="py-3 pr-4 text-left font-medium">
                      {row.feature}
                    </th>
                    {row.cells.map((cell, index) => (
                      <td key={page.columns[index]} className="py-3 pr-4 align-top">
                        <Mark value={cell} />
                      </td>
                    ))}
                  </tr>
                ),
              )}
            </tbody>
          </table>
        </div>
        <div className="mt-8 space-y-3 lg:hidden">
          {page.rows.map((row) =>
            row.type === "group" ? (
              <h3 key={row.label} className="pt-3 font-mono text-sm font-semibold uppercase tracking-[0.12em] text-pine">
                {row.label}
              </h3>
            ) : (
              <article key={row.feature} className="card p-4">
                <h3 className="text-base font-semibold leading-snug">{row.feature}</h3>
                <ul className="mt-2 space-y-1 text-base">
                  {row.cells.map((cell, index) => (
                    <li key={page.columns[index]} className="flex min-h-11 items-center justify-between gap-3">
                      <span className="text-ink-700">{page.columns[index]}</span>
                      <span className="text-right font-medium">
                        <Mark value={cell} />
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            ),
          )}
        </div>
      </Section>
      <Section className="bg-[#F6F8FB]">
        <SectionHeading kicker="In practice" title="How the products actually differ." />
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {page.capabilities.map((item) => (
            <article key={item.title} className="card p-5">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-ink-700">{item.body}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section className="bg-white">
        <SectionHeading kicker="Profiles" title="Strengths, limits, and when to choose each." />
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {page.profiles.map((profile) => (
            <article key={profile.name} className="card flex h-full flex-col p-5">
              <h3 className="text-xl font-semibold">{profile.name}</h3>
              <p className="mt-3 font-mono text-sm font-semibold uppercase tracking-[0.12em] text-pine">Strengths</p>
              <ul className="mt-2 space-y-2 text-base">
                {profile.strengths.map((item) => (
                  <li key={item} className="flex gap-2">
                    <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-pine" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 font-mono text-sm font-semibold uppercase tracking-[0.12em] text-ink-700">Limitations</p>
              <ul className="mt-2 space-y-2 text-base text-ink-700">
                {profile.limitations.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-500" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-base leading-relaxed text-ink-700">{profile.choose}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section className="bg-[#F6F8FB]">
        <SectionHeading kicker="FAQ" title="Questions this comparison gets." />
        <div className="mt-8">
          <Qa items={page.faqs} />
        </div>
        {page.slug === "device42-bmc" ? (
          <figure className="card mt-6 p-5">
            <blockquote className="text-sm leading-relaxed">“{STORIES[0].quote}”</blockquote>
            <figcaption className="mt-3 text-sm font-semibold">
              {STORIES[0].name}
              <span className="font-normal text-ink-500"> · {STORIES[0].role}</span>
            </figcaption>
          </figure>
        ) : null}
      </Section>
      <Section className="bg-white">
        <p className="text-sm font-semibold text-ink-950">Also evaluating</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {page.related.map((item) => (
            <Link key={item.slug} to={`/compare/${item.slug}`} className="btn-line">
              {item.label}
            </Link>
          ))}
          <Link to="/maturity" className="btn-primary">
            Take the CMDB maturity assessment
          </Link>
        </div>
        <p className="mt-6 text-base leading-relaxed text-ink-700">{COMPARE_UPDATED}</p>
        <p className="mt-2 text-base leading-relaxed text-ink-700">{COMPARE_DISCLAIMER}</p>
      </Section>
    </>
  );
}
