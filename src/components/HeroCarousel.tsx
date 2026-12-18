import { useEffect, useRef, useState, type TouchEvent } from "react";
import { BUSINESS_PRO_URL } from "../data/live";
import { cx } from "../lib/cx";
import { SiteLink } from "./SiteLink";
import { VividMap } from "./VividMap";

const SLIDES = [
  { id: "hero-slide-map", label: "Show the ViVID service map" },
  { id: "hero-slide-promo", label: "Show the Business Pro edition" },
] as const;

const SWIPE_DISTANCE = 48;

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const regionRef = useRef<HTMLDivElement>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);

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

  function step(direction: -1 | 1) {
    setIndex((current) => (current + direction + SLIDES.length) % SLIDES.length);
  }

  function onTouchStart(event: TouchEvent<HTMLDivElement>) {
    const touch = event.changedTouches[0];
    if (!touch) return;
    swipe.current = { x: touch.clientX, y: touch.clientY };
    setPaused(true);
  }

  function onTouchEnd(event: TouchEvent<HTMLDivElement>) {
    const origin = swipe.current;
    swipe.current = null;
    const touch = event.changedTouches[0];
    if (origin && touch) {
      const dx = touch.clientX - origin.x;
      const dy = touch.clientY - origin.y;
      if (Math.abs(dx) >= SWIPE_DISTANCE && Math.abs(dx) > Math.abs(dy) * 1.15) {
        step(dx < 0 ? 1 : -1);
      }
    }
    const root = regionRef.current;
    const active = document.activeElement;
    if (!root || !active || !root.contains(active)) setPaused(false);
  }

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
      <div
        className="overflow-hidden rounded-2xl shadow-[0_18px_44px_rgba(7,17,31,0.1)]"
        role="region"
        aria-roledescription="carousel"
        aria-label="Virima highlights"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onTouchCancel={() => {
          swipe.current = null;
          const root = regionRef.current;
          const active = document.activeElement;
          if (!root || !active || !root.contains(active)) setPaused(false);
        }}
      >
        <div className="hero-track" style={{ transform: `translate3d(-${index * 100}%, 0, 0)` }}>
          <div
            id={SLIDES[0].id}
            className="flex min-w-0 flex-[0_0_100%] flex-col"
            aria-hidden={index === 0 ? undefined : true}
            {...(index === 0 ? {} : { inert: "" })}
          >
            <VividMap className="h-full min-h-full flex-1" />
          </div>
          <div
            id={SLIDES[1].id}
            className="flex min-w-0 flex-[0_0_100%] flex-col"
            aria-hidden={index === 1 ? undefined : true}
            {...(index === 1 ? {} : { inert: "" })}
          >
            <HolidayCard />
          </div>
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
              aria-controls={slide.id}
              aria-label={slide.label}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full"
              onClick={() => setIndex(slideIndex)}
            >
              <span
                aria-hidden="true"
                className={cx(
                  "h-2.5 rounded-full transition-[width,background-color] duration-300 motion-reduce:transition-none",
                  selected ? "w-6 bg-pine" : "w-2.5 border border-ink-500/30 bg-white",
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
    <article className="relative flex h-full min-h-full flex-1 flex-col overflow-hidden rounded-2xl border border-[#A7F3D0] bg-[radial-gradient(88%_62%_at_100%_0%,rgba(134,239,172,0.55)_0%,rgba(34,197,94,0.16)_34%,transparent_64%),linear-gradient(168deg,#fbfffc_0%,#e6f8ee_40%,#f7fdf9_72%,#eef8f2_100%)] pb-5 pl-5 pr-10 pt-9 shadow-[0_22px_48px_rgba(6,78,59,0.12),0_2px_8px_rgba(7,17,31,0.05)] sm:pb-7 sm:pl-7 sm:pr-11 sm:pt-11">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_1px_0_rgba(255,255,255,0.96),inset_0_0_0_1px_rgba(255,255,255,0.72)]"
      />
      <WrapRibbons />
      <GiftBow className="pointer-events-none absolute right-0 top-0 z-[2] block h-auto w-[12.25rem] sm:w-[16.5rem] lg:w-[19rem]" />
      <div className="relative z-10 flex min-h-full flex-1 flex-col">
        <div>
          <div
            aria-hidden="true"
            className="float-right mb-2 ml-3 h-[6.75rem] w-[7.5rem] sm:mb-3 sm:ml-4 sm:h-[8.25rem] sm:w-[10.5rem] lg:h-[9.25rem] lg:w-[12.25rem]"
          />
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex h-7 items-center rounded-full bg-[linear-gradient(180deg,#22C55E_0%,#15803D_100%)] px-2.5 text-xs font-bold tracking-[0.14em] text-white shadow-[0_6px_14px_rgba(21,128,61,0.28)]">
              NEW
            </span>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#116B34]">Business Pro Edition</p>
          </div>
          <h2 className="mt-4 text-[1.7rem] font-semibold leading-[1.12] tracking-tight text-ink-950 text-balance sm:mt-5 sm:text-4xl lg:text-[2.55rem]">
            Virima, now priced for SMB IT teams
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-700 sm:text-lg">
            Explore Business Pro, our new edition for teams managing up to 10,000 IT assets.
          </p>
          <div className="clear-both" />
        </div>
        <div className="mt-6 flex flex-1 flex-col sm:mt-7">
          <div className="mt-auto flex flex-col">
            <p className="flex flex-wrap items-end gap-x-2.5 gap-y-2">
              <span className="text-[3.15rem] font-bold leading-none tracking-tight text-[#15803D] drop-shadow-[0_10px_18px_rgba(21,128,61,0.16)] sm:text-7xl">
                $395
              </span>
              <s className="mb-1 text-xl font-semibold text-ink-500 decoration-ink-500/80">
                <span className="sr-only">Previous price </span>$458
              </s>
              <span className="mb-1 text-base font-medium text-ink-700">/mo, billed annually</span>
              <span className="mb-1 inline-flex items-center rounded-full bg-[linear-gradient(180deg,#22C55E_0%,#15803D_100%)] px-2.5 py-1 text-sm font-bold tracking-wide text-white shadow-[0_8px_16px_rgba(21,128,61,0.28)]">
                Save $63
              </span>
            </p>
            <p className="mt-3.5 inline-flex w-fit max-w-full items-center gap-2 rounded-full border border-[#86EFAC] bg-white/90 px-3 py-1.5 text-sm font-semibold text-ink-950 shadow-[0_6px_16px_rgba(6,78,59,0.08)]">
              <CalendarIcon />
              Intro price ends 31 December
            </p>
            <SiteLink
              href={BUSINESS_PRO_URL}
              className="group mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[linear-gradient(102deg,#064E3B_0%,#116B34_46%,#15803D_82%,#22C55E_100%)] px-5 py-3 text-base font-semibold text-white shadow-[0_14px_28px_rgba(21,128,61,0.32)] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_18px_34px_rgba(21,128,61,0.4)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              Explore Business Pro
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
              >
                →
              </span>
            </SiteLink>
          </div>
        </div>
      </div>
    </article>
  );
}

function WrapRibbons() {
  const sideRibbon =
    "linear-gradient(90deg, #F7FEE7 0%, #86EFAC 9%, #4ADE80 24%, #22C55E 48%, #15803D 76%, #064E3B 100%)";
  const topRibbon =
    "linear-gradient(180deg, #15803D 0%, #4ADE80 16%, #F7FEE7 34%, #86EFAC 46%, #22C55E 64%, #15803D 84%, #064E3B 100%)";
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1]">
      <div
        className="absolute right-0 top-0 h-[17.5rem] w-[18px] max-h-[70%] sm:h-[20rem] sm:w-[22px] lg:h-[23rem] lg:w-[26px]"
        style={{
          background: sideRibbon,
          boxShadow:
            "-8px 2px 10px -4px rgba(6,78,59,0.38), inset 1.5px 0 0 rgba(255,255,255,0.72), inset -2px 0 0 rgba(2,44,34,0.35)",
          WebkitMaskImage: "linear-gradient(180deg, #000 0%, #000 62%, transparent 100%)",
          maskImage: "linear-gradient(180deg, #000 0%, #000 62%, transparent 100%)",
        }}
      />
      <div
        className="absolute inset-x-0 top-0 h-[18px] sm:h-[22px] lg:h-[26px]"
        style={{
          background: topRibbon,
          boxShadow:
            "0 8px 10px -4px rgba(6,78,59,0.4), inset 0 1px 0 rgba(255,255,255,0.78), inset 0 -2px 0 rgba(2,44,34,0.28)",
          WebkitMaskImage: "linear-gradient(90deg, transparent 0%, #000 18%, #000 100%)",
          maskImage: "linear-gradient(90deg, transparent 0%, #000 18%, #000 100%)",
        }}
      />
    </div>
  );
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true">
      <rect x="3" y="4.5" width="14" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3 8.5h14M7 3.2v2.6M13 3.2v2.6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

