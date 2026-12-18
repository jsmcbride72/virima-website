import { Link } from "react-router-dom";
import { EMA_QUOTE, STORIES } from "../content";
import { LOGO_WALL } from "../data/company";
import { ArrowIcon } from "../components/Icons";
import { PageHero, Section } from "../components/Section";
import { Seo } from "../components/Seo";
import { StudioFrame, VISUALS } from "../components/visuals";

const CASES = [
  {
    name: "Segra",
    role: "Robert Roberts, Director of IT Operations and Support",
    summary:
      "Fiber infrastructure: 10,000+ locations, 30,000 miles, 6 data centers, 9 states. The published results are operational, not a logo.",
    stats: [
      "Automated incident routing to 18 IT departments",
      "256 weekly discovery scans",
      "37% decrease in Tier 1 ticket volume",
      "423,000 IP addresses scanned",
    ],
  },
  {
    name: "Healthcare system, Upper Midwest",
    role: "Three organizations, one record",
    summary: "170+ health centers and hospitals, about 5,000 physicians, and 35,000 employees. Discovery and mapping were the consolidation.",
    stats: ["7,000+ server configurations discovered", "2,000 applications", "150+ enterprise services mapped"],
  },
];

export function Customers() {
  return (
    <>
      <Seo
        title="Customers and reviews | Virima"
        description="The Bancorp, Segra, and an Upper Midwest healthcare system. Capterra 4.6, Gartner Peer Insights 4.5, SourceForge 5, and the EMA product brief."
      />
      <PageHero
        kicker="Customers"
        title="Proof, with the names attached."
        lede="Hexagon is a logo. Segra and the healthcare system are published outcomes. The quotes below are the ones people signed."
        visual={<StudioFrame {...VISUALS.runtime} priority badge="Named outcomes" />}
      />
      <section className="border-b border-line bg-[#F6F8FB]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:py-12">
          <p className="kicker">Logo wall</p>
          <ul className="logo-wall" aria-label="Customer and partner logos">
            {LOGO_WALL.map((logo) => (
              <li key={logo.name} className="logo-tile">
                <img src={logo.src} alt={`${logo.name} logo`} style={{ maxHeight: logo.height }} />
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs text-ink-500">Hexagon is shown as a logo. Virima has not published a Hexagon case study.</p>
        </div>
      </section>
      <section className="border-b border-line bg-white">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-8 sm:grid-cols-2 lg:grid-cols-4">
          <article id="reviews" className="card scroll-mt-24 p-5">
            <p className="kicker">Capterra</p>
            <p className="mt-2 text-4xl font-semibold tracking-tight">
              4.6<span className="text-lg text-ink-500">/5</span>
            </p>
          </article>
          <article className="card p-5">
            <p className="kicker">Gartner Peer Insights</p>
            <p className="mt-2 text-4xl font-semibold tracking-tight">
              4.5<span className="text-lg text-ink-500">/5</span>
            </p>
          </article>
          <article className="card p-5">
            <p className="kicker">SourceForge</p>
            <p className="mt-2 text-4xl font-semibold tracking-tight">
              5<span className="text-lg text-ink-500">/5</span>
            </p>
          </article>
          <article className="card p-5">
            <p className="kicker">Security</p>
            <ul className="mt-2 space-y-1 text-sm font-semibold">
              <li>SOC 2 Type 2</li>
              <li>ISO/IEC 27001:2022</li>
              <li>ISO/IEC 27017:2015</li>
            </ul>
          </article>
        </div>
      </section>
      <section id="ema" className="scroll-mt-24 bg-[#F6F8FB]">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:py-16">
          <p className="kicker">EMA product brief</p>
          <blockquote className="mt-4 text-2xl font-semibold leading-snug tracking-tight text-balance sm:text-3xl">
            “{EMA_QUOTE}”
          </blockquote>
          <p className="mt-4 text-sm text-ink-500">Enterprise Management Associates. Virima also notes an EMA “Vendor to Watch” mention and a PinkVERIFY ITIL v4 certification for service asset and configuration management.</p>
        </div>
      </section>
      <Section className="bg-white">
        <h2 className="text-3xl font-semibold tracking-tight">Published outcomes</h2>
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {CASES.map((item) => (
            <article key={item.name} className="card p-5">
              <h3 className="text-2xl font-semibold tracking-tight">{item.name}</h3>
              <p className="mt-1 text-sm text-ink-500">{item.role}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink-700">{item.summary}</p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {item.stats.map((stat) => (
                  <li key={stat} className="rounded-xl border border-line bg-[#F6F8FB] px-3 py-2.5 text-base font-semibold leading-snug text-ink-950">
                    {stat}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>
      <section className="bg-[#F6F8FB]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:py-16">
          <h2 className="text-3xl font-semibold tracking-tight">What they were willing to sign.</h2>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {STORIES.map((story) => (
              <figure key={story.name} className="card flex h-full flex-col p-5">
                <blockquote className="text-sm leading-relaxed">“{story.quote}”</blockquote>
                <figcaption className="mt-4 border-t border-line pt-3">
                  <p className="text-sm font-semibold">{story.name}</p>
                  <p className="text-sm text-ink-500">{story.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-2 sm:flex-row">
            <Link to="/free-trial" className="btn-primary">
              See Your First Map in 60 Min
              <ArrowIcon />
            </Link>
            <Link to="/demo" className="btn-line">
              Schedule a demo
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
