import { Link, useParams } from "react-router-dom";
import { getPlatformTopic, PLATFORM_TOPICS } from "../data/platform";
import { PageHero, Section } from "../components/Section";
import { Seo } from "../components/Seo";
import { TopicBand } from "../components/topicBands";
import { CmdbHealthVisual, DiscoveryPipelineVisual, StudioFrame, VISUALS, VividSixViewsVisual } from "../components/visuals";
import { NotFound } from "./NotFound";

const HERO_VISUAL: Record<string, { badge: string; visual: keyof typeof VISUALS }> = {
  itam: { badge: "Asset record", visual: "discovery" },
  itom: { badge: "Multi-source", visual: "discovery" },
  itsm: { badge: "Runtime record", visual: "runtime" },
  msp: { badge: "Runtime record", visual: "runtime" },
};

export function PlatformTopic() {
  const { slug = "" } = useParams();
  const topic = getPlatformTopic(slug);
  if (!topic) return <NotFound />;
  const hero = HERO_VISUAL[topic.slug];

  return (
    <>
      <Seo title={`${topic.kicker} | Virima`} description={topic.description} />
      <PageHero
        kicker={topic.kicker}
        title={topic.title}
        lede={topic.lede}
        visual={hero ? <StudioFrame {...VISUALS[hero.visual]} priority badge={hero.badge} /> : undefined}
      >
        <div className="flex flex-col gap-2 sm:flex-row">
          <Link to="/free-trial" className="btn-primary">
            See your first map
          </Link>
          <Link to="/platform" className="btn-line">
            All platform areas
          </Link>
        </div>
      </PageHero>
      <TopicShowcase slug={topic.slug} />
      {topic.sections.map((section, index) => (
        <Section
          key={section.title}
          id={topic.slug === "vivid" && index === 2 ? "blast-radius" : undefined}
          className={index % 2 === 0 ? "bg-[#F6F8FB]" : "bg-white"}
        >
          <TopicBand section={section} />
        </Section>
      ))}
      <Section className="bg-white">
        <p className="text-sm font-semibold">Keep going</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {PLATFORM_TOPICS.filter((item) => item.slug !== topic.slug).map((item) => (
            <Link key={item.slug} to={`/platform/${item.slug}`} className="btn-line">
              {item.kicker}
            </Link>
          ))}
          <Link to="/trusted-runtime-truth" className="btn-line">
            Trusted Runtime Truth
          </Link>
        </div>
      </Section>
    </>
  );
}

function TopicShowcase({ slug }: { slug: string }) {
  if (slug === "discovery") {
    return (
      <Section className="bg-white">
        <div className="grid items-start gap-6 lg:grid-cols-2">
          <StudioFrame {...VISUALS.discovery} badge="3 sources" />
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
        <div className="grid items-start gap-6 lg:grid-cols-2">
          <StudioFrame {...VISUALS.vivid} badge="Blast radius" />
          <VividSixViewsVisual />
        </div>
      </Section>
    );
  }
  if (slug === "security") {
    return (
      <Section className="bg-white">
        <div className="grid items-center gap-6 lg:grid-cols-2">
          <StudioFrame {...VISUALS.security} badge="NIST NVD" />
          <div className="card p-5 sm:p-6">
            <p className="font-mono text-sm font-semibold uppercase tracking-[0.12em] text-[#116B34]">NIST NVD</p>
            <p className="mt-3 text-base leading-relaxed text-pretty text-ink-700">
              NIST NVD is the vulnerability source — not a scanner integration. The overlay puts a finding on the service it threatens and leaves the rest of the estate unmarked.
            </p>
          </div>
        </div>
      </Section>
    );
  }
  return null;
}
