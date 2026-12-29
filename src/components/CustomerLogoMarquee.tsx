import { useMemo, useState } from "react";
import { CUSTOMER_LOGOS, type CustomerLogo } from "../data/customerLogos";
import { SUCCESS_STORIES_URL } from "../data/live";
import { useMedia } from "../lib/useMedia";
import { cx } from "../lib/cx";
import { ArrowUpRight } from "./affordance";
import { VirimaIcon } from "./icons";
import { SiteLink } from "./SiteLink";

const COLUMN_MOTION = [
  { direction: "up" as const, duration: "32s" },
  { direction: "down" as const, duration: "38s" },
  { direction: "up" as const, duration: "35s" },
  { direction: "down" as const, duration: "41s" },
];

function splitColumns(logos: CustomerLogo[], count: number): CustomerLogo[][] {
  const columns: CustomerLogo[][] = Array.from({ length: count }, () => []);
  logos.forEach((logo, index) => {
    columns[index % count].push(logo);
  });
  return columns;
}

function LogoMark({
  logo,
  decorative = false,
}: {
  logo: CustomerLogo;
  decorative?: boolean;
}) {
  return (
    <li className="customer-marquee-item">
      <img
        src={logo.src}
        alt={decorative ? "" : `${logo.name} logo`}
        width={160}
        height={logo.height}
        loading="lazy"
        decoding="async"
        className="customer-marquee-logo"
        style={{ maxHeight: logo.height }}
      />
    </li>
  );
}

export function CustomerLogoMarquee() {
  const reduceMotion = useMedia("(prefers-reduced-motion: reduce)");
  const isDesktop = useMedia("(min-width: 1024px)");
  const isTablet = useMedia("(min-width: 640px)");
  const [paused, setPaused] = useState(false);

  const columnCount = isDesktop ? 4 : isTablet ? 3 : 2;
  const columns = useMemo(() => splitColumns(CUSTOMER_LOGOS, columnCount), [columnCount]);

  return (
    <section
      id="trusted-by"
      aria-labelledby="trusted-by-heading"
      className="customer-marquee border-y border-line bg-white"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 py-8 sm:py-10 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-10">
        <div className="min-w-0">
          <p className="kicker">Trusted by IT teams at</p>
          <h2
            id="trusted-by-heading"
            className="mt-2 max-w-md text-2xl font-semibold leading-tight tracking-tight text-ink-950 sm:text-3xl"
          >
            Banks, health systems, universities, and public agencies run Virima for discovery and service maps.
          </h2>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <SiteLink
              href={SUCCESS_STORIES_URL}
              className="inline-flex min-h-11 items-center gap-1 text-base font-semibold text-pine"
            >
              See customer stories
              <ArrowUpRight className="h-3.5 w-3.5" />
            </SiteLink>
            {reduceMotion ? null : (
              <button
                type="button"
                className="customer-marquee-toggle inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-white px-3 text-sm font-semibold text-ink-700 shadow-sm hover:border-ink-900/30 hover:bg-paper"
                aria-pressed={paused}
                aria-label={paused ? "Play logos" : "Pause logos"}
                onClick={() => setPaused((value) => !value)}
              >
                <VirimaIcon name={paused ? "play" : "pause"} size="sm" />
                {paused ? "Play logos" : "Pause logos"}
              </button>
            )}
          </div>
        </div>

        {reduceMotion ? (
          <ul className="customer-marquee-static" aria-label="Customer logos">
            {CUSTOMER_LOGOS.map((logo) => (
              <LogoMark key={logo.name} logo={logo} />
            ))}
          </ul>
        ) : (
          <div
            className={cx("customer-marquee-window", paused && "is-paused")}
            aria-label="Customer logos"
            tabIndex={0}
          >
            {columns.map((column, columnIndex) => {
              const motion = COLUMN_MOTION[columnIndex] ?? COLUMN_MOTION[0];
              return (
                <div key={`col-${columnCount}-${columnIndex}`} className="customer-marquee-col">
                  <div
                    className={cx(
                      "customer-marquee-track",
                      motion.direction === "down" && "is-reverse",
                    )}
                    style={{ animationDuration: motion.duration }}
                  >
                    <ul className="customer-marquee-list">
                      {column.map((logo) => (
                        <LogoMark key={logo.name} logo={logo} />
                      ))}
                    </ul>
                    <ul className="customer-marquee-list" aria-hidden="true">
                      {column.map((logo) => (
                        <LogoMark key={`${logo.name}-loop`} logo={logo} decorative />
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
