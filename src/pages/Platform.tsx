import { Link } from "react-router-dom";
import { PLATFORM_TOPICS } from "../data/platform";
import { ArrowIcon } from "../components/Icons";
import { PageHero, Section } from "../components/Section";
import { Seo } from "../components/Seo";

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
      >
        <div className="flex flex-col gap-2 sm:flex-row">
          <Link to="/free-trial" className="btn-primary">
            See Your First Map in 60 Min
            <ArrowIcon />
          </Link>
          <Link to="/pricing" className="btn-line">
            See pricing
          </Link>
        </div>
      </PageHero>
      <Section className="bg-[#F6F8FB]">
        <div className="grid gap-4 md:grid-cols-2">
          {PLATFORM_TOPICS.filter((topic) => topic.slug !== "itsm").map((topic) => (
            <Link key={topic.slug} to={`/platform/${topic.slug}`} className="card flex h-full flex-col p-5 hover:border-pine/40">
              <p className="kicker">{topic.kicker}</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">{topic.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{topic.lede}</p>
              <span className="mt-4 text-sm font-semibold text-pine">Open the deep dive</span>
            </Link>
          ))}
          {extras.map((item) => (
            <Link key={item.to} to={item.to} className="card flex h-full flex-col p-5 hover:border-pine/40">
              <p className="kicker">Also on the platform</p>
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
