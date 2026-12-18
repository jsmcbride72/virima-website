import { Link } from "react-router-dom";
import { PLATFORM_TOPICS } from "../data/platform";
import { NavMark } from "../components/affordance";
import { ArrowIcon } from "../components/Icons";
import { PageHero, Section, SectionHeading } from "../components/Section";
import { Seo } from "../components/Seo";
import { CmdbHealthVisual, DiscoveryPipelineVisual, StudioFrame, VISUALS, VividSixViewsVisual } from "../components/visuals";

const extras = [
  { to: "/trusted-runtime-truth", title: "Trusted Runtime Truth", lede: "Five questions, three pillars, and the data layer an AI agent has to clear." },
  { to: "/platform/itsm", title: "ITSM module", lede: "Optional. The default is still to feed the ITSM you already run." },
];

export function Platform() {
  return (
    <>
      <Seo
        title="Platform — Discovery, CMDB, ViVID, ITAM | Virima"
        description="Virima discovery, an automated CMDB, ViVID service mapping, ITAM, ITOM, cybersecurity asset management, and MSP multi-tenant operations."
      />
      <PageHero
        kicker="Platform"
        title="The runtime layer under your ITSM."
        lede="Discovery, the CMDB, and ViVID™ service mapping are one platform. Your tickets stay where they are. The picture those tickets depend on stops going stale. Service definitions are set by your team — in the UI or from a CSV — and the dependencies underneath are discovered."
        visual={<StudioFrame {...VISUALS.runtime} priority badge="Discovery · CMDB · ViVID" />}
      >
        <div className="flex flex-col gap-2 sm:flex-row">
          <Link to="/free-trial" className="btn-primary">
            See Your First Map in 60 Min
            <ArrowIcon />
          </Link>
          <Link to="/pricing-plans" className="btn-line">
            See pricing
          </Link>
        </div>
      </PageHero>

      <Section id="discovery" className="bg-white">
        <SectionHeading
          kicker="Discovery"
          title="Three sources. One normalized CI."
          lede="Agentless probes, AWS and Azure APIs, and the Work-from-Anywhere agent. Select a source to see the attributes it just wrote onto the CI."
        />
        <div className="mt-8 grid items-start gap-6 lg:grid-cols-2">
          <StudioFrame {...VISUALS.discovery} badge="3 sources" />
          <DiscoveryPipelineVisual />
        </div>
      </Section>

      <Section id="cmdb" className="bg-[#F6F8FB]">
        <SectionHeading
          kicker="CMDB"
          title="Health you can score. A lifecycle you can defend."
          lede="Completeness, reconciliation, and freshness update with every cycle. A CI moves from discovered to verified, production, and — when it should — retired."
        />
        <div className="mt-8">
          <CmdbHealthVisual />
        </div>
      </Section>

      <Section id="vivid-views" className="bg-white">
        <SectionHeading
          kicker="ViVID™"
          title="Six views of one model."
          lede="Infrastructure, application, business service, blast radius, NIST NVD, and incidents. The estate does not change. The overlay does."
        />
        <div className="mt-8 grid items-start gap-6 lg:grid-cols-2">
          <StudioFrame {...VISUALS.vivid} badge="Blast radius" />
          <VividSixViewsVisual />
        </div>
      </Section>

      <Section id="security" className="bg-[#F6F8FB]">
        <div className="grid items-center gap-6 lg:grid-cols-2">
          <StudioFrame {...VISUALS.security} badge="NIST NVD" />
          <div className="min-w-0">
            <SectionHeading
              kicker="Cybersecurity asset management"
              title="A finding on the service it threatens."
              lede="NIST NVD is included at no charge. Virima is not a scanner. The inventory and the map are what make a finding something you can act on."
            />
            <Link to="/platform/security" className="btn-line mt-5">
              How vulnerability context works
            </Link>
          </div>
        </div>
      </Section>

      <Section className="bg-white">
        <SectionHeading kicker="Deep dives" title="The rest of the platform." />
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {PLATFORM_TOPICS.filter((topic) => topic.slug !== "itsm").map((topic) => (
            <Link key={topic.slug} to={`/platform/${topic.slug}`} className="card group tap-card flex h-full flex-col p-5">
              <span className="flex items-start justify-between gap-3">
                <p className="kicker">{topic.kicker}</p>
                <NavMark />
              </span>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">{topic.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{topic.lede}</p>
              <span className="mt-4 text-sm font-semibold text-pine">Open the deep dive</span>
            </Link>
          ))}
          {extras.map((item) => (
            <Link key={item.to} to={item.to} className="card group tap-card flex h-full flex-col p-5">
              <span className="flex items-start justify-between gap-3">
                <p className="kicker">Also on the platform</p>
                <NavMark />
              </span>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{item.lede}</p>
              <span className="mt-4 text-sm font-semibold text-pine">Read it</span>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
