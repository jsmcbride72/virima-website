import { Link, useParams } from "react-router-dom";
import { getPlatformTopic, PLATFORM_TOPICS } from "../data/platform";
import { CheckIcon } from "../components/Icons";
import { PageHero, Section } from "../components/Section";
import { Seo } from "../components/Seo";
import { VividMap } from "../components/VividMap";
import { NotFound } from "./NotFound";

export function PlatformTopic() {
  const { slug = "" } = useParams();
  const topic = getPlatformTopic(slug);
  if (!topic) return <NotFound />;

  return (
    <>
      <Seo title={`${topic.kicker} | Virima`} description={topic.description} />
      <PageHero kicker={topic.kicker} title={topic.title} lede={topic.lede}>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Link to="/free-trial" className="btn-primary">
            See your first map
          </Link>
          <Link to="/platform" className="btn-line">
            All platform areas
          </Link>
        </div>
      </PageHero>
      {topic.sections.map((section, index) => (
        <Section key={section.title} id={topic.slug === "vivid" && index === 2 ? "blast-radius" : undefined} className={index % 2 === 0 ? "bg-[#F6F8FB]" : "bg-white"}>
          <div className={topic.slug === "vivid" && index === 0 ? "grid items-start gap-8 lg:grid-cols-2" : ""}>
            <div>
              <h2 className="text-3xl font-semibold tracking-tight text-ink-950">{section.title}</h2>
              {section.body ? <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink-500">{section.body}</p> : null}
              <ul className="mt-5 space-y-3">
                {section.points.map((point) => (
                  <li key={point} className="flex gap-2 text-sm leading-relaxed">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-pine" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            {topic.slug === "vivid" && index === 0 ? <VividMap density="compact" /> : null}
          </div>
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
