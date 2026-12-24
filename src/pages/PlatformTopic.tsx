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
import { CmdbHealthVisual, DiscoveryPipelineVisual, StudioFrame, VISUALS, VividSixViewsVisual } from "../components/visuals";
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
        <div className="mx-auto grid max-w-7xl items-stretch gap-6 px-4 py-8 sm:py-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-8 lg:py-12">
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
            <h1 className="mt-3 text-4xl font-semibold leading-[1.12] tracking-tight text-ink-950 text-balance sm:text-[2.75rem] sm:leading-[1.1]">
              {topic.title}
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-pretty text-ink-700">{topic.lede}</p>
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
          <StudioFrame {...VISUALS[topic.visual]} priority badge={topic.badge} fill className="min-h-64 lg:min-h-[22rem]" />
        </div>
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

function TopicShowcase({ slug }: { slug: string }) {
  if (slug === "discovery") {
    return (
      <Section className="bg-white">
        <div className="grid items-stretch gap-6 lg:grid-cols-2">
          <StudioFrame {...VISUALS.discovery} badge="3 sources" fill className="min-h-64" />
          <DiscoveryPipelineVisual />
        </div>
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
    return (
      <Section className="bg-white">
        <div className="grid items-stretch gap-6 lg:grid-cols-2">
          <StudioFrame {...VISUALS.vivid} badge="Blast radius" fill className="min-h-64" />
          <VividSixViewsVisual />
        </div>
      </Section>
    );
  }
  if (slug === "security") {
    return (
      <Section className="bg-white">
        <div className="grid items-stretch gap-6 lg:grid-cols-2">
          <StudioFrame {...VISUALS.security} badge="NIST NVD" fill className="min-h-64" />
          <div className="card flex flex-col justify-center p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <IconBadge name="shield-alert" variant="emerald" size="md" />
              <p className="font-mono text-sm font-semibold uppercase tracking-[0.12em] text-pine">NIST NVD</p>
            </div>
            <p className="mt-3 text-base leading-relaxed text-pretty text-ink-700">
              NIST NVD is the vulnerability source — not a scanner integration. The overlay puts a finding on the service
              it threatens and leaves the rest of the estate unmarked.
            </p>
          </div>
        </div>
      </Section>
    );
  }
  return null;
}
