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
    }, 5000);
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
      <div className="pointer-events-none absolute right-0 top-0 z-[2] w-[13.5rem] sm:w-[18rem] lg:w-[20.75rem]" aria-hidden="true">
        <div className="bow-frame relative">
          <GiftBow className="block h-auto w-full" />
          <span className="bow-sheen" />
        </div>
      </div>
      <div className="relative z-10 flex min-h-full flex-1 flex-col">
        <div>
          <div
            aria-hidden="true"
            className="float-right mb-2 ml-3 h-[8.4rem] w-[8.6rem] sm:mb-3 sm:ml-4 sm:h-[10.4rem] sm:w-[12rem] lg:h-[11.6rem] lg:w-[14rem]"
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
              className="group relative isolate mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-[linear-gradient(102deg,#064E3B_0%,#116B34_46%,#15803D_82%,#22C55E_100%)] px-5 py-3 text-base font-semibold text-white shadow-[0_14px_28px_rgba(21,128,61,0.32)] transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-[0_18px_34px_rgba(21,128,61,0.4)] active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100"
            >
              <span className="promo-sheen" aria-hidden="true" />
              <span className="relative z-[1]">Explore Business Pro</span>
              <span aria-hidden="true" className="nudge-x relative z-[1] inline-block">
                →
              </span>
            </SiteLink>
          </div>
        </div>
      </div>
    </article>
  );
}

const RIBBON_GLINTS = [
  { className: "left-[22%] top-0", delay: "0.15s" },
  { className: "left-[48%] top-0.5", delay: "1.05s" },
  { className: "right-0 top-[22%]", delay: "0.45s" },
  { className: "right-0 top-[46%]", delay: "1.55s" },
] as const;

function WrapRibbons() {
  const sideRibbon =
    "linear-gradient(90deg, #F7FEE7 0%, #86EFAC 9%, #4ADE80 24%, #22C55E 48%, #15803D 76%, #064E3B 100%)";
  const topRibbon =
    "linear-gradient(180deg, #15803D 0%, #4ADE80 16%, #F7FEE7 34%, #86EFAC 46%, #22C55E 64%, #15803D 84%, #064E3B 100%)";
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1]">
      <div
        className="absolute right-0 top-0 h-[22rem] w-[22px] max-h-[82%] sm:h-[26rem] sm:w-[26px] lg:h-[30rem] lg:w-[30px]"
        style={{
          background: sideRibbon,
          boxShadow:
            "-8px 2px 10px -4px rgba(6,78,59,0.38), inset 1.5px 0 0 rgba(255,255,255,0.72), inset -2px 0 0 rgba(2,44,34,0.35)",
          WebkitMaskImage: "linear-gradient(180deg, #000 0%, #000 78%, transparent 100%)",
          maskImage: "linear-gradient(180deg, #000 0%, #000 78%, transparent 100%)",
        }}
      />
      <div
        className="absolute inset-x-0 top-0 h-[22px] sm:h-[26px] lg:h-[30px]"
        style={{
          background: topRibbon,
          boxShadow:
            "0 8px 10px -4px rgba(6,78,59,0.4), inset 0 1px 0 rgba(255,255,255,0.78), inset 0 -2px 0 rgba(2,44,34,0.28)",
          WebkitMaskImage: "linear-gradient(90deg, transparent 0%, #000 8%, #000 100%)",
          maskImage: "linear-gradient(90deg, transparent 0%, #000 8%, #000 100%)",
        }}
      />
      {RIBBON_GLINTS.map((glint) => (
        <span key={glint.className} className={`bow-glint absolute h-3.5 w-3.5 ${glint.className}`} style={{ animationDelay: glint.delay }}>
          <svg viewBox="-12 -12 24 24" className="h-full w-full" aria-hidden="true">
            <path d="M0-11L1.8-1.8 11 0 1.8 1.8 0 11-1.8 1.8-11 0-1.8-1.8Z" fill="#F7FEE7" />
          </svg>
        </span>
      ))}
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

const LOOP_OUTER = "M12-16C-10-52-108-70-186-34C-236-10-230 40-176 52C-108 68-22 36 8 12C16 2 18-6 12-16Z";
const LOOP_FOLD = "M6 6C-24 32-124 46-184 18C-214 4-198-18-154-2C-96 16-24 10 6 6Z";
const LOOP_CREASE = "M4-2C-58-18-136-6-196 10";
const LOOP_SHEEN = "M2-12C-46-44-124-52-198-18";