const LOOP_OUTER = "M7-9C-6-24-62-32-108-16C-136-6-134 16-106 20C-68 26-16 16 5 6C9 2 10-4 7-9Z";
const LOOP_FOLD = "M3 2C-14 14-72 20-108 8C-124 2-116-8-92-2C-58 6-18 4 3 2Z";
const LOOP_CREASE = "M2-1C-34-10-78-6-112 2";
const LOOP_SHEEN = "M1-7C-26-22-70-24-112-10";

function RibbonLoop({ face, fold }: { face: string; fold: string }) {
  return (
    <g>
      <path d={LOOP_OUTER} fill={face} stroke="#064E3B" strokeOpacity="0.4" strokeWidth="1.35" />
      <path d={LOOP_FOLD} fill={fold} />
      <path d={LOOP_CREASE} fill="none" stroke="#022C22" strokeWidth="1.6" strokeLinecap="round" opacity="0.55" />
      <path d={LOOP_SHEEN} fill="none" stroke="#F7FEE7" strokeWidth="2.6" strokeLinecap="round" opacity="0.9" />
    </g>
  );
}

function GiftBow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 250" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="bp-loop-face" x1="100%" y1="70%" x2="0%" y2="10%">
          <stop offset="0%" stopColor="#064E3B" />
          <stop offset="28%" stopColor="#15803D" />
          <stop offset="58%" stopColor="#22C55E" />
          <stop offset="82%" stopColor="#4ADE80" />
          <stop offset="100%" stopColor="#86EFAC" />
        </linearGradient>
        <linearGradient id="bp-loop-back" x1="100%" y1="80%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#022C22" />
          <stop offset="42%" stopColor="#064E3B" />
          <stop offset="78%" stopColor="#15803D" />
          <stop offset="100%" stopColor="#22C55E" />
        </linearGradient>
        <linearGradient id="bp-fold" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#022C22" />
          <stop offset="70%" stopColor="#064E3B" />
          <stop offset="100%" stopColor="#15803D" />
        </linearGradient>
        <linearGradient id="bp-fold-back" x1="0%" y1="0%" x2="40%" y2="100%">
          <stop offset="0%" stopColor="#022C22" />
          <stop offset="100%" stopColor="#064E3B" />
        </linearGradient>
        <linearGradient id="bp-tail-left" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#064E3B" />
          <stop offset="30%" stopColor="#15803D" />
          <stop offset="62%" stopColor="#22C55E" />
          <stop offset="100%" stopColor="#4ADE80" />
        </linearGradient>
        <linearGradient id="bp-tail-right" x1="0%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#86EFAC" />
          <stop offset="24%" stopColor="#4ADE80" />
          <stop offset="55%" stopColor="#22C55E" />
          <stop offset="82%" stopColor="#15803D" />
          <stop offset="100%" stopColor="#064E3B" />
        </linearGradient>
        <linearGradient id="bp-knot" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F7FEE7" />
          <stop offset="16%" stopColor="#86EFAC" />
          <stop offset="42%" stopColor="#22C55E" />
          <stop offset="74%" stopColor="#15803D" />
          <stop offset="100%" stopColor="#064E3B" />
        </linearGradient>
        <filter id="bp-lift" x="-30%" y="-30%" width="170%" height="180%" colorInterpolationFilters="sRGB">
          <feDropShadow dx="-1" dy="5" stdDeviation="3.2" floodColor="#022C22" floodOpacity="0.3" />
        </filter>
        <filter id="bp-tail-lift" x="-25%" y="-20%" width="160%" height="160%" colorInterpolationFilters="sRGB">
          <feDropShadow dx="0" dy="4" stdDeviation="2.4" floodColor="#022C22" floodOpacity="0.26" />
        </filter>
      </defs>

      <g filter="url(#bp-lift)">
        <g transform="translate(198 40) rotate(16) scale(0.64)">
          <RibbonLoop face="url(#bp-loop-back)" fold="url(#bp-fold-back)" />
        </g>
        <g transform="translate(198 40) rotate(-16) scale(-0.64 0.64)">
          <RibbonLoop face="url(#bp-loop-back)" fold="url(#bp-fold-back)" />
        </g>
        <g transform="translate(198 46) rotate(3)">
          <RibbonLoop face="url(#bp-loop-face)" fold="url(#bp-fold)" />
        </g>
        <g transform="translate(198 46) rotate(-3) scale(-1 1)">
          <RibbonLoop face="url(#bp-loop-face)" fold="url(#bp-fold)" />
        </g>
      </g>

      <g filter="url(#bp-tail-lift)">
        <path
          d="M190 58C156 78 114 96 68 140L94 158L72 184C120 146 164 110 214 72Z"
          fill="url(#bp-tail-left)"
          stroke="#064E3B"
          strokeOpacity="0.4"
          strokeWidth="1.2"
          strokeLinejoin="miter"
        />
        <path d="M182 72C146 92 108 112 80 146" fill="none" stroke="#F7FEE7" strokeWidth="2.5" strokeLinecap="round" opacity="0.82" />
        <path
          d="M206 58C234 78 268 96 306 140L282 158L300 184C262 146 226 110 186 72Z"
          fill="url(#bp-tail-right)"
          stroke="#064E3B"
          strokeOpacity="0.4"
          strokeWidth="1.2"
          strokeLinejoin="miter"
        />
        <path d="M214 72C246 90 274 110 296 138" fill="none" stroke="#F7FEE7" strokeWidth="2.5" strokeLinecap="round" opacity="0.78" />
      </g>

      <g transform="translate(198 48)" filter="url(#bp-lift)">
        <path
          d="M-26-22H26V-7C14-2 14 2 26 7V22H-26V7C-14 2-14-2-26-7Z"
          fill="url(#bp-knot)"
          stroke="#064E3B"
          strokeLinejoin="miter"
          strokeOpacity="0.55"
          strokeWidth="1.4"
        />
        <path d="M-12-15H-6V15H-12Z" fill="#F7FEE7" opacity="0.7" />
        <path d="M-20 0H20" stroke="#022C22" strokeWidth="2.4" opacity="0.38" />
      </g>
    </svg>
  );
}
