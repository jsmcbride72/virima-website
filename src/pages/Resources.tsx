import { Link } from "react-router-dom";
import { LEARNING, OUTBOUND, RESOURCE_FAQS, WHITEPAPERS } from "../data/resources";
import { NavMark } from "../components/affordance";
import { Qa } from "../components/Qa";
import { PageHero, Section, SectionHeading } from "../components/Section";
import { Seo } from "../components/Seo";
import { StudioFrame, VISUALS } from "../components/visuals";

export function Resources() {
  return (
    <>
      <Seo
        title="Resources | Virima"
        description="Virima whitepapers, the learning center, FAQs, and the CMDB maturity assessment across six pillars."
      />
      <PageHero
        kicker="Resources"
        title="Whitepapers, guides, and a maturity check."
        lede="Seventeen whitepapers and data sheets, six learning-center guides, the questions buyers actually ask, and a maturity check across six pillars. The long-form PDFs stay on virima.com."
        visual={<StudioFrame {...VISUALS.runtime} priority badge="Library" />}
      >
        <Link to="/maturity" className="btn-primary">
          Start the maturity check
        </Link>
      </PageHero>
      <Section id="whitepapers" className="scroll-mt-24 bg-[#F6F8FB]">
        <SectionHeading
          kicker="Whitepapers"
          title="Seventeen titles."
          lede="Gated PDFs live on virima.com. Titles below match the current library so you can ask for the right one."
        />
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {WHITEPAPERS.map((item) => (
            <li key={item.title}>
              <a href="https://virima.com/whitepapers" className="card group tap-card flex h-full flex-col p-4">
                <span className="flex items-start justify-between gap-3">
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-pine">{item.note}</span>
                  <NavMark />
                </span>
                <span className="mt-2 font-semibold text-ink-950">{item.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </Section>
      <Section id="learning" className="scroll-mt-24 bg-white">
        <SectionHeading
          kicker="Learning center"
          title="Guides and a glossary."
          lede="The long-form guides stay on virima.com. These are the six entry points."
        />
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {LEARNING.map((item) => (
            <li key={item.title}>
              <a href={item.href} className="card group tap-card flex min-h-11 items-start justify-between gap-3 p-4 font-semibold text-ink-950">
                <span>{item.title}</span>
                <NavMark />
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <h3 className="text-sm font-semibold">Also on virima.com</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {OUTBOUND.map((item) => (
              <li key={item.label}>
                <a href={item.href} className="btn-line">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <Section id="faqs" className="scroll-mt-24 bg-[#F6F8FB]">
        <SectionHeading kicker="FAQs" title="What Virima is, and what a CMDB is not." />
        <div className="mt-6">
          <Qa items={RESOURCE_FAQS} />
        </div>
      </Section>
      <Section className="bg-white">
        <div className="grid items-center gap-8 xl:grid-cols-2">
          <div>
            <SectionHeading
              kicker="CMDB maturity"
              title="27 questions. 6 pillars. 72 points."
              lede="Discovery, data quality, service mapping, governance, ITSM integration, and AI-readiness. The full assessment is about five or six minutes. This site’s check is the one-question-per-pillar teaser, scored before you send it."
            />
            <Link to="/maturity" className="btn-primary mt-6">
              Open the six-pillar check
            </Link>
          </div>
          <StudioFrame {...VISUALS.discovery} badge="6 pillars" aspect="4/3" />
        </div>
      </Section>
    </>
  );
}
