import { Fragment } from "react";
import { Link } from "react-router-dom";
import { COMPARISON } from "../content";
import { Estimator } from "../components/Estimator";
import { FaqList } from "../components/FaqList";
import { CheckIcon } from "../components/Icons";
import { PriceCards } from "../components/PriceCards";
import { PageHero, Section, SectionHeading } from "../components/Section";
import { Seo } from "../components/Seo";

function Cell({ value }: { value: string }) {
  if (value === "Included") {
    return (
      <span className="inline-flex items-center gap-1.5 font-medium text-pine">
        <CheckIcon className="h-4 w-4" />
        Included
      </span>
    );
  }
  return <span>{value}</span>;
}

export function Pricing() {
  return (
    <>
      <Seo
        title="Pricing | Virima"
        description="Virima Business Pro is $395/mo ($4,740/yr) for 2,000 assets. Discovery, CMDB, ViVID, and ITAM are included. Enterprise is custom. No per-module fees."
      />
      <PageHero
        kicker="Pricing"
        title="One price. The core modules included."
        lede="Business Pro is $395 a month, billed annually at $4,740, for up to 2,000 assets. Discovery, CMDB, ViVID™ service mapping, and ITAM are in the plan. Enterprise is quoted to the estate."
      >
        <Link to="/free-trial" className="btn-primary">
          See your first map
        </Link>
      </PageHero>
      <Section className="bg-paper">
        <PriceCards />
        <div className="mt-4">
          <Estimator />
        </div>
      </Section>
      <Section id="comparison" className="bg-white">
        <SectionHeading
          kicker="Comparison"
          title="Same product. Different scale."
          lede="Business Pro and Enterprise both include discovery, the CMDB, ViVID service mapping, and ITAM. You are choosing estate size, hosting, and how much help you want standing it up."
        />
        <div className="mt-8 hidden md:block">
          <table className="w-full table-fixed border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="w-1/2 py-3 pr-4 font-medium text-ink-500">
                  Capability
                </th>
                <th scope="col" className="w-1/4 py-3 pr-4 font-semibold">
                  Business Pro
                </th>
                <th scope="col" className="w-1/4 py-3 font-semibold">
                  Enterprise
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map((group) => (
                <Fragment key={group.group}>
                  <tr>
                    <th scope="colgroup" colSpan={3} className="bg-paper px-3 py-2 text-left font-mono text-[11px] uppercase tracking-[0.14em] text-pine">
                      {group.group}
                    </th>
                  </tr>
                  {group.rows.map((row) => (
                    <tr key={row.feature} className="border-b border-line">
                      <th scope="row" className="py-3 pr-4 text-left font-medium">
                        {row.feature}
                      </th>
                      <td className="py-3 pr-4">
                        <Cell value={row.pro} />
                      </td>
                      <td className="py-3">
                        <Cell value={row.enterprise} />
                      </td>
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-8 space-y-4 md:hidden">
          {COMPARISON.map((group) => (
            <article key={group.group} className="card p-4">
              <h3 className="font-mono text-sm font-semibold uppercase tracking-[0.12em] text-pine">{group.group}</h3>
              <ul className="mt-3 divide-y divide-line">
                {group.rows.map((row) => (
                  <li key={row.feature} className="py-3">
                    <p className="text-base font-semibold">{row.feature}</p>
                    <p className="mt-1 text-base">
                      <span className="text-ink-700">Business Pro · </span>
                      <Cell value={row.pro} />
                    </p>
                    <p className="mt-1 text-base">
                      <span className="text-ink-700">Enterprise · </span>
                      <Cell value={row.enterprise} />
                    </p>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="mt-4 text-base leading-relaxed text-ink-700">
          Incident and change overlays need a supported ITSM integration. Enterprise pricing for very large estates is
          based on server operating systems and physical devices. White-glove onboarding is available as an add-on.
        </p>
      </Section>
      <Section id="faq" className="bg-paper">
        <SectionHeading kicker="FAQ" title="The questions procurement actually asks." />
        <div className="mt-8">
          <FaqList />
        </div>
      </Section>
    </>
  );
}
