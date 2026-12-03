import { Link } from "react-router-dom";
import { SOLUTION_PARTNERS, TECH_PARTNERS } from "../data/company";
import { PARTNER_PORTAL_URL } from "../data/nav";
import { PageHero, Section, SectionHeading } from "../components/Section";
import { Seo } from "../components/Seo";
import { StudioFrame, VISUALS } from "../components/visuals";

export function Partners() {
  return (
    <>
      <Seo
        title="Partners | Virima"
        description="Virima technology partners and solution partners across North America, Europe, ANZ, Africa, and the Middle East."
      />
      <PageHero
        kicker="Partners"
        title="Technology alliances and the firms that deliver them."
        lede="Ivanti, Halo, TeamDynamix, Xurrent, Jira Service Management, and Hornbill on the technology side. Eighteen solution partners and distributors across the regions Virima publishes."
        visual={<StudioFrame {...VISUALS.integrations} priority badge="Alliances" />}
      >
        <a href={PARTNER_PORTAL_URL} className="btn-primary">
          Partner portal
        </a>
      </PageHero>
      <Section className="bg-white">
        <SectionHeading kicker="Technology" title="The platforms Virima syncs with, as alliances." />
        <div className="mt-8 grid gap-3 md:grid-cols-2">
          {TECH_PARTNERS.map((partner) => (
            <article key={partner.name} className="card p-5">
              <h3 className="text-lg font-semibold">{partner.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{partner.note}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section className="bg-[#F6F8FB]">
        <SectionHeading kicker="Solution partners" title="Who delivers Virima, and where." />
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SOLUTION_PARTNERS.map((partner) => (
            <li key={partner.name} className="card p-4">
              <p className="font-semibold">{partner.name}</p>
              <p className="text-sm text-ink-500">{partner.region}</p>
              {partner.note ? <p className="mt-1 text-xs font-medium text-pine">{partner.note}</p> : null}
            </li>
          ))}
        </ul>
        <Link to="/contact" className="btn-line mt-6">
          Talk to the partner team
        </Link>
      </Section>
    </>
  );
}
