import { Link, useParams } from "react-router-dom";
import { DEMO_URL } from "../data/live";
import { getPlatformTopic, PLATFORM_TOPICS } from "../data/platform";
import { ArrowIcon } from "../components/Icons";
import { IconBadge } from "../components/icons";
import { Section } from "../components/Section";
import { Seo } from "../components/Seo";
import { SiteLink } from "../components/SiteLink";
import { ClosingCta } from "../components/siteBlocks";
import { TopicBand } from "../components/topicBands";
import { ProductShot } from "../components/ProductShot";
import { VividServiceMap } from "../components/VividServiceMap";
import { CmdbHealthVisual, StudioFrame } from "../components/visuals";
import { NotFound } from "./NotFound";

export function PlatformTopic() {
  const { slug = "" } = useParams();
  const topic = getPlatformTopic(slug);
  if (!topic) return <NotFound />;

  const related = topic.related
    .map((relatedSlug) => PLATFORM_TOPICS.find((item) => item.slug === relatedSlug))
    .filter((item): item is (typeof PLATFORM_TOPICS)[number] => Boolean(item));

  return (
    <>
      <Seo title={`${topic.navLabel} | Virima`} description={topic.description} />
      <header className="border-b border-line bg-white">
        <div
          className={
            topic.slug === "vivid"
              ? "mx-auto max-w-7xl px-4 py-5 sm:py-6"
              : "mx-auto grid max-w-7xl items-stretch gap-6 px-4 py-8 sm:py-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-8 lg:py-12"
          }
        >
          <div className="flex min-w-0 flex-col justify-center">
            <nav aria-label="Breadcrumb" className="text-sm text-ink-500">
              <ol className="flex flex-wrap items-center gap-1.5">
                <li>
                  <Link to="/platform" className="font-semibold text-pine hover:underline">
                    Platform
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="font-medium text-ink-700">{topic.navLabel}</li>
              </ol>
            </nav>
            <div className="mt-4 flex items-center gap-3">
              <IconBadge name={topic.icon} variant="emerald" size="md" />
              <p className="kicker">{topic.kicker}</p>
            </div>
            <h1 className={`mt-3 font-semibold leading-[1.12] tracking-tight text-ink-950 text-balance ${topic.slug === "vivid" ? "text-3xl sm:text-4xl" : "text-4xl sm:text-[2.75rem] sm:leading-[1.1]"}`}>
              {topic.title}
            </h1>
            <p className={`mt-3 max-w-2xl leading-relaxed text-pretty text-ink-700 ${topic.slug === "vivid" ? "text-base" : "mt-4 text-lg"}`}>{topic.lede}</p>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <SiteLink href={DEMO_URL} className="btn-primary">
                Schedule Demo
                <ArrowIcon />
              </SiteLink>
              <Link to="/pricing-plans" className="btn-line">
                See pricing
              </Link>
            </div>
          </div>
          {topic.slug === "vivid" ? null : <TopicHero slug={topic.slug} />}
        </div>
        {topic.slug === "vivid" ? (
          <div className="mx-auto max-w-[96rem] px-4 pb-6 sm:pb-8">
            <VividServiceMap />
          </div>
        ) : null}
      </header>

      <TopicShowcase slug={topic.slug} />

      {topic.sections.map((section, index) => (
        <Section
          key={section.title}
          id={topic.slug === "vivid" && index === 2 ? "blast-radius" : undefined}
          className={index % 2 === 0 ? "bg-paper" : "bg-white"}
        >
          <TopicBand section={section} />
        </Section>
      ))}

      <Section className="bg-white">
        <p className="kicker">Keep going</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950">Related platform modules</h2>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {related.map((item) => (
            <Link key={item.slug} to={`/platform/${item.slug}`} className="card group tap-card rise-card flex h-full flex-col p-5">
              <IconBadge name={item.icon} variant="subtle" size="sm" />
              <h3 className="mt-3 text-lg font-semibold tracking-tight">{item.navLabel}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-700">{item.description}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-pine">
                Open
                <ArrowIcon />
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          <Link to="/trusted-runtime-truth" className="btn-line">
            Trusted Runtime Truth
          </Link>
          <Link to="/platform" className="btn-line">
            All platform areas
          </Link>
          <Link to="/integrations/all-integrations" className="btn-line">
            Integrations
          </Link>
        </div>
      </Section>

      <ClosingCta />
    </>
  );
}

