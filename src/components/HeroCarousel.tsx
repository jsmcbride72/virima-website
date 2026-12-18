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
    <article className="relative flex h-full min-h-full flex-1 flex-col overflow-hidden rounded-2xl border border-[#A7F3D0] bg-[radial-gradient(88%_62%_at_100%_0%,rgba(134,239,172,0.55)_0%,rgba(34,197,94,0.16)_34%,transparent_64%),linear-gradient(168deg,#fbfffc_0%,#e6f8ee_40%,#f7fdf9_72%,#eef8f2_100%)] p-5 shadow-[0_22px_48px_rgba(6,78,59,0.12),0_2px_8px_rgba(7,17,31,0.05)] sm:p-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_1px_0_rgba(255,255,255,0.96),inset_0_0_0_1px_rgba(255,255,255,0.72)]"
      />
      <div className="pointer-events-none absolute right-0 top-0 w-[10.35rem] sm:w-[18.25rem] lg:w-[22.25rem]" aria-hidden="true">
        <div className="bow-frame relative">
          <GiftBow className="block aspect-[900/1060] h-auto w-full" />
          <span className="bow-sheen" />
        </div>
      </div>
      <div className="relative z-10 flex min-h-full flex-1 flex-col">
        <div>
          <div
            aria-hidden="true"
            className="float-right mb-2 ml-3 h-[13.4rem] w-[8.85rem] sm:mb-3 sm:ml-4 sm:h-[15.25rem] sm:w-[13.15rem] lg:h-[17.4rem] lg:w-[16.15rem]"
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
          <p className="mt-4 inline-flex w-fit max-w-full items-center gap-2 rounded-full border border-[#86EFAC] bg-white/90 px-3 py-1.5 text-sm font-semibold text-ink-950 shadow-[0_6px_16px_rgba(6,78,59,0.08)]">
            <CalendarIcon />
            Intro price ends 31 December
          </p>
          <SiteLink
            href={BUSINESS_PRO_URL}
            className="group relative isolate mt-8 inline-flex min-h-11 w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-[linear-gradient(102deg,#064E3B_0%,#116B34_46%,#15803D_82%,#22C55E_100%)] px-5 py-3 text-base font-semibold text-white shadow-[0_14px_28px_rgba(21,128,61,0.32)] transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-[0_18px_34px_rgba(21,128,61,0.4)] active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 lg:mt-auto"
          >
            <span className="promo-sheen" aria-hidden="true" />
            <span className="relative z-[1]">Explore Business Pro</span>
            <span aria-hidden="true" className="nudge-x relative z-[1] inline-block">
              →
            </span>
          </SiteLink>
        </div>
      </div>
    </article>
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

const LOOP_BODY = "M24 -6 C10 -84 -100 -168 -230 -146 C-370 -124 -458 -36 -436 52 C-414 140 -260 176 -124 128 C-24 92 8 40 22 10 C32 0 32 -2 24 -6 Z";
const LOOP_SHADE = "M14 12 C4 64 -96 136 -236 108 C-340 86 -386 34 -332 -8 C-220 52 -24 44 14 12 Z";
const LOOP_SHEEN = "M8 -18 C-86 -104 -230 -142 -390 -64";

const BOW_LOOPS = [
  { rot: 50, scale: 0.62, fill: "url(#bp-bow-deep)" },
  { rot: -58, scale: 0.66, fill: "url(#bp-bow-deep)" },
  { rot: 32, scale: 0.84, fill: "url(#bp-bow-mid)" },
  { rot: -36, scale: 0.86, fill: "url(#bp-bow-mid)" },
  { rot: 12, scale: 1.08, fill: "url(#bp-bow-lit)" },
  { rot: -16, scale: 1, fill: "url(#bp-bow-lit)" },
] as const;

const SPARKLES = [
  { x: 48, y: 18, delay: "0s", star: true, fill: "#F7FEE7", scale: 1 },
  { x: 168, y: 8, delay: "0.55s", star: false, fill: "#86EFAC", scale: 1 },
  { x: 300, y: 62, delay: "1.15s", star: true, fill: "#FFFFFF", scale: 0.85 },
  { x: 150, y: 210, delay: "0.35s", star: true, fill: "#BBF7D0", scale: 1.05 },
  { x: 230, y: 330, delay: "1.7s", star: false, fill: "#F7FEE7", scale: 0.9 },
  { x: 120, y: 390, delay: "1.05s", star: true, fill: "#FFFFFF", scale: 0.75 },
  { x: 760, y: 360, delay: "0.2s", star: true, fill: "#F7FEE7", scale: 0.9 },
  { x: 790, y: 560, delay: "1.45s", star: false, fill: "#86EFAC", scale: 1 },
  { x: 740, y: 760, delay: "2.05s", star: true, fill: "#FFFFFF", scale: 0.8 },
  { x: 540, y: 130, delay: "0.8s", star: false, fill: "#BBF7D0", scale: 0.85 },
] as const;

function BowSparkle({
  x,
  y,
  delay,
  star,
  fill,
  scale,
}: {
  x: number;
  y: number;
  delay: string;
  star: boolean;
  fill: string;
  scale: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g className="bow-sparkle" style={{ animationDelay: delay }}>
        {star ? <path d="M0-11L1.8-1.8 11 0 1.8 1.8 0 11-1.8 1.8-11 0-1.8-1.8Z" fill={fill} /> : <circle r="3.5" fill={fill} />}
      </g>
    </g>
  );
}