function RibbonLoop({ face, fold }: { face: string; fold: string }) {
  return (
    <g>
      <path d={LOOP_OUTER} fill={face} stroke="#064E3B" strokeOpacity="0.4" strokeWidth="1.35" />
      <path d={LOOP_FOLD} fill={fold} />
      <path d={LOOP_CREASE} fill="none" stroke="#022C22" strokeWidth="1.6" strokeLinecap="round" opacity="0.55" />
      <path d={LOOP_SHEEN} fill="none" stroke="#F7FEE7" strokeWidth="2.8" strokeLinecap="round" opacity="0.9" />
    </g>
  );
}

const BOW_SPARKLES = [
  { x: 36, y: 86, delay: "0s", star: true, fill: "#FFFFFF" },
  { x: 96, y: 34, delay: "0.7s", star: false, fill: "#86EFAC" },
  { x: 168, y: 22, delay: "1.3s", star: true, fill: "#F7FEE7" },
  { x: 360, y: 26, delay: "0.4s", star: true, fill: "#FFFFFF" },
  { x: 470, y: 78, delay: "1.6s", star: false, fill: "#BBF7D0" },
  { x: 78, y: 250, delay: "1.05s", star: true, fill: "#F7FEE7" },
  { x: 448, y: 268, delay: "0.25s", star: true, fill: "#FFFFFF" },
  { x: 250, y: 18, delay: "1.9s", star: false, fill: "#86EFAC" },
] as const;

function BowSparkle({ x, y, delay, star, fill }: { x: number; y: number; delay: string; star: boolean; fill: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="bow-sparkle" style={{ animationDelay: delay }}>
        {star ? <path d="M0-10L1.6-1.6 10 0 1.6 1.6 0 10-1.6 1.6-10 0-1.6-1.6Z" fill={fill} /> : <circle r="3.2" fill={fill} />}
      </g>
    </g>
  );
}

function GiftBow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 390" className={className} aria-hidden="true">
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

      <g filter="url(#bp-tail-lift)">
        <path
          d="M248 128C196 162 132 198 72 268L108 286L62 338C138 262 204 206 276 146Z"
          fill="url(#bp-tail-left)"
          stroke="#064E3B"
          strokeOpacity="0.4"
          strokeWidth="1.2"
          strokeLinejoin="miter"
        />
        <path d="M232 148C176 184 118 224 82 276" fill="none" stroke="#F7FEE7" strokeWidth="2.8" strokeLinecap="round" opacity="0.82" />
        <path
          d="M292 128C348 164 412 204 470 274L432 292L478 344C402 266 336 208 264 148Z"
          fill="url(#bp-tail-right)"
          stroke="#064E3B"
          strokeOpacity="0.4"
          strokeWidth="1.2"
          strokeLinejoin="miter"
        />
        <path d="M308 150C368 186 420 226 462 278" fill="none" stroke="#F7FEE7" strokeWidth="2.8" strokeLinecap="round" opacity="0.78" />
      </g>

      <g filter="url(#bp-lift)">
        <g transform="translate(268 96) rotate(20) scale(0.74)">
          <RibbonLoop face="url(#bp-loop-back)" fold="url(#bp-fold-back)" />
        </g>
        <g transform="translate(268 96) rotate(-20) scale(-0.74 0.74)">
          <RibbonLoop face="url(#bp-loop-back)" fold="url(#bp-fold-back)" />
        </g>
        <g transform="translate(268 104) rotate(6) scale(1.08)">
          <RibbonLoop face="url(#bp-loop-face)" fold="url(#bp-fold)" />
        </g>
        <g transform="translate(268 104) rotate(-6) scale(-1.08 1.08)">
          <RibbonLoop face="url(#bp-loop-face)" fold="url(#bp-fold)" />
        </g>
      </g>

      <g transform="translate(268 108)" filter="url(#bp-lift)">
        <path
          d="M-30-24H30V-8C16-2 16 2 30 8V24H-30V8C-16 2-16-2-30-8Z"
          fill="url(#bp-knot)"
          stroke="#064E3B"
          strokeLinejoin="miter"
          strokeOpacity="0.55"
          strokeWidth="1.4"
        />
        <path d="M-14-16H-7V16H-14Z" fill="#F7FEE7" opacity="0.7" />
        <path d="M-22 0H22" stroke="#022C22" strokeWidth="2.6" opacity="0.38" />
      </g>

      {BOW_SPARKLES.map((sparkle) => (
        <BowSparkle key={`${sparkle.x}-${sparkle.y}`} {...sparkle} />
      ))}
    </svg>
  );
}

