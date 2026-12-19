import { useMemo, useState } from "react";
import { CONTACT_URL, DEMO_URL } from "../data/live";
import { INTEGRATION_CATEGORIES, INTEGRATION_CUSTOMERS, INTEGRATION_LOGOS, INTEGRATIONS } from "../data/integrations";
import { ChoiceChip } from "../components/affordance";
import { SiteLink } from "../components/SiteLink";
import { PageHero, Section } from "../components/Section";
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

      <Section id="directory" reveal className="bg-white">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <p className="kicker">Directory</p>
            <h2 className="mt-2 text-[1.875rem] font-semibold leading-tight tracking-tight text-balance text-ink-950 sm:text-4xl" aria-live="polite">
              {visible.length} of 40 connectors
            </h2>
          </div>
          <div className="flex w-full min-w-0 flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <div className="relative min-w-0 flex-1 sm:w-72 sm:flex-none">
              <label htmlFor="integration-search" className="sr-only">
                Search connectors
              </label>
              <SearchIcon />
              <input
                id="integration-search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="toolbar-control field pl-11"
                placeholder="Search connectors"
                type="search"
              />
            </div>
            <div className="relative min-w-0 sm:w-52">
              <label htmlFor="integration-sort" className="sr-only">
                Sort by
              </label>
              <select
                id="integration-sort"
                value={sort}
                onChange={(event) => setSort(event.target.value as SortId)}
                className="toolbar-control field appearance-none pr-10"
              >
                {SORTS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
              <ChevronIcon />
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <p className="text-sm font-semibold text-ink-700">Filter by</p>
          <button type="button" className="btn-line" onClick={reset}>
            Reset Filter
          </button>
        </div>
        <div className="mt-3 flex w-full max-w-full gap-2 overflow-x-auto pb-1 max-lg:flex-wrap max-lg:overflow-x-visible" role="group" aria-label="Integration categories">
          <ChoiceChip active={category === "All"} onClick={() => setCategory("All")} className="px-4">
            All
          </ChoiceChip>
          {INTEGRATION_CATEGORIES.map((item) => (
            <ChoiceChip key={item} active={category === item} onClick={() => setCategory(item)} className="px-4">
              {item}
            </ChoiceChip>
          ))}
        </div>

        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => (
            <li key={item.name} className="integration-card card rise-card flex h-full flex-col p-4">
              <div className="integration-logo logo-plate flex h-14 w-fit max-w-full items-center">
                <img
                  src={INTEGRATION_LOGOS[item.name]}
                  alt=""
                  className="rise-mark max-h-10 w-auto max-w-[11rem] object-contain object-left"
                />
              </div>
              <p className="integration-kicker mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-pine">{item.category}</p>
              <h3 className="integration-name mt-1 text-lg font-semibold">{item.name}</h3>
              <p className="integration-summary mt-2 text-base leading-relaxed text-ink-700">{item.summary}</p>
            </li>
          ))}
        </ul>
        {visible.length === 0 ? (
          <p className="mt-4 text-base leading-relaxed text-ink-700">
            No connectors match that filter. Reset the filter to see all 40.
          </p>
        ) : null}
      </Section>

      <Section reveal className="bg-paper">
        <CustomerLogos heading="Trusted by leading organizations" logos={INTEGRATION_CUSTOMERS} plain />
      </Section>
      <Testimonials />
      <ClosingCta contactLabel="Contact us" />
    </>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 20 20" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500" aria-hidden="true">
      <circle cx="8.5" cy="8.5" r="5.25" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="M12.5 12.5 16.5 16.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg viewBox="0 0 20 20" className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500" aria-hidden="true">
      <path d="M5 7.5 10 12.5 15 7.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