function GiftBow({ className }: { className?: string }) {
  return (
    <svg viewBox="-50 -70 900 1060" preserveAspectRatio="xMaxYMin meet" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="bp-bow-lit" x1="100%" y1="80%" x2="0%" y2="8%">
          <stop offset="0%" stopColor="#064E3B" />
          <stop offset="30%" stopColor="#15803D" />
          <stop offset="64%" stopColor="#22C55E" />
          <stop offset="100%" stopColor="#86EFAC" />
        </linearGradient>
        <linearGradient id="bp-bow-deep" x1="100%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#022C22" />
          <stop offset="48%" stopColor="#064E3B" />
          <stop offset="100%" stopColor="#15803D" />
        </linearGradient>
        <linearGradient id="bp-bow-mid" x1="90%" y1="90%" x2="4%" y2="6%">
          <stop offset="0%" stopColor="#064E3B" />
          <stop offset="38%" stopColor="#116B34" />
          <stop offset="74%" stopColor="#22C55E" />
          <stop offset="100%" stopColor="#BBF7D0" />
        </linearGradient>
        <linearGradient id="bp-bow-tail-top" x1="100%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#064E3B" />
          <stop offset="36%" stopColor="#15803D" />
          <stop offset="72%" stopColor="#22C55E" />
          <stop offset="100%" stopColor="#86EFAC" />
        </linearGradient>
        <linearGradient id="bp-bow-tail-side" x1="0%" y1="0%" x2="20%" y2="100%">
          <stop offset="0%" stopColor="#86EFAC" />
          <stop offset="26%" stopColor="#22C55E" />
          <stop offset="70%" stopColor="#15803D" />
          <stop offset="100%" stopColor="#064E3B" />
        </linearGradient>
        <radialGradient id="bp-bow-knot" cx="34%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#F7FEE7" />
          <stop offset="20%" stopColor="#86EFAC" />
          <stop offset="54%" stopColor="#22C55E" />
          <stop offset="100%" stopColor="#064E3B" />
        </radialGradient>
        <filter id="bp-bow-shadow" x="-45%" y="-45%" width="190%" height="190%" colorInterpolationFilters="sRGB">
          <feDropShadow dx="0" dy="4" stdDeviation="3.1" floodColor="#064E3B" floodOpacity="0.3" />
        </filter>
        <filter id="bp-bow-tail-shadow" x="-30%" y="-30%" width="160%" height="160%" colorInterpolationFilters="sRGB">
          <feDropShadow dx="0" dy="3" stdDeviation="2.2" floodColor="#022C22" floodOpacity="0.22" />
        </filter>
      </defs>

      <g filter="url(#bp-bow-tail-shadow)">
        <path
          d="M630 200 C460 60 280 -16 130 -24 C50 -30 8 -16 -14 0 L-40 -48 L52 -12 L-20 104 C74 154 194 148 334 186 C484 228 570 240 670 258 Z"
          fill="url(#bp-bow-tail-top)"
          stroke="#064E3B"
          strokeOpacity="0.25"
          strokeWidth="1.2"
        />
        <path d="M560 118 C400 52 220 18 40 4" fill="none" stroke="#F7FEE7" strokeWidth="3.4" strokeLinecap="round" opacity="0.82" />
        <path
          d="M675 248 C770 278 808 372 814 522 C820 662 792 772 748 838 L824 794 L730 872 L812 952 C700 882 678 732 666 562 C652 392 628 302 598 250 Z"
          fill="url(#bp-bow-tail-side)"
          stroke="#064E3B"
          strokeOpacity="0.25"
          strokeWidth="1.2"
        />
        <path d="M730 340 C770 500 774 680 742 900" fill="none" stroke="#ECFDF5" strokeWidth="3.4" strokeLinecap="round" opacity="0.75" />
      </g>

      {BOW_LOOPS.map((loop) => (
        <g key={`${loop.rot}-${loop.scale}`} transform={`translate(640 230) rotate(${loop.rot}) scale(${loop.scale})`} filter="url(#bp-bow-shadow)">
          <path d={LOOP_BODY} fill={loop.fill} stroke="#064E3B" strokeOpacity="0.22" strokeWidth="1.15" />
          <path d={LOOP_SHADE} fill="#022C22" opacity="0.2" />
          <path d={LOOP_SHEEN} fill="none" stroke="#F7FEE7" strokeWidth="3.1" strokeLinecap="round" opacity="0.82" />
        </g>
      ))}

      <g transform="translate(640 230)" filter="url(#bp-bow-shadow)">
        <ellipse cx="1" cy="7" rx="30" ry="16" fill="#064E3B" opacity="0.22" />
        <ellipse cx="0" cy="1" rx="38" ry="14" fill="url(#bp-bow-mid)" transform="rotate(-26)" />
        <ellipse cx="0" cy="0" rx="13" ry="32" fill="url(#bp-bow-lit)" transform="rotate(64)" />
        <path
          d="M0-18C13-16 24-5 20 8C16 18 7 24 0 22C-9 24-18 15-20 5C-24-8-12-18 0-18Z"
          fill="url(#bp-bow-knot)"
          stroke="#064E3B"
          strokeOpacity="0.3"
          strokeWidth="1"
        />
        <path d="M-6-6C-1-13 8-11 10-3C12 2 6 8 1 7C-5 6-9 0-6-6Z" fill="#fff" opacity="0.55" />
        <ellipse cx="1.5" cy="3" rx="5.2" ry="3.8" fill="#064E3B" opacity="0.34" />
        <path d="M-8-3C-2-10 7-8 10-1" fill="none" stroke="#F7FEE7" strokeWidth="1.7" strokeLinecap="round" />
      </g>

      {SPARKLES.map((sparkle) => (
        <BowSparkle key={`${sparkle.x}-${sparkle.y}`} {...sparkle} />
      ))}
    </svg>
  );
}
