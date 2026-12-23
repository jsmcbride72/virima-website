import { useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import { BUSINESS_PRO_URL } from "../data/live";
import { cx } from "../lib/cx";
import { SiteLink } from "./SiteLink";
import { ConsumerLendingMap } from "./ConsumerLendingMap";

const SLIDES = [
  { id: "hero-slide-map", label: "Show the ViVID service map", name: "ViVID service map" },
  { id: "hero-slide-promo", label: "Show the Business Pro edition", name: "Business Pro holiday edition" },
] as const;

const SWIPE_DISTANCE = 48;

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [mapExpanded, setMapExpanded] = useState(false);

  function handleMapExpanded(next: boolean) {
    setMapExpanded(next);
    if (next) {
      setIndex(0);
      setHoverPaused(true);
    }
  }
  const [reduceMotion, setReduceMotion] = useState(false);
  const regionRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const paused = userPaused || hoverPaused || reduceMotion;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduceMotion(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (paused || reduceMotion || mapExpanded) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % SLIDES.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [paused, reduceMotion, mapExpanded]);

  function step(direction: -1 | 1, focusTab = false) {
    setIndex((current) => {
      const next = (current + direction + SLIDES.length) % SLIDES.length;
      if (focusTab) requestAnimationFrame(() => tabRefs.current[next]?.focus());
      return next;
    });
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const target = event.target as HTMLElement;
    if (target.closest("[data-hero-slide]")) return;
    const fromTab = target.getAttribute("role") === "tab";
    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1, fromTab);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1, fromTab);
    } else if (fromTab && event.key === "Home") {
      event.preventDefault();
      setIndex(0);
      requestAnimationFrame(() => tabRefs.current[0]?.focus());
    } else if (fromTab && event.key === "End") {
      event.preventDefault();
      const last = SLIDES.length - 1;
      setIndex(last);
      requestAnimationFrame(() => tabRefs.current[last]?.focus());
    }
  }

  function onTouchStart(event: TouchEvent<HTMLDivElement>) {
    if (mapExpanded) return;
    const touch = event.changedTouches[0];
    if (!touch) return;
    swipe.current = { x: touch.clientX, y: touch.clientY };
    setHoverPaused(true);
  }

  function onTouchEnd(event: TouchEvent<HTMLDivElement>) {
    if (mapExpanded) {
      swipe.current = null;
      return;
    }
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
    if (!root || !active || !root.contains(active)) setHoverPaused(false);
  }

  return (
    <div
      ref={regionRef}
      className="flex h-full min-w-0 flex-col"
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => {
        if (!mapExpanded) setHoverPaused(false);
      }}
      onFocus={() => setHoverPaused(true)}
      onBlur={(event) => {
        if (mapExpanded) return;
        if (!regionRef.current?.contains(event.relatedTarget as Node | null)) setHoverPaused(false);
      }}
      onKeyDown={onKeyDown}
    >
      <div
        className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl shadow-[0_18px_44px_rgba(7,17,31,0.1)]"
        role="region"
        aria-roledescription="carousel"
        aria-label="Virima highlights"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onTouchCancel={() => {
          swipe.current = null;
          if (mapExpanded) return;
          const root = regionRef.current;
          const active = document.activeElement;
          if (!root || !active || !root.contains(active)) setHoverPaused(false);
        }}
      >
        <div className="hero-track h-full" style={{ transform: `translate3d(-${index * 100}%, 0, 0)` }}>
          <div
            id={SLIDES[0].id}
            data-hero-slide
            role="group"
            aria-roledescription="slide"
            aria-label={`1 of ${SLIDES.length}: ${SLIDES[0].name}`}
            className="hero-slide flex min-w-0 flex-[0_0_100%] flex-col"
            aria-hidden={index !== 0}
            {...(index === 0 ? {} : { inert: "" })}
          >
            <ConsumerLendingMap className="h-full min-h-full flex-1" onExpandedChange={handleMapExpanded} />
          </div>
          <div
            id={SLIDES[1].id}
            data-hero-slide
            role="group"
            aria-roledescription="slide"
            aria-label={`2 of ${SLIDES.length}: ${SLIDES[1].name}`}
            className="hero-slide flex min-w-0 flex-[0_0_100%] flex-col"
            aria-hidden={index !== 1}
            {...(index === 1 ? {} : { inert: "" })}
          >
            <HolidayCard />
          </div>
        </div>
      </div>
      <div className="relative mt-3 flex items-center justify-center gap-1">
        <button type="button" className="hero-nav" aria-label="Previous highlight" onClick={() => step(-1)}>
          <CarouselChevron direction="left" />
        </button>
        <div className="flex items-center justify-center gap-1" role="tablist" aria-label="Hero slides">
        {SLIDES.map((slide, slideIndex) => {
          const selected = index === slideIndex;
          return (
            <button
              key={slide.id}
              ref={(node) => {
                tabRefs.current[slideIndex] = node;
              }}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={slide.id}
              aria-label={slide.label}
              tabIndex={selected ? 0 : -1}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full"
              onClick={() => setIndex(slideIndex)}
            >
              <span
                aria-hidden="true"
                className={cx(
                  "h-2.5 rounded-full transition-[width,background-color] duration-300 motion-reduce:transition-none",
                  selected ? "w-6 bg-pine dark:bg-[#34D399]" : "hero-pip w-2.5 border border-ink-500/30 bg-white",
                )}
              />
            </button>
          );
        })}
        </div>
        <button type="button" className="hero-nav" aria-label="Next highlight" onClick={() => step(1)}>
          <CarouselChevron direction="right" />
        </button>
        <button
          type="button"
          className="hero-nav"
          aria-pressed={reduceMotion || userPaused}
          disabled={reduceMotion}
          aria-label={reduceMotion || userPaused ? "Play automatic highlights" : "Pause automatic highlights"}
          onClick={() => setUserPaused((value) => !value)}
        >
          {reduceMotion || userPaused ? <PlayIcon /> : <PauseIcon />}
        </button>
      </div>
    </div>
  );
}

function CarouselChevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
      <path
        d={direction === "left" ? "M12.5 4.5 7 10l5.5 5.5" : "M7.5 4.5 13 10l-5.5 5.5"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
      <path d="M7 5.5v9M13 5.5v9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
      <path d="M7.5 5.2v9.6L15 10 7.5 5.2Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

function HolidayCard() {
  return (
    <article className="promo-card relative flex h-full min-h-full flex-1 flex-col overflow-hidden rounded-2xl border border-[#A7F3D0] bg-[radial-gradient(88%_62%_at_100%_0%,rgba(134,239,172,0.55)_0%,rgba(34,197,94,0.16)_34%,transparent_64%),linear-gradient(168deg,#fbfffc_0%,#e6f8ee_40%,#f7fdf9_72%,#eef8f2_100%)] pb-5 pl-5 pr-10 pt-9 shadow-[0_22px_48px_rgba(6,78,59,0.12),0_2px_8px_rgba(7,17,31,0.05)] sm:pb-7 sm:pl-7 sm:pr-11 sm:pt-11">
      <div aria-hidden="true" className="promo-inset pointer-events-none absolute inset-0 rounded-[inherit]" />
      <WrapRibbons />
      <div className="pointer-events-none absolute right-3 top-2 z-[2] w-[12rem] sm:right-3 sm:top-1.5 sm:w-[15rem] lg:right-5 lg:top-6 lg:w-[16.25rem]">
        <div className="bow-frame relative origin-[62%_26%] rotate-[8deg]">
          <img
            src="/assets/virima-holiday-bow.png"
            alt="Emerald satin holiday bow"
            width={720}
            height={657}
            draggable={false}
            className="block h-auto w-full select-none"
            style={{ filter: "drop-shadow(0 10px 18px rgba(4, 78, 42, 0.24))" }}
          />
          <div aria-hidden="true">
            <BowSparkles />
          </div>
        </div>
      </div>
      <div className="relative z-10 flex min-h-full flex-1 flex-col">
        <div>
          <div
            aria-hidden="true"
            className="float-right mb-2 ml-3 h-[9.5rem] w-[7.6rem] sm:mb-3 sm:ml-4 sm:h-[11.25rem] sm:w-[10rem] lg:h-[12.5rem] lg:w-[11.25rem]"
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
        <div className="promo-fill mt-6 flex flex-1 flex-col sm:mt-7">
          <div className="promo-actions mt-auto flex flex-col">
            <p className="flex flex-wrap items-end gap-x-2.5 gap-y-2">
              <span className="promo-price text-[3.15rem] font-bold leading-none tracking-tight sm:text-7xl">$395</span>
              <s className="mb-1 text-xl font-semibold text-ink-500 decoration-ink-500/80">
                <span className="sr-only">Previous price </span>$458
              </s>
              <span className="mb-1 text-base font-medium text-ink-700">/mo, billed annually</span>
              <span className="mb-1 inline-flex items-center rounded-full bg-[linear-gradient(180deg,#22C55E_0%,#15803D_100%)] px-2.5 py-1 text-sm font-bold tracking-wide text-white shadow-[0_8px_16px_rgba(21,128,61,0.28)]">
                Save $63
              </span>
            </p>
            <p className="promo-note mt-3.5 inline-flex w-fit max-w-full items-center gap-2 rounded-full border border-[#86EFAC] bg-white/90 px-3 py-1.5 text-sm font-semibold text-ink-950 shadow-[0_6px_16px_rgba(6,78,59,0.08)]">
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
  { className: "left-[18%] top-1", delay: "0.15s" },
  { className: "left-[42%] top-0.5", delay: "1.05s" },
  { className: "right-1 top-[22%]", delay: "0.45s" },
  { className: "right-0.5 top-[36%]", delay: "1.55s" },
] as const;

function WrapRibbons() {
  const sideRibbon =
    "linear-gradient(90deg, #02361C 0%, #05642A 7%, #045B26 14%, #0EA444 36%, #1ED760 54%, #0EA444 72%, #05642A 88%, #D8FFE6 95%, #D8FFE6 100%)";
  const topRibbon =
    "linear-gradient(180deg, #D8FFE6 0%, #D8FFE6 5%, #045B26 8%, #0EA444 34%, #1ED760 48%, #05642A 86%, #02361C 94%, #02361C 100%)";
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1]">
      <div
        className="absolute right-0 top-0 h-[20rem] max-h-[78%] w-[17px] sm:h-[24rem] sm:w-[20px] lg:h-[28rem] lg:w-[23px]"
        style={{
          background: sideRibbon,
          boxShadow:
            "-9px 2px 14px -6px rgba(4,78,42,0.32), inset 1px 0 0 rgba(216,255,230,0.85), inset -1px 0 0 rgba(2,54,28,0.8)",
          WebkitMaskImage: "linear-gradient(180deg, #000 0%, #000 74%, transparent 100%)",
          maskImage: "linear-gradient(180deg, #000 0%, #000 74%, transparent 100%)",
        }}
      />
      <div
        className="absolute right-0 top-0 h-[17px] w-[72%] sm:h-[20px] sm:w-[76%] lg:h-[23px] lg:w-[78%]"
        style={{
          background: topRibbon,
          boxShadow:
            "0 9px 14px -6px rgba(4,78,42,0.32), inset 0 1px 0 rgba(216,255,230,0.95), inset 0 -1px 0 rgba(2,54,28,0.78)",
          WebkitMaskImage: "linear-gradient(90deg, transparent 0%, #000 14%, #000 100%)",
          maskImage: "linear-gradient(90deg, transparent 0%, #000 14%, #000 100%)",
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

const BOW_SPARKLES = [
  { className: "left-[8%] top-[16%]", delay: "0s", star: true, fill: "#FFFFFF" },
  { className: "left-[20%] top-[3%]", delay: "0.7s", star: false, fill: "#86EFAC" },
  { className: "left-[46%] top-[1%]", delay: "1.9s", star: false, fill: "#BBF7D0" },
  { className: "right-[7%] top-[12%]", delay: "0.4s", star: true, fill: "#FFFFFF" },
  { className: "right-[16%] top-[4%]", delay: "1.3s", star: true, fill: "#F7FEE7" },
  { className: "left-[14%] top-[48%]", delay: "1.05s", star: true, fill: "#F7FEE7" },
  { className: "right-[12%] top-[46%]", delay: "0.25s", star: true, fill: "#FFFFFF" },
  { className: "right-[4%] top-[30%]", delay: "1.6s", star: false, fill: "#86EFAC" },
] as const;

function BowSparkles() {
  return (
    <div className="pointer-events-none absolute inset-0">
      {BOW_SPARKLES.map((sparkle) => (
        <span
          key={`${sparkle.className}-${sparkle.delay}`}
          className={`bow-sparkle absolute h-3.5 w-3.5 ${sparkle.className}`}
          style={{ animationDelay: sparkle.delay }}
        >
          <svg viewBox="-12 -12 24 24" className="h-full w-full" aria-hidden="true">
            {sparkle.star ? (
              <path d="M0-10L1.6-1.6 10 0 1.6 1.6 0 10-1.6 1.6-10 0-1.6-1.6Z" fill={sparkle.fill} />
            ) : (
              <circle r="3.2" fill={sparkle.fill} />
            )}
          </svg>
        </span>
      ))}
    </div>
  );
}

