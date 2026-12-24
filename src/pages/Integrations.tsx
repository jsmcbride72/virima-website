import { useMemo, useState } from "react";
import { CONTACT_URL, DEMO_URL } from "../data/live";
import {
  INTEGRATION_CATEGORIES,
  INTEGRATION_CATEGORY_ICONS,
  INTEGRATION_CUSTOMERS,
  INTEGRATION_LOGOS,
  INTEGRATIONS,
} from "../data/integrations";
import { ChoiceChip } from "../components/affordance";
import { VirimaIcon } from "../components/icons";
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
        visual={<StudioFrame {...VISUALS.integrations} priority badge="Your stack" />}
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
          <div>
            <SectionHeading kicker="Directory" title="Built to connect across your stack" />
            <p className="sr-only" aria-live="polite">
              {visible.length} of 40 connectors
            </p>
          </div>
          <div className="flex w-full min-w-0 flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <div className="relative min-w-0 flex-1 sm:w-72 sm:flex-none">
              <label htmlFor="integration-search" className="sr-only">
                Search connectors
              </label>
              <VirimaIcon
                name="search"
                size="sm"
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-500"
              />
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
              <VirimaIcon
                name="chevron-down"
                size="sm"
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink-500"
              />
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
          <ChoiceChip
            active={category === "All"}
            onClick={() => setCategory("All")}
            className="px-4"
            icon={INTEGRATION_CATEGORY_ICONS.All}
          >
            All
          </ChoiceChip>
          {INTEGRATION_CATEGORIES.map((item) => (
            <ChoiceChip
              key={item}
              active={category === item}
              onClick={() => setCategory(item)}
              className="px-4"
              icon={INTEGRATION_CATEGORY_ICONS[item]}
            >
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
              <p className="integration-kicker mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-pine">
                <VirimaIcon
                  name={INTEGRATION_CATEGORY_ICONS[item.category as keyof typeof INTEGRATION_CATEGORY_ICONS] ?? "cable"}
                  size="sm"
                />
                {item.category}
              </p>
              <h3 className="integration-name mt-1 text-lg font-semibold">{item.name}</h3>
              <p className="integration-summary mt-2 text-base leading-relaxed text-ink-700">{item.summary}</p>
            </li>
          ))}
        </ul>
        {visible.length === 0 ? (
          <p className="mt-4 text-base leading-relaxed text-ink-700">
            No connectors match that filter. Reset the filter to see the full directory.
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
