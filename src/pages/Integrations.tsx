import { useMemo, useState } from "react";
import { CONTACT_URL, DEMO_URL } from "../data/live";
import { INTEGRATION_CATEGORIES, INTEGRATIONS } from "../data/integrations";
import { ChoiceChip } from "../components/affordance";
import { SiteLink } from "../components/SiteLink";
import { PageHero, Section, SectionHeading } from "../components/Section";
import { Seo } from "../components/Seo";
import { ClosingCta, CustomerLogos, Testimonials } from "../components/siteBlocks";
import { StudioFrame, VISUALS } from "../components/visuals";

const SORTS = [
  { id: "listed", label: "Listed order" },
  { id: "az", label: "Name A–Z" },
  { id: "za", label: "Name Z–A" },
  { id: "category", label: "Category" },
] as const;

type SortId = (typeof SORTS)[number]["id"];
type CategoryFilter = "All" | (typeof INTEGRATION_CATEGORIES)[number];

export function Integrations() {
  const [category, setCategory] = useState<CategoryFilter>("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortId>("listed");

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const filtered = INTEGRATIONS.filter((item) => {
      const categoryOk = category === "All" || item.category === category;
      const textOk = !needle || `${item.name} ${item.category} ${item.summary}`.toLowerCase().includes(needle);
      return categoryOk && textOk;
    });
    const ranked = [...filtered];
    if (sort === "az") ranked.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "za") ranked.sort((a, b) => b.name.localeCompare(a.name));
    if (sort === "category") ranked.sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
    return ranked;
  }, [category, query, sort]);

  const reset = () => {
    setCategory("All");
    setQuery("");
    setSort("listed");
  };

  return (
    <>
      <Seo
        title="Virima Integrations: ServiceNow, Ivanti, Jira & More | Virima"
        description="Virima integrates bi-directionally with ServiceNow, Ivanti, Jira Service Management, Halo, and Xurrent. Every connection keeps CMDB and ITSM data in sync."
      />
      <PageHero
        kicker="Feature Integrations"
        title="One Platform. Every IT Integration."
        lede="Connect all your IT tools into one unified platform. Virima integrations eliminate silos, automate data flow, and keep your CMDB accurate and reliable."
        visual={<StudioFrame {...VISUALS.integrations} priority badge="40 connectors" />}
      >
        <div className="flex flex-col gap-2 sm:flex-row">
          <SiteLink href={DEMO_URL} className="btn-primary">
            Schedule Demo
          </SiteLink>
          <SiteLink href={CONTACT_URL} className="btn-line">
            Contact us
          </SiteLink>
        </div>
      </PageHero>

      <Section id="directory" className="bg-white">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading kicker="Directory" title={`${visible.length} of 40 connectors`} />
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <label htmlFor="integration-search" className="block text-base font-medium">
              Search
              <input
                id="integration-search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="field mt-1.5 sm:w-64"
                placeholder="ServiceNow, Okta, AWS…"
                type="search"
              />
            </label>
            <label htmlFor="integration-sort" className="block text-base font-medium">
              Sort by
              <select
                id="integration-sort"
                value={sort}
                onChange={(event) => setSort(event.target.value as SortId)}
                className="field mt-1.5 sm:w-48"
              >
                {SORTS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <p className="text-sm font-semibold text-ink-700">Filter by</p>
          <button type="button" className="btn-line" onClick={reset}>
            Reset Filter
          </button>
        </div>
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Integration categories">
          <ChoiceChip active={category === "All"} onClick={() => setCategory("All")} className="px-4">
            All
          </ChoiceChip>
          {INTEGRATION_CATEGORIES.map((item) => (
            <ChoiceChip key={item} active={category === item} onClick={() => setCategory(item)} className="px-4">
              {item}
            </ChoiceChip>
          ))}
        </div>

        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
          {visible.map((item) => (
            <li key={item.name} className="card flex h-full flex-col p-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-pine">{item.category}</p>
              <h3 className="mt-1 text-lg font-semibold">{item.name}</h3>
              <p className="mt-2 text-base leading-relaxed text-ink-700">{item.summary}</p>
            </li>
          ))}
        </ul>
        {visible.length === 0 ? (
          <p className="mt-4 text-base leading-relaxed text-ink-700">
            No connectors match that filter. Reset the filter to see all 40.
          </p>
        ) : null}
      </Section>

      <Section className="bg-paper">
        <CustomerLogos heading="Trusted by leading organizations" />
      </Section>
      <Testimonials />
      <ClosingCta contactLabel="Contact us" />
    </>
  );
}