function TopicHero({ slug }: { slug: string }) {
  if (slug === "discovery") {
    return (
      <ProductShot
        src="/images/platform/discovery-architecture.png"
        alt="Virima Discovery architecture: agents, cloud, Discovery App, and the protocols used to reach servers, databases, websites, network, and storage."
        width={952}
        height={630}
        priority
        className="min-h-64"
      />
    );
  }
  if (slug === "itam") {
    return (
      <ProductShot
        src="/images/platform/itam-asset-lifecycle.png"
        alt="Virima IT Asset Lifecycle product screen."
        width={2396}
        height={1194}
        priority
        className="min-h-64"
      />
    );
  }
  if (slug === "itom") {
    return (
      <ProductShot
        src="/images/platform/vivid-maps.png"
        alt="ViVID service map of Lending, Commercial Lending, Consumer Lending, CreditQuest, LaserPro, and SQL Server."
        width={2556}
        height={1279}
        priority
        className="min-h-64"
      />
    );
  }
  if (slug === "security") {
    return (
      <ProductShot
        src="/images/platform/security-vivid-map.png"
        alt="ViVID Service mapping product screen."
        width={784}
        height={457}
        priority
        className="min-h-64"
      />
    );
  }
  if (slug === "itsm") {
    return (
      <ProductShot
        src="/images/platform/itsm-change.png"
        alt="Virima ITSM change management dashboard."
        width={1256}
        height={656}
        priority
        className="min-h-64"
      />
    );
  }
  if (slug === "msp") {
    return (
      <ProductShot
        src="/images/platform/vivid-maps.png"
        alt="ViVID service map used in multi-tenant MSP operations."
        width={2556}
        height={1279}
        priority
        className="min-h-64"
      />
    );
  }
  if (slug === "cmdb") {
    return <StudioFrame src="/images/visuals/runtime-truth-3d.jpg" video="/videos/visuals/runtime-truth-3d.mp4" width={1280} height={720} alt="Frosted glass prism hovering over a navy and white infrastructure lattice joined by emerald links." priority badge="Health scoring" fill className="min-h-64 lg:min-h-[22rem]" />;
  }
  return <StudioFrame src="/images/visuals/runtime-truth-3d.jpg" video="/videos/visuals/runtime-truth-3d.mp4" width={1280} height={720} alt="Frosted glass prism hovering over a navy and white infrastructure lattice joined by emerald links." priority fill className="min-h-64 lg:min-h-[22rem]" />;
}

