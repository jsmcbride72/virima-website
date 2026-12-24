import { Fragment, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CONTACT_URL, DEMO_URL, TRIAL_URL } from "../data/live";
import { SiteLink } from "../components/SiteLink";
import { COMPARISON, COMPARISON_TABS, type ComparisonRow } from "../data/pricingComparison";
import { PRICING_FAQS } from "../data/pricingFaqs";
import { CURRENCIES, ENTERPRISE_FEATURES, PRO_FEATURES } from "../data/wave1";
import { CheckIcon, CloseIcon } from "../components/Icons";
import { PageHero, Section, SectionHeading } from "../components/Section";
import { Seo } from "../components/Seo";
import { ChoiceChip } from "../components/affordance";
import { ClosingCta, CustomerLogos, InfoTip, RichFaq, Testimonials } from "../components/siteBlocks";

function PlanMark({ value }: { value: string }) {
  if (value === "yes") {
    return (
      <span className="inline-flex items-center text-pine">
        <CheckIcon className="h-4 w-4" />
        <span className="sr-only">Included</span>
      </span>
    );
  }
  if (value === "no") {
    return (
      <span className="inline-flex items-center font-medium text-ink-500">
        <CloseIcon className="h-4 w-4" />
        <span className="sr-only">Not included</span>
      </span>
    );
  }
  return <span>{value}</span>;
}

function FeatureLabel({ row }: { row: ComparisonRow }) {
  return (
    <span className="inline-flex items-center">
      <span>{row.feature}</span>
      {row.tip ? <InfoTip label={row.feature} text={row.tip} /> : null}
    </span>
  );
}

function PlanCell({ value, tip, label, align }: { value: string; tip?: string; label: string; align?: "start" | "end" }) {
  return (
    <span className="inline-flex items-center">
      <PlanMark value={value} />
      {tip ? <InfoTip label={label} text={tip} align={align} /> : null}
    </span>
  );
}

