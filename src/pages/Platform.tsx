import { Link } from "react-router-dom";
import { DEMO_URL } from "../data/live";
import { PLATFORM_TOPICS } from "../data/platform";
import { ArrowIcon } from "../components/Icons";
import { IconBadge } from "../components/icons";
import { Section, SectionHeading } from "../components/Section";
import { Seo } from "../components/Seo";
import { SiteLink } from "../components/SiteLink";
import { ClosingCta } from "../components/siteBlocks";
import { ProductShot } from "../components/ProductShot";
import { VividServiceMap } from "../components/VividServiceMap";
import { CmdbHealthVisual } from "../components/visuals";

const HUB_MODULES = PLATFORM_TOPICS.filter((topic) => topic.slug !== "itsm");

export function Platform() {
  return (
    <>
      <Seo
        title="Platform — Discovery, CMDB, ViVID, ITAM | Virima"
        description="Virima discovery, an automated CMDB, ViVID service mapping, ITAM, ITOM, cybersecurity asset management, and MSP multi-tenant operations."
      />
      <header className="border-b border-line bg-white">
        <div className="mx-auto grid max-w-7xl items-stretch gap-6 px-4 py-8 sm:py-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-8 lg:py-12">
          <div className="flex min-w-0 flex-col justify-center">
            <div className="flex items-center gap-3">
              <IconBadge name="layers" variant="emerald" size="md" />
              <p className="kicker">Platform · Trusted Runtime Truth</p>
            </div>
            <h1 className="mt-3 text-4xl font-semibold leading-[1.12] tracking-tight text-ink-950 text-balance sm:text-5xl">
              The runtime layer under your ITSM.
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-700">
              Discovery, the CMDB, and ViVID™ service mapping are one platform. Your tickets stay where they are. The
              picture those tickets depend on stops going stale. Service definitions are set by your team — in the UI or
              from a CSV — and the dependencies underneath are discovered.
            </p>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row">
              <SiteLink href={DEMO_URL} className="btn-primary">
                Schedule Demo
                <ArrowIcon />
              </SiteLink>
              <Link to="/pricing-plans" className="btn-line">
                See pricing
              </Link>
            </div>
          </div>
          <ProductShot
            src="/images/platform/discovery-architecture.png"
            alt="Virima Discovery architecture: agents, cloud, Discovery App, and discovered infrastructure."
            width={952}
            height={630}
            priority
            className="min-h-64"
          />
        </div>
      </header>

      <Section className="bg-paper">
        <div className="grid items-stretch gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
          <div className="min-w-0">
            <SectionHeading
              kicker="Trusted Runtime Truth"
              title="Five questions the record has to answer."
              lede="What exists right now, how it is connected, what changed, what could break, and who owns it. That is the operational context layer under agentic IT."
            />
            <Link to="/trusted-runtime-truth" className="btn-line mt-5">
              Open Trusted Runtime Truth
              <ArrowIcon />
            </Link>
          </div>
          <ol className="grid gap-3 sm:grid-cols-2">
            {[
              "What exists right now?",
              "How is it connected?",
              "What changed — and when?",
              "What could break?",
              "Who owns it?",
            ].map((question, index) => (
              <li key={question} className="card flex items-start gap-3 p-4">
                <span className="font-mono text-sm font-semibold text-pine">{String(index + 1).padStart(2, "0")}</span>
                <p className="text-base font-semibold leading-snug text-ink-950">{question}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section id="discovery" className="bg-white">
        <SectionHeading
          kicker="Discovery"
          title="Three sources. One normalized CI."
          lede="Agentless probes, AWS and Azure APIs, and the Work-from-Anywhere agent. Select a source to see the attributes it just wrote onto the CI."
        />
        <div className="mt-8">
          <ProductShot
            src="/images/platform/discovery-architecture.png"
            alt="Virima Discovery architecture diagram."
            width={952}
            height={630}
          />
        </div>
        <Link to="/platform/discovery" className="btn-line mt-6">
          Explore IT Discovery
          <ArrowIcon />
        </Link>
      </Section>

      <Section id="cmdb" className="bg-paper">
        <SectionHeading
          kicker="CMDB"
          title="Health you can score. A lifecycle you can defend."
          lede="Completeness, reconciliation, and freshness update with every cycle. A CI moves from discovered to verified, production, and — when it should — retired."
        />
        <div className="mt-8">
          <CmdbHealthVisual />
        </div>
        <Link to="/platform/cmdb" className="btn-line mt-6">
          Explore CMDB
          <ArrowIcon />
        </Link>
      </Section>

      <Section id="vivid-views" className="bg-white">
        <SectionHeading
          kicker="ViVID™"
          title="Six views of one model."
          lede="Infrastructure, application, business service, blast radius, NIST NVD, and incidents. The estate does not change. The overlay does."
        />
        <div className="mt-8">
          <VividServiceMap />
        </div>
        <Link to="/platform/vivid" className="btn-line mt-6">
          Explore ViVID™
          <ArrowIcon />
        </Link>
      </Section>

      <Section id="security" className="bg-paper">
        <div className="grid items-stretch gap-6 lg:grid-cols-2">
          <ProductShot
            src="/images/platform/security-vivid-map.png"
            alt="ViVID Service mapping product screen."
            width={784}
            height={457}
            className="min-h-64"
          />
          <div className="flex min-w-0 flex-col justify-center">
            <div className="flex items-center gap-3">
              <IconBadge name="shield" variant="emerald" size="md" />
              <p className="kicker">Cybersecurity asset management</p>
            </div>
            <h2 className="mt-3 text-[1.875rem] font-semibold leading-tight tracking-tight text-balance text-ink-950 sm:text-4xl">
              A finding on the service it threatens.
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-pretty text-ink-700">
              NIST NVD is included at no charge. Virima is not a scanner. The inventory and the map are what make a finding
              something you can act on.
            </p>
            <Link to="/platform/security" className="btn-line mt-5 self-start">
              How vulnerability context works
            </Link>
          </div>
        </div>
      </Section>

      <Section className="bg-white">
        <SectionHeading kicker="Deep dives" title="The rest of the platform." />
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {HUB_MODULES.map((topic) => (
            <Link key={topic.slug} to={`/platform/${topic.slug}`} className="card group tap-card rise-card flex h-full flex-col p-5">
              <span className="flex items-start justify-between gap-3">
                <span className="flex min-w-0 items-start gap-3">
                  <IconBadge name={topic.icon} variant="subtle" size="sm" />
                  <p className="kicker mt-1.5">{topic.kicker}</p>
                </span>
              </span>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight">{topic.title}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-700">{topic.lede}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-pine">
                Open the deep dive
                <ArrowIcon />
              </span>
            </Link>
          ))}
          <Link to="/platform/itsm" className="card group tap-card rise-card flex h-full flex-col p-5">
            <span className="flex items-start gap-3">
              <IconBadge name="ticket" variant="subtle" size="sm" />
              <p className="kicker mt-1.5">Also on the platform</p>
            </span>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight">ITSM module</h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-700">
              Optional. The default is still to feed the ITSM you already run.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-pine">
              Read it
              <ArrowIcon />
            </span>
          </Link>
        </div>
      </Section>

      <ClosingCta />
    </>
  );
}
