import { useEffect, useRef, useState } from "react";
import { BUSINESS_PRO_URL } from "../data/live";
import { cx } from "../lib/cx";
import { SiteLink } from "./SiteLink";
import { VividMap } from "./VividMap";

const SLIDES = [
  { id: "map", label: "Show the ViVID service map" },
  { id: "promo", label: "Show the Business Pro edition" },
] as const;

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const regionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduceMotion(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (paused || reduceMotion) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % SLIDES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused, reduceMotion]);

  return (
    <div
      ref={regionRef}
      className="min-w-0"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!regionRef.current?.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      <div className="grid" role="region" aria-roledescription="carousel" aria-label="Virima highlights">
        <div
          className={cx(
            "col-start-1 row-start-1 min-w-0 transition-opacity duration-500 motion-reduce:transition-none",
            index === 0 ? "z-10 opacity-100" : "pointer-events-none z-0 opacity-0",
          )}
          aria-hidden={index !== 0}
          {...(index !== 0 ? { inert: "" } : {})}
        >
          <VividMap />
        </div>
        <div
          className={cx(
            "col-start-1 row-start-1 min-w-0 transition-opacity duration-500 motion-reduce:transition-none",
            index === 1 ? "z-10 opacity-100" : "pointer-events-none z-0 opacity-0",
          )}
          aria-hidden={index !== 1}
          {...(index !== 1 ? { inert: "" } : {})}
        >
          <HolidayCard />
        </div>
      </div>
      <div className="mt-3 flex items-center justify-center gap-1" role="tablist" aria-label="Hero slides">
        {SLIDES.map((slide, slideIndex) => {
          const selected = index === slideIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-label={slide.label}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full"
              onClick={() => setIndex(slideIndex)}
            >
              <span
                aria-hidden="true"
                className={cx(
                  "h-2.5 w-2.5 rounded-full transition-colors",
                  selected ? "bg-pine" : "border border-ink-500/30 bg-white",
                )}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

function HolidayCard() {
  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#b7e4c8] bg-[linear-gradient(160deg,#f7fbf8_0%,#e7f6ee_42%,#f8f4ea_100%)] p-5 shadow-[0_16px_40px_rgba(7,17,31,0.08)] sm:p-7">
      <PineLights className="pointer-events-none absolute -right-6 -top-4 h-44 w-56 sm:h-52 sm:w-64" />
      <PineSprig className="pointer-events-none absolute -bottom-2 -left-2 h-24 w-28 opacity-90" />
      <div className="relative z-10 flex flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex h-7 items-center rounded-full bg-pine px-2.5 text-xs font-bold tracking-wide text-white">NEW</span>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-700">Business Pro Edition</p>
        </div>
        <h2 className="mt-5 max-w-md text-3xl font-semibold leading-tight tracking-tight text-ink-950 text-balance sm:text-4xl">
          Virima, now priced for SMB IT teams
        </h2>
        <p className="mt-3 max-w-md text-base leading-relaxed text-ink-700 sm:text-lg">
          Explore Business Pro, our new edition for teams managing up to 10,000 IT assets.
        </p>
        <p className="mt-6 flex flex-wrap items-end gap-x-2 gap-y-1">
          <span className="text-5xl font-semibold tracking-tight text-pine">$395</span>
          <s className="mb-1 text-xl text-ink-500">
            <span className="sr-only">Previous price </span>$458
          </s>
          <span className="mb-1 text-base font-medium text-ink-700">/mo, billed annually</span>
        </p>
        <p className="mt-4 inline-flex w-fit max-w-full items-center gap-2 rounded-full border border-pine/30 bg-white/80 px-3 py-1.5 text-sm font-semibold text-ink-950 shadow-sm backdrop-blur">
          <CalendarIcon />
          Intro price ends 31 December
        </p>
        <SiteLink href={BUSINESS_PRO_URL} className="btn-primary mt-8 w-full sm:mt-auto">
          Explore Business Pro →
        </SiteLink>
      </div>
    </article>
  );
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0 text-pine" aria-hidden="true">
      <rect x="3" y="4.5" width="14" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3 8.5h14M7 3.2v2.6M13 3.2v2.6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function PineLights({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 280 220" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="pine-needle" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e7f8ee" />
          <stop offset="38%" stopColor="#3c9a5d" />
          <stop offset="100%" stopColor="#145c32" />
        </linearGradient>
        <filter id="pine-glow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="2.4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g fill="none" stroke="url(#pine-needle)" strokeLinecap="round">
        <path d="M262 18c-38 16-78 28-128 62" strokeWidth="3.4" />
        <path d="M248 36c-46 8-86 28-124 58" strokeWidth="2.4" />
        <path d="M236 8c-18 34-28 62-24 98" strokeWidth="2.2" />
        <path d="M168 58c-10 8-22 10-34 8M154 72c-12 6-22 6-34 2M188 78c-8 10-20 14-34 12M206 96c-14 6-28 6-40 0" strokeWidth="1.4" />
        <path d="M210 42c8 10 8 20 2 30M196 28c6 12 4 22-4 30M224 64c10 8 10 18 2 28M178 48c-8 10-8 20-2 28" strokeWidth="1.2" />
      </g>
      <g fill="#f4fff8" opacity="0.85">
        <ellipse cx="150" cy="64" rx="16" ry="5" transform="rotate(-18 150 64)" />
        <ellipse cx="188" cy="86" rx="14" ry="4" transform="rotate(12 188 86)" />
        <ellipse cx="214" cy="48" rx="12" ry="4" transform="rotate(-24 214 48)" />
      </g>
      {[
        [246, 28],
        [214, 46],
        [188, 34],
        [170, 62],
        [198, 78],
        [228, 88],
        [154, 84],
        [176, 98],
      ].map(([cx, cy]) => (
        <g key={`${cx}-${cy}`} filter="url(#pine-glow)">
          <circle cx={cx} cy={cy} r="7" fill="#ffe7a8" opacity="0.45" />
          <circle cx={cx} cy={cy} r="3.1" fill="#f6c453" />
          <circle cx={cx} cy={cy} r="1.3" fill="#fff6d8" />
        </g>
      ))}
    </svg>
  );
}

function PineSprig({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 120" className={className} aria-hidden="true">
      <g fill="none" stroke="#1f7a45" strokeLinecap="round">
        <path d="M18 102c28-18 48-36 78-58" strokeWidth="2.4" />
        <path d="M36 92c8-10 10-18 6-28M52 80c10-8 16-8 26-4M48 86c-6-10-6-18 2-26M70 68c8-8 8-16 2-24" strokeWidth="1.3" />
      </g>
      <ellipse cx="46" cy="78" rx="10" ry="3.5" fill="#f4fff8" opacity="0.8" transform="rotate(-20 46 78)" />
      <g>
        <circle cx="62" cy="70" r="5" fill="#ffe7a8" opacity="0.45" />
        <circle cx="62" cy="70" r="2.4" fill="#f6c453" />
        <circle cx="88" cy="52" r="4.5" fill="#ffe7a8" opacity="0.4" />
        <circle cx="88" cy="52" r="2" fill="#f6c453" />
      </g>
    </svg>
  );
}
