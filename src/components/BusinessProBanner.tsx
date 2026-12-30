import { useState } from "react";
import { cx } from "../lib/cx";
import { SiteLink } from "./SiteLink";

const STORAGE_KEY = "virima-pro-banner";

function readOpen() {
  try {
    return localStorage.getItem(STORAGE_KEY) !== "closed";
  } catch {
    return true;
  }
}

export function BusinessProBanner() {
  const [open, setOpen] = useState(readOpen);

  const setBanner = (next: boolean) => {
    setOpen(next);
    try {
      localStorage.setItem(STORAGE_KEY, next ? "open" : "closed");
    } catch {
      /* storage can be blocked */
    }
  };

  return (
    <section aria-label="Business Pro Edition offer" className="pro-offer relative">
      <div className={cx("offer-fold", open && "is-open")} aria-hidden={open ? undefined : true} {...(open ? {} : { inert: "" })}>
        <div>
          <ExpandedOffer onHide={() => setBanner(false)} />
        </div>
      </div>
      <div className={cx("offer-fold", !open && "is-open")} aria-hidden={open ? true : undefined} {...(open ? { inert: "" } : {})}>
        <div>
          <CollapsedOffer onShow={() => setBanner(true)} />
        </div>
      </div>
    </section>
  );
}

function ExpandedOffer({ onHide }: { onHide: () => void }) {
  return (
    <div id="business-pro-offer" className="pro-expanded relative">
      <BannerRibbons />
      <div className="pro-bow">
        <div className="bow-frame relative origin-[62%_28%] rotate-[8deg]">
          <img
            src="/assets/virima-holiday-bow.png"
            alt="Emerald satin holiday bow"
            width={720}
            height={657}
            draggable={false}
            className="block h-auto w-full select-none"
          />
          <div aria-hidden="true">
            <BannerSparkles />
          </div>
        </div>
      </div>
      <div className="pro-sheen" aria-hidden="true" />
      <div className="pro-expanded-inner relative z-10">
        <div className="pro-bow-spacer" aria-hidden="true" />
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" className="pro-toggle" onClick={onHide} aria-expanded={true} aria-controls="business-pro-offer">
            Hide offer
            <span aria-hidden="true">▴</span>
          </button>
          <p className="pro-live">
            <span className="live-dot" aria-hidden="true" />
            BUSINESS PRO EDITION · FOR SMALL & MIDSIZE BUSINESSES
          </p>
          <p className="pro-gold">INTRO PRICING ENDS DECEMBER 31</p>
        </div>
        <div className="pro-main">
          <div className="min-w-0">
            <p className="pro-headline">
              Enterprise-level IT visibility, <span className="pro-accent">scaled for your business</span>
            </p>
            <p className="pro-sub">
              See your assets and how they connect: Discovery, CMDB, ViVID™ Service Mapping and ITAM in one plan.
            </p>
            <SiteLink to="/pricing-plans" className="pro-cta group">
              <span className="promo-sheen" aria-hidden="true" />
              <span className="relative z-[1]">Explore Now</span>
              <span aria-hidden="true" className="nudge-x relative z-[1]">
                →
              </span>
            </SiteLink>
          </div>
          <div className="pro-price-block">
            <p className="pro-eyebrow">INTRO PRICING</p>
            <p className="pro-price-row">
              <span className="pro-price">$395</span>
              <s className="pro-was">
                <span className="sr-only">Previous price </span>$458
              </s>
              <span className="pro-per">/mo</span>
              <span className="pro-save">Save $63</span>
            </p>
            <p className="pro-bill">Billed annually · $4,740/yr</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CollapsedOffer({ onShow }: { onShow: () => void }) {
  return (
    <div className="pro-slim">
      <p>
        <span className="live-dot" aria-hidden="true" />
        <span>Business Pro Edition · $395/mo intro pricing ends Dec 31</span>
      </p>
      <button type="button" className="pro-toggle" onClick={onShow} aria-expanded={false} aria-controls="business-pro-offer">
        Show offer
        <span aria-hidden="true">▾</span>
      </button>
    </div>
  );
}

function BannerRibbons() {
  const sideRibbon =
    "linear-gradient(90deg, #02361C 0%, #05642A 8%, #045B26 16%, #0EA444 38%, #1ED760 54%, #0EA444 72%, #05642A 90%, #D8FFE6 100%)";
  const topRibbon =
    "linear-gradient(180deg, #D8FFE6 0%, #D8FFE6 8%, #045B26 16%, #0EA444 38%, #1ED760 52%, #05642A 84%, #02361C 100%)";
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1]">
      <div
        className="absolute right-0 top-0 h-full w-[14px] sm:w-[16px]"
        style={{
          background: sideRibbon,
          boxShadow: "-8px 0 12px -8px rgba(4,78,42,0.35), inset 1px 0 0 rgba(216,255,230,0.85), inset -1px 0 0 rgba(2,54,28,0.8)",
        }}
      />
      <div
        className="absolute left-0 right-0 top-0 h-[12px] sm:h-[14px]"
        style={{
          background: topRibbon,
          boxShadow: "0 8px 12px -8px rgba(4,78,42,0.35), inset 0 1px 0 rgba(216,255,230,0.95), inset 0 -1px 0 rgba(2,54,28,0.78)",
        }}
      />
    </div>
  );
}

const SPARKLES = [
  { className: "left-[6%] top-[18%]", delay: "0s" },
  { className: "left-[22%] top-[4%]", delay: "0.8s" },
  { className: "right-[8%] top-[10%]", delay: "0.35s" },
  { className: "right-[18%] top-[42%]", delay: "1.4s" },
  { className: "left-[12%] top-[52%]", delay: "1.1s" },
] as const;

function BannerSparkles() {
  return (
    <div className="pointer-events-none absolute inset-0">
      {SPARKLES.map((sparkle) => (
        <span key={sparkle.className} className={`bow-sparkle absolute h-3 w-3 ${sparkle.className}`} style={{ animationDelay: sparkle.delay }}>
          <svg viewBox="-12 -12 24 24" className="h-full w-full" aria-hidden="true">
            <path d="M0-10L1.6-1.6 10 0 1.6 1.6 0 10-1.6 1.6-10 0-1.6-1.6Z" fill="#F7FEE7" />
          </svg>
        </span>
      ))}
    </div>
  );
}