function TopicShowcase({ slug }: { slug: string }) {
  if (slug === "discovery") {
    return (
      <Section className="bg-white">
        <ProductShot
          src="/images/platform/discovery-architecture.png"
          alt="Virima Discovery architecture diagram."
          width={952}
          height={630}
        />
      </Section>
    );
  }
  if (slug === "cmdb") {
    return (
      <Section className="bg-white">
        <CmdbHealthVisual />
      </Section>
    );
  }
  if (slug === "vivid") {
    const views = [
      { src: "/images/platform/vivid-business-service-map.png", alt: "ViVID Business Service Map", w: 2560, h: 1473 },
      { src: "/images/platform/vivid-application-dependency.png", alt: "ViVID Application Dependency Mapping", w: 2560, h: 1478 },
      { src: "/images/platform/vivid-communication-flows.png", alt: "ViVID Communication Flows", w: 2560, h: 1479 },
      { src: "/images/platform/vivid-cloud-relationships.png", alt: "ViVID Cloud Relationships", w: 2560, h: 1485 },
      { src: "/images/platform/vivid-network-dependencies.png", alt: "ViVID Network Device Dependencies", w: 2560, h: 1490 },
      { src: "/images/platform/vivid-service-topology.png", alt: "ViVID Service Topology", w: 2560, h: 1373 },
    ];
    return (
      <Section className="bg-white">
        <p className="kicker">Six views</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950">The maps from the live ViVID product.</h2>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {views.map((view) => (
            <ProductShot key={view.src} src={view.src} alt={view.alt} width={view.w} height={view.h} />
          ))}
        </div>
      </Section>
    );
  }
  if (slug === "itam") {
    return (
      <Section className="bg-white">
        <div className="grid gap-4 lg:grid-cols-2">
          <ProductShot src="/images/platform/itam-lifecycle.png" alt="Virima ITAM lifecycle: Plan, Procure, Deploy, Monitor, Operate, Retire." width={1672} height={941} />
          <ProductShot src="/images/platform/vivid-maps.png" alt="ViVID maps on the ITAM page." width={2556} height={1279} />
          <ProductShot src="/images/platform/itam-software-license.png" alt="Virima software license product screen." width={2396} height={1194} />
          <ProductShot src="/images/platform/itam-reporting.png" alt="Virima ITAM reporting product screen." width={2400} height={1200} />
          <ProductShot src="/images/platform/itam-discovery-agent.png" alt="Virima Discovery Agent for Windows product screen." width={2410} height={1200} />
          <ProductShot src="/images/platform/itam-vendor-contract.png" alt="Virima vendor and contract product screen." width={2396} height={1200} />
          <ProductShot src="/images/platform/itam-warranty.png" alt="Virima warranty and support product screen." width={2410} height={1200} />
        </div>
      </Section>
    );
  }
  if (slug === "itom") {
    return (
      <Section className="bg-white">
        <div className="grid gap-4 lg:grid-cols-2">
          <ProductShot src="/images/platform/itom-discovery.png" alt="Virima Discovery diagram with edge devices, cloud, and data center." width={1788} height={1086} />
          <ProductShot src="/images/platform/itom-cmdb.png" alt="Virima automated CMDB diagram." width={2100} height={1200} />
          <ProductShot src="/images/platform/cmdb-dashboard.png" alt="Virima CMDB dashboard." width={1717} height={906} />
          <ProductShot src="/images/platform/vivid-bsm.png" alt="ViVID business service map with incident and change overlays." width={1256} height={656} />
        </div>
      </Section>
    );
  }
  if (slug === "security") {
    return (
      <Section className="bg-white">
        <div className="grid gap-4 lg:grid-cols-2">
          <ProductShot src="/images/platform/security-discovery-architecture.png" alt="Virima Discovery architecture." width={622} height={493} />
          <ProductShot src="/images/platform/security-vivid-popup.png" alt="ViVID map with a CI details popup." width={790} height={369} />
          <ProductShot src="/images/platform/cmdb-dashboard.png" alt="Virima CMDB dashboard." width={1717} height={906} />
          <ProductShot src="/images/platform/security-sql-map.png" alt="ViVID map around SQL11." width={784} height={481} />
          <ProductShot src="/images/platform/security-discovery-items.png" alt="Virima discovered items product screen." width={766} height={367} />
          <ProductShot src="/images/platform/security-cmdb-form.png" alt="Virima CMDB CI details product screen." width={783} height={367} />
          <ProductShot src="/images/platform/security-change-dashboard.png" alt="Virima change dashboard product screen." width={787} height={363} />
        </div>
      </Section>
    );
  }
  if (slug === "itsm") {
    return (
      <Section className="bg-white">
        <div className="grid gap-4 lg:grid-cols-2">
          <ProductShot src="/images/platform/itsm-vivid.png" alt="ViVID service map on the ITSM page." width={1256} height={656} />
          <ProductShot src="/images/platform/itsm-incident.png" alt="Virima ITSM incident management screen." width={1256} height={656} />
          <ProductShot src="/images/platform/itsm-change.png" alt="Virima ITSM change management dashboard." width={1256} height={656} />
          <ProductShot src="/images/platform/itsm-request.png" alt="Virima ITSM request fulfillment screen." width={1256} height={656} />
          <ProductShot src="/images/platform/itsm-problem.png" alt="Virima ITSM problem management screen." width={1256} height={656} />
          <ProductShot src="/images/platform/itsm-knowledge.png" alt="Virima ITSM knowledge management screen." width={1256} height={656} />
          <ProductShot src="/images/platform/itsm-portal.png" alt="Virima ITSM self-service portal." width={1256} height={656} />
          <ProductShot src="/images/platform/itsm-catalog.png" alt="Virima ITSM service catalog." width={1256} height={656} />
          <ProductShot src="/images/platform/vivid-bsm.png" alt="ViVID business service map." width={1256} height={656} />
        </div>
      </Section>
    );
  }
  if (slug === "msp") {
    return (
      <Section className="bg-white">
        <div className="grid gap-4 lg:grid-cols-2">
          <ProductShot src="/images/platform/msp-cmdb.png" alt="Virima CMDB diagram for MSP operations." width={1256} height={656} />
          <ProductShot src="/images/platform/msp-portal.png" alt="Virima MSP customer portal." width={1256} height={656} />
          <ProductShot src="/images/platform/msp-flexible.png" alt="Virima MSP flexible deployment diagram." width={1256} height={656} />
          <ProductShot src="/images/platform/cmdb-dashboard.png" alt="Virima CMDB dashboard." width={1717} height={906} />
        </div>
      </Section>
    );
  }
  return null;
}
