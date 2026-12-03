import { Link } from "react-router-dom";
import { LEADERS, OFFICES, WHY } from "../data/company";
import { PageHero, Section, SectionHeading } from "../components/Section";
import { Seo } from "../components/Seo";
import { StudioFrame, VISUALS } from "../components/visuals";

export function Company() {
  return (
    <>
      <Seo
        title="Company | Virima"
        description="Why Virima, the leadership team, and offices in Cumming, Georgia and Bengaluru. SaaS since 2015."
      />
      <PageHero
        kicker="Company"
        title="SaaS since 2015. Built for the record agents will act on."
        lede="Virima is headquartered in the United States, with a development center in Bengaluru. The product position is Trusted Runtime Truth: discovered, mapped, and portable across the ITSM you already run."
        visual={<StudioFrame {...VISUALS.runtime} priority badge="Trusted Runtime Truth" />}
      >
        <div className="flex flex-col gap-2 sm:flex-row">
          <Link to="/contact" className="btn-primary">
            Contact
          </Link>
          <Link to="/partners" className="btn-line">
            Partners
          </Link>
        </div>
      </PageHero>
      <Section id="why" className="scroll-mt-24 bg-[#F6F8FB]">
        <SectionHeading kicker="Why Virima" title="Three differences." />
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {WHY.map((item) => (
            <article key={item.title} className="card p-5">
              <h3 className="text-xl font-semibold tracking-tight">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{item.body}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-ink-500">
          EMA Research, 2025, is the source Virima cites for a 70% improvement in MTTR. The other benefits Virima names: fewer failed changes, a lower cost of ownership, and audit-ready evidence in minutes. Audiences are the same four groups as the Trusted Runtime Truth page — executives, I&O leaders, ITSM and asset teams, and the engineers who influence the choice.
        </p>
        <Link to="/trusted-runtime-truth" className="btn-line mt-5">
          Read Trusted Runtime Truth
        </Link>
      </Section>
      <Section id="about" className="scroll-mt-24 bg-white">
        <SectionHeading kicker="About" title="Leadership" lede="Names as published on virima.com." />
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {LEADERS.map((person) => (
            <li key={person.name} className="card p-4">
              <p className="font-semibold">{person.name}</p>
              <p className="text-sm text-ink-500">{person.role}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {OFFICES.map((office) => (
            <article key={office.name} className="card p-5">
              <h3 className="font-semibold">{office.name}</h3>
              {office.lines.map((line) => (
                <p key={line} className="text-sm text-ink-500">
                  {line}
                </p>
              ))}
            </article>
          ))}
        </div>
      </Section>
      <Section className="bg-[#F6F8FB]">
        <div className="grid items-center gap-8 xl:grid-cols-2">
          <div>
            <SectionHeading
              kicker="Security"
              title="What the audits actually cover."
              lede="SOC 2 Type 2. ISO/IEC 27001:2022. ISO/IEC 27017:2015 for cloud. SaaS is hosted multi-region on AWS. Credentials for discovery stay on the Discovery App. RBAC, MFA, and SSO are part of the platform. Virima does not claim FedRAMP or a HIPAA certification."
            />
            <div className="mt-6 flex flex-col gap-2 sm:flex-row">
              <Link to="/customers" className="btn-line">
                Customers and reviews
              </Link>
              <Link to="/contact" className="btn-primary">
                Talk to Virima
              </Link>
            </div>
          </div>
          <StudioFrame {...VISUALS.security} badge="SOC 2 · ISO" aspect="4/3" />
        </div>
      </Section>
    </>
  );
}
