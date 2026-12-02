import { Link } from "react-router-dom";
import { EMA_QUOTE, STORIES } from "../content";
import { ArrowIcon } from "../components/Icons";
import { PageHero } from "../components/Section";
import { Seo } from "../components/Seo";

export function Customers() {
  return (
    <>
      <Seo
        title="Customers and reviews | Virima"
        description="Customer proof for Virima: The Bancorp, Hexagon, published reviews, a 4.6 on Capterra, a 4.5 on Gartner Peer Insights, and the EMA product brief."
      />
      <PageHero
        kicker="Customers"
        title="Proof, with the names attached."
        lede="Customer proof and integration logos are different lists. This page is the first one: teams and analysts who have said, in public, what Virima changed for them."
      />
      <section className="border-b border-line bg-paper">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 py-8 sm:grid-cols-3">
          <article className="card p-5">
            <p className="kicker">Customers</p>
            <p className="mt-3 text-2xl font-semibold tracking-tight">The Bancorp</p>
            <p className="mt-1 text-lg font-semibold tracking-wide">HEXAGON</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-500">
              Named alongside other teams in banking, healthcare, and industry. Logos here are customers, not tools Virima connects to.
            </p>
          </article>
          <article id="reviews" className="card scroll-mt-24 p-5">
            <p className="kicker">Reviews</p>
            <p className="mt-3 text-4xl font-semibold tracking-tight">
              4.6<span className="text-lg font-medium text-ink-500">/5</span>
            </p>
            <p className="text-sm font-medium">Capterra</p>
            <p className="mt-3 text-4xl font-semibold tracking-tight">
              4.5<span className="text-lg font-medium text-ink-500">/5</span>
            </p>
            <p className="text-sm font-medium">Gartner Peer Insights</p>
            <p className="mt-3 text-xs leading-relaxed text-ink-500">Scores as published by Virima from those review sites.</p>
          </article>
          <article className="card p-5">
            <p className="kicker">Security</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <span className="font-semibold">SOC 2 Type 2</span>
                <span className="mt-0.5 block text-ink-500">Independently audited controls</span>
              </li>
              <li>
                <span className="font-semibold">ISO/IEC 27001:2022</span>
                <span className="mt-0.5 block text-ink-500">Information security management</span>
              </li>
              <li>
                <span className="font-semibold">ISO/IEC 27017:2015</span>
                <span className="mt-0.5 block text-ink-500">Cloud security controls</span>
              </li>
            </ul>
          </article>
        </div>
      </section>
      <section id="ema" className="scroll-mt-24 bg-white">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:py-16">
          <p className="kicker">EMA Product Brief</p>
          <blockquote className="mt-4 text-2xl font-semibold leading-snug tracking-tight text-balance sm:text-3xl">
            “{EMA_QUOTE}”
          </blockquote>
          <p className="mt-4 text-sm text-ink-500">Enterprise Management Associates, on ViVID and the gap an ITSM tool does not close by itself.</p>
        </div>
      </section>
      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:py-16">
          <h2 className="text-3xl font-semibold tracking-tight">What they were willing to sign.</h2>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {STORIES.map((story) => (
              <figure key={story.name} className="card flex h-full flex-col p-5">
                <blockquote className="text-sm leading-relaxed">“{story.quote}”</blockquote>
                <figcaption className="mt-4 border-t border-line pt-3">
                  <p className="text-sm font-semibold">{story.name}</p>
                  <p className="text-sm text-ink-500">{story.role}</p>
                </figcaption>
                <p className="mt-3 text-sm leading-relaxed text-ink-500">
                  <span className="font-semibold text-ink-950">What it shows. </span>
                  {story.outcome}
                </p>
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