export function Pricing() {
  const [currency, setCurrency] = useState<(typeof CURRENCIES)[number]["id"]>("usd");
  const [tab, setTab] = useState<(typeof COMPARISON_TABS)[number]>("All");
  const selected = CURRENCIES.find((item) => item.id === currency) ?? CURRENCIES[0];
  const groups = tab === "All" ? COMPARISON : COMPARISON.filter((group) => group.label === tab);

  return (
    <>
      <Seo
        title="Virima Pricing — CMDB, IT Discovery & ITAM Plans | Virima"
        description="Virima pricing: per device, not per user. CMDB, discovery, service mapping, and ITSM integrations in every tier. No add-ons, no mid-contract surprises."
      />
      <PageHero
        kicker="Pricing"
        title="Plans and Pricing"
        lede="Virima Discovery, CMDB, ViVID™ Service Mapping, and ITAM are included in both tiers. No per-module fees, no cost spikes mid-contract."
      />

      <Section reveal className="bg-paper">
        <div className="grid gap-4 lg:grid-cols-2">
          <article className="rise-card flex flex-col rounded-3xl border-2 border-pine bg-white p-6 shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="kicker">Business Pro</p>
              <span className="rounded-full bg-pine-soft px-3 py-1 text-sm font-semibold text-pine">
                Intro pricing through Dec 2026
              </span>
            </div>
            <p className="mt-3 text-base text-ink-700">Best for small to medium-sized businesses.</p>
            <p className="mt-4 flex flex-wrap items-end gap-x-3 gap-y-1">
              <span className="plan-price text-5xl font-semibold tracking-tight">$395</span>
              <span className="mb-1 text-lg font-medium text-ink-500">/mo</span>
              <s className="mb-1 text-lg text-ink-500">
                <span className="sr-only">Previous price </span>$458
              </s>
            </p>
            <p className="mt-1 text-base font-medium text-ink-700">Billed annually — $4,740/year</p>
            <div className="mt-4" role="group" aria-label="Currency">
              <div className="flex flex-wrap gap-2">
                {CURRENCIES.map((item) => (
                  <ChoiceChip key={item.id} active={currency === item.id} onClick={() => setCurrency(item.id)}>
                    {item.label}
                  </ChoiceChip>
                ))}
              </div>
              {selected.note ? <p className="mt-3 text-sm leading-relaxed text-ink-700">{selected.note}</p> : null}
            </div>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row">
              <SiteLink href={CONTACT_URL} className="btn-primary">
                Get started
              </SiteLink>
              <SiteLink href={TRIAL_URL} className="btn-line">
                Request Free Trial
              </SiteLink>
            </div>
            <h3 className="mt-6 text-sm font-semibold uppercase tracking-[0.12em] text-ink-500">Key features</h3>
            <ul className="mt-2">
              {PRO_FEATURES.map((feature) => (
                <li key={feature.text} className="flex items-center gap-1 text-base max-lg:items-start max-lg:gap-2 max-lg:py-1">
                  <CheckIcon className="rise-mark h-4 w-4 shrink-0 text-pine max-lg:mt-0.5" />
                  <span className="max-lg:min-w-0">{feature.text}</span>
                  {feature.tip ? <InfoTip label={feature.text} text={feature.tip} /> : null}
                </li>
              ))}
            </ul>
          </article>

          <article className="card rise-card flex flex-col p-6">
            <p className="kicker">Enterprise</p>
            <p className="mt-3 text-base text-ink-700">Best for large teams needing unlimited scale.</p>
            <p className="mt-4 text-5xl font-semibold tracking-tight">Custom</p>
            <p className="mt-1 text-base font-medium text-ink-700">Scoped to your asset count and needs</p>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row">
              <SiteLink href={DEMO_URL} className="btn-primary">
                Request a Quote
              </SiteLink>
              <SiteLink href={TRIAL_URL} className="btn-line">
                Request Free Trial
              </SiteLink>
            </div>
            <h3 className="mt-6 text-sm font-semibold uppercase tracking-[0.12em] text-ink-500">Key features</h3>
            <ul className="mt-2">
              {ENTERPRISE_FEATURES.map((feature) => (
                <li key={feature.text} className="flex items-center gap-1 text-base max-lg:items-start max-lg:gap-2 max-lg:py-1">
                  <CheckIcon className="rise-mark h-4 w-4 shrink-0 text-pine max-lg:mt-0.5" />
                  <span className="max-lg:min-w-0">{feature.text}</span>
                  {feature.addon ? (
                    <span className="shrink-0 whitespace-nowrap rounded-full bg-paper px-2 py-0.5 text-sm font-semibold text-ink-700">Add-on</span>
                  ) : null}
                  {feature.tip ? <InfoTip label={feature.text} text={feature.tip} align="end" /> : null}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </Section>

      <Section id="comparison" reveal className="bg-white">
        <SectionHeading kicker="Comparison" title="Full Feature-by-Feature Comparison" />
        <div className="mt-6 flex w-full max-w-full gap-2 overflow-x-auto pb-1 max-lg:flex-wrap max-lg:overflow-x-visible" role="tablist" aria-label="Comparison categories">
          {COMPARISON_TABS.map((item) => (
            <ChoiceChip
              key={item}
              role="tab"
              tone="inverse"
              active={tab === item}
              onClick={() => setTab(item)}
              id={`compare-tab-${item.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
              ariaControls="comparison-table"
              className="px-4"
            >
              {item}
            </ChoiceChip>
          ))}
        </div>

        <div id="comparison-table" role="tabpanel" className="mt-6 hidden max-w-full overflow-x-auto md:block">
          <table className="w-full border-collapse text-left text-sm">
            <caption className="sr-only">Business Pro and Enterprise feature comparison</caption>
            <thead className="sticky top-[var(--site-header,4rem)] z-20 bg-white">
              <tr className="border-b border-line">
                <th scope="col" className="w-[46%] py-3 pr-4 font-medium text-ink-500">
                  Features
                </th>
                <th scope="col" className="w-[27%] py-3 pr-4 font-semibold">
                  Business Pro
                </th>
                <th scope="col" className="w-[27%] py-3 font-semibold">
                  Enterprise
                </th>
              </tr>
            </thead>
            <tbody>
              {groups.map((group) => (
                <Fragment key={group.id}>
                  <tr>
                    <th
                      scope="colgroup"
                      colSpan={3}
                      className="bg-paper px-3 py-2 text-left font-mono text-[11px] uppercase tracking-[0.14em] text-pine"
                    >
                      {group.label}
                    </th>
                  </tr>
                  {group.rows.map((row) => (
                    <tr key={row.feature} className="compare-row border-b border-line">
                      <th scope="row" className="py-1 pr-4 text-left font-medium">
                        <FeatureLabel row={row} />
                      </th>
                      <td className="py-1 pr-4">
                        <PlanCell value={row.pro} tip={row.proTip} label={`${row.feature} on Business Pro`} />
                      </td>
                      <td className="py-1">
                        <PlanCell
                          value={row.enterprise}
                          tip={row.enterpriseTip}
                          label={`${row.feature} on Enterprise`}
                          align="end"
                        />
                      </td>
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 space-y-4 md:hidden">
          {groups.map((group) => (
            <article key={group.id} className="card rise-card p-4">
              <h3 className="font-mono text-sm font-semibold uppercase tracking-[0.12em] text-pine">{group.label}</h3>
              <ul className="mt-3 space-y-3">
                {group.rows.map((row) => (
                  <li key={row.feature} className="rounded-xl border border-line p-3">
                    <p className="text-base font-semibold leading-snug">
                      <FeatureLabel row={row} />
                    </p>
                    <dl className="mt-2 grid grid-cols-2 gap-2">
                      <div className="min-w-0 rounded-lg bg-paper px-2.5 py-2">
                        <dt className="text-xs font-semibold uppercase tracking-wide text-ink-500">Business Pro</dt>
                        <dd className="mt-1 text-base font-semibold leading-snug">
                          <PlanCell value={row.pro} tip={row.proTip} label={`${row.feature} on Business Pro`} />
                        </dd>
                      </div>
                      <div className="min-w-0 rounded-lg bg-paper px-2.5 py-2">
                        <dt className="text-xs font-semibold uppercase tracking-wide text-ink-500">Enterprise</dt>
                        <dd className="mt-1 text-base font-semibold leading-snug">
                          <PlanCell value={row.enterprise} tip={row.enterpriseTip} label={`${row.feature} on Enterprise`} />
                        </dd>
                      </div>
                    </dl>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section reveal className="bg-paper">
        <CustomerLogos />
      </Section>
      <Testimonials bank="US-Based bank" />

      <Section id="faq" reveal className="bg-paper">
        <SectionHeading kicker="— Frequently asked questions" title="Straight Answers on Pricing" />
        <div className="mt-8">
          <RichFaq items={PRICING_FAQS} initialId="asset" />
        </div>
      </Section>

      <ClosingCta />
      <ExitOffer />
    </>
  );
}

function ExitOffer() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const blocked = useRef(false);

  useEffect(() => {
    let armed = false;
    try {
      if (sessionStorage.getItem("virima-pricing-exit") === "1") {
        blocked.current = true;
        return;
      }
    } catch {
      /* session storage can be unavailable */
    }
    const arm = window.setTimeout(() => {
      armed = true;
    }, 5000);
    const onOut = (event: MouseEvent) => {
      if (!armed || blocked.current || event.clientY > 0) return;
      setOpen(true);
    };
    document.addEventListener("mouseout", onOut);
    return () => {
      window.clearTimeout(arm);
      document.removeEventListener("mouseout", onOut);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>("a, button")?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const dismiss = () => {
    blocked.current = true;
    setOpen(false);
    try {
      sessionStorage.setItem("virima-pricing-exit", "1");
    } catch {
      /* ignore */
    }
  };

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div className="fixed inset-0 z-[140] flex items-end justify-center bg-ink-950/50 p-4 sm:items-center">
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="pricing-exit-title"
        className="w-full max-w-md rounded-3xl bg-white p-6 shadow-card"
      >
        <div className="flex items-start justify-between gap-3">
          <h2 id="pricing-exit-title" className="text-2xl font-semibold tracking-tight">
            Still weighing your options?
          </h2>
          <button type="button" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line" onClick={dismiss}>
            <CloseIcon />
            <span className="sr-only">Close</span>
          </button>
        </div>
        <p className="mt-3 text-base leading-relaxed text-ink-700">Got questions? Our team can help you find the right fit.</p>
        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <SiteLink href={CONTACT_URL} className="btn-primary" onClick={dismiss}>
            Contact Us
          </SiteLink>
          <button type="button" className="btn-line" onClick={dismiss}>
            No thanks, I'll keep going
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
