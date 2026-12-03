import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { INTEGRATION_CATEGORIES, INTEGRATIONS, ITSM_DETAILS } from "../data/integrations";
import { PageHero, Section, SectionHeading } from "../components/Section";
import { Seo } from "../components/Seo";
import { ServiceNowSyncVisual, StudioFrame, VISUALS } from "../components/visuals";
import { cx } from "../lib/cx";

export function Integrations() {
  const [category, setCategory] = useState<(typeof INTEGRATION_CATEGORIES)[number]>("All");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState("servicenow");

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return INTEGRATIONS.filter((item) => {
      const categoryOk = category === "All" || item.category === category;
      const textOk = !needle || `${item.name} ${item.category} ${item.summary}`.toLowerCase().includes(needle);
      return categoryOk && textOk;
    });
  }, [category, query]);

  return (
    <>
      <Seo
        title="Integrations | Virima"
        description="Forty Virima integrations across ITSM, AWS, Azure, containers, identity, and NIST NVD. ServiceNow syncs with no admin agent and zero custom code."
      />
      <PageHero
        kicker="Integrations"
        title="The directory. Filter it. Search it."
        lede="Bi-directional ITSM for seven platforms. Cloud discovery is led by AWS and Azure. Vulnerability intelligence comes from NIST NVD, included at no charge."
        visual={<StudioFrame {...VISUALS.integrations} priority badge="Bi-directional" />}
      />
      <Section className="bg-white">
        <SectionHeading
          kicker="ServiceNow"
          title="Four steps. No admin agent. Zero custom code."
          lede="ServiceNow governs your workflows. Virima governs the truth behind them."
        />
        <div className="mt-8">
          <ServiceNowSyncVisual />
        </div>
      </Section>
      <Section id="itsm" className="bg-[#F6F8FB]">
        <SectionHeading kicker="ITSM" title="Seven bi-directional connectors." lede="Cherwell is covered with Ivanti. These are the ITSM platforms on virima.com." />
        <div className="mt-6 flex flex-wrap gap-2">
          {ITSM_DETAILS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={open === item.id}
              onClick={() => setOpen(item.id)}
              className={cx(
                "inline-flex min-h-11 items-center rounded-full border px-4 text-base font-semibold",
                open === item.id ? "border-pine bg-pine-soft text-pine" : "border-line bg-white text-ink-700",
              )}
            >
              {item.name}
            </button>
          ))}
        </div>
        {ITSM_DETAILS.filter((item) => item.id === open).map((item) => (
          <article key={item.id} className="card mt-4 p-5" aria-live="polite">
            <h3 className="text-2xl font-semibold tracking-tight">{item.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-700">{item.summary}</p>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink-500">
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </Section>
      <Section className="bg-white">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading kicker="Directory" title={`${visible.length} integrations`} />
          <label htmlFor="integration-search" className="block text-base font-medium">
            Search
            <input
              id="integration-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="field mt-1.5 sm:w-64"
              placeholder="ServiceNow, Okta, NVD…"
              type="search"
            />
          </label>
        </div>
        <div className="mt-5 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Integration categories">
          {INTEGRATION_CATEGORIES.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              id={`integration-tab-${item.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
              aria-selected={category === item}
              aria-controls="integration-directory"
              onClick={() => setCategory(item)}
              className={cx(
                "inline-flex min-h-11 shrink-0 items-center rounded-full border px-4 text-base font-semibold",
                category === item ? "border-pine bg-ink-950 text-white" : "border-line bg-white text-ink-700",
              )}
            >
              {item}
            </button>
          ))}
        </div>
        <ul
          id="integration-directory"
          role="tabpanel"
          aria-labelledby={`integration-tab-${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
          className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visible.map((item) => (
            <li key={item.name} className="card p-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-pine">{item.category}</p>
              <h3 className="mt-1 text-lg font-semibold">{item.name}</h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-500">{item.summary}</p>
            </li>
          ))}
        </ul>
        {visible.length === 0 ? <p className="mt-4 text-sm text-ink-500">Nothing matches that filter. Clear the search or choose All.</p> : null}
        <p className="mt-6 text-sm leading-relaxed text-ink-500">
          Full REST API access is in both plans, including for an AI agent.{" "}
          <Link to="/compare" className="font-semibold text-pine">
            See how the ITSM story compares
          </Link>
          .
        </p>
      </Section>
    </>
  );
}
