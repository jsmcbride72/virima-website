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
    <article className="relative flex h-full min-h-full flex-1 flex-col overflow-hidden rounded-2xl border border-[#A7F3D0] bg-[radial-gradient(88%_62%_at_100%_0%,rgba(134,239,172,0.55)_0%,rgba(34,197,94,0.16)_34%,transparent_64%),linear-gradient(168deg,#fbfffc_0%,#e6f8ee_40%,#f7fdf9_72%,#eef8f2_100%)] p-5 shadow-[0_22px_48px_rgba(6,78,59,0.12),0_2px_8px_rgba(7,17,31,0.05)] sm:p-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_1px_0_rgba(255,255,255,0.96),inset_0_0_0_1px_rgba(255,255,255,0.72)]"
      />
      <GiftBow className="pointer-events-none absolute right-0 top-0 block aspect-[422/490] h-auto w-[9.5rem] sm:w-[15.5rem] lg:w-[18.5rem]" />
      <div className="relative z-10 flex min-h-full flex-1 flex-col">
        <div>
          <div
            aria-hidden="true"
            className="float-right mb-2 ml-4 h-[9.3rem] w-[7.25rem] sm:mb-3 sm:h-[15.5rem] sm:w-[12.75rem] lg:h-[19rem] lg:w-[15.75rem]"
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
            className="group mt-8 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[linear-gradient(102deg,#064E3B_0%,#116B34_46%,#15803D_82%,#22C55E_100%)] px-5 py-3 text-base font-semibold text-white shadow-[0_14px_28px_rgba(21,128,61,0.32)] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_18px_34px_rgba(21,128,61,0.4)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 lg:mt-auto"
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

const LOOP_BODY = "M12 -8 C2 -46 -78 -86 -156 -52 C-214 -26 -218 22 -164 46 C-96 76 -8 44 12 12 C22 4 20 -2 12 -8 Z";
const LOOP_SHADE = "M8 2 C0 30 -70 62 -140 40 C-186 26 -176 8 -132 -2 C-74 18 -6 16 8 2 Z";
const LOOP_SHEEN = "M0 -12 C-52 -50 -112 -58 -172 -28";

const BOW_LOOPS = [
  { rot: 176, scale: 0.62, fill: "url(#bp-bow-deep)" },
  { rot: -62, scale: 0.82, fill: "url(#bp-bow-lit)" },
  { rot: 132, scale: 0.74, fill: "url(#bp-bow-deep)" },
  { rot: -24, scale: 1, fill: "url(#bp-bow-mid)" },
  { rot: 92, scale: 0.9, fill: "url(#bp-bow-lit)" },
  { rot: 14, scale: 1.08, fill: "url(#bp-bow-lit)" },
  { rot: 52, scale: 0.96, fill: "url(#bp-bow-mid)" },
] as const;

function GiftBow({ className }: { className?: string }) {
  return (
    <svg viewBox="228 -40 422 490" preserveAspectRatio="xMaxYMin meet" className={className} aria-hidden="true">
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
          d="M498 150 C455 92 400 48 330 28 C300 20 268 22 246 18 L236 8 L274 30 L248 50 C300 48 360 64 420 96 C460 122 486 146 512 172 Z"
          fill="url(#bp-bow-tail-top)"
          stroke="#064E3B"
          strokeOpacity="0.25"
          strokeWidth="1"
        />
        <path d="M400 46 C350 32 290 26 258 22" fill="none" stroke="#F7FEE7" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
        <path
          d="M530 186 C584 196 612 250 618 330 C622 378 608 408 588 418 L622 402 L596 436 C572 412 552 372 540 320 C524 250 500 200 470 176 Z"
          fill="url(#bp-bow-tail-side)"
          stroke="#064E3B"
          strokeOpacity="0.25"
          strokeWidth="1"
        />
        <path d="M566 214 C592 270 600 330 586 400" fill="none" stroke="#ECFDF5" strokeWidth="2.4" strokeLinecap="round" opacity="0.72" />
      </g>

      {BOW_LOOPS.map((loop) => (
        <g key={`${loop.rot}-${loop.scale}`} transform={`translate(508 164) rotate(${loop.rot}) scale(${loop.scale})`} filter="url(#bp-bow-shadow)">
          <path d={LOOP_BODY} fill={loop.fill} stroke="#064E3B" strokeOpacity="0.22" strokeWidth="1.15" />
          <path d={LOOP_SHADE} fill="#022C22" opacity="0.2" />
          <path d={LOOP_SHEEN} fill="none" stroke="#F7FEE7" strokeWidth="2.8" strokeLinecap="round" opacity="0.82" />
        </g>
      ))}

      <g transform="translate(508 164)" filter="url(#bp-bow-shadow)">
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

      <g fill="#F7FEE7">
        <path d="M250 78c3.2 3.2 3.2 3.2 7.2 0c-4 .2-4 .2 0 7.2c.2-4 .2-4-7.2 0c4-.2 4-.2 0-7.2z" />
        <path d="M360 250c2.4 2.4 2.4 2.4 5.4 0c-3 .1-3 .1 0 5.4c.1-3 .1-3-5.4 0c3-.1 3-.1 0-5.4z" opacity="0.9" />
        <path d="M470 46c2 2 2 2 4.6 0c-2.6 .1-2.6 .1 0 4.6c.1-2.6 .1-2.6-4.6 0c2.6-.1 2.6-.1 0-4.6z" />
        <circle cx="292" cy="140" r="2.2" />
        <circle cx="560" cy="250" r="1.8" opacity="0.9" />
        <circle cx="420" cy="300" r="1.6" opacity="0.75" />
      </g>
    </svg>
  );
}
