import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { CONTACT_URL, DEMO_URL } from "../data/live";
import { LOGO_WALL } from "../data/company";
import { ANNOUNCEMENTS, STACK_LOGOS, TESTIMONIALS } from "../data/wave1";
import { ArrowIcon } from "./Icons";
import { DisclosureMark } from "./affordance";
import { Section, SectionHeading } from "./Section";
import { SiteLink } from "./SiteLink";
import { VISUALS } from "./visuals";

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const regionRef = useRef<HTMLDivElement>(null);
  const item = ANNOUNCEMENTS[index];

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || paused) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % ANNOUNCEMENTS.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const step = (direction: -1 | 1) => {
    setIndex((current) => (current + direction + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length);
  };

  return (
    <div
      ref={regionRef}
      role="region"
      aria-label="Announcements"
      className="border-b border-white/10 bg-ink-950 text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!regionRef.current?.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-2 sm:flex-row sm:items-center sm:gap-3">
        <p className="min-w-0 flex-1 text-sm leading-snug text-white">
          {item.text}{" "}
          <SiteLink href={item.href} className="font-semibold text-mint underline decoration-mint/50 underline-offset-2">
            {item.link}
          </SiteLink>
        </p>
        <div className="flex shrink-0 items-center gap-1 self-end sm:self-auto">
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white hover:bg-white/10"
            aria-label="Previous announcement"
            onClick={() => step(-1)}
          >
            <span aria-hidden="true">‹</span>
          </button>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white hover:bg-white/10"
            aria-label="Next announcement"
            onClick={() => step(1)}
          >
            <span aria-hidden="true">›</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export function StackStrip() {
  return (
    <section data-reveal aria-label="Built to work with your stack" className="border-y border-line bg-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:py-10">
        <h2 className="text-center text-base font-semibold tracking-tight text-ink-950 sm:text-lg">
          Built to work with your stack
        </h2>
        <ul className="mt-6 grid grid-cols-3 items-center gap-x-3 gap-y-6 sm:gap-x-8">
          {STACK_LOGOS.map((logo) => (
            <li key={logo.name} className="logo-tile flex h-12 items-center justify-center">
              <img
                src={logo.src}
                alt={`${logo.name} logo`}
                style={{ maxHeight: logo.height }}
                className="h-auto w-auto max-w-full object-contain"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function CustomerLogos({
  heading = "Trusted by leading organizations",
  logos = LOGO_WALL,
  plain = false,
}: {
  heading?: string;
  logos?: readonly { name: string; src: string; height: number }[];
  plain?: boolean;
}) {
  return (
    <div>
      <h2 className="text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">{heading}</h2>
      <ul className={plain ? "mt-6 grid grid-cols-3 items-center gap-x-4 gap-y-8 sm:gap-x-8" : "logo-wall"} aria-label="Customer logos">
        {logos.map((logo) => (
          <li key={logo.name} className={plain ? "logo-tile flex h-16 items-center justify-center" : "logo-tile"}>
            <img
              src={logo.src}
              alt={`${logo.name} logo`}
              style={{ maxHeight: logo.height }}
              className={plain ? "h-auto w-auto max-w-full object-contain" : undefined}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Testimonials({ bank = "a US-based Bank" }: { bank?: string }) {
  const quotes = TESTIMONIALS.map((item) =>
    item.name === "Robert Hanson" ? { ...item, role: `${item.role} · ${bank}` } : item,
  );

  return (
    <Section id="testimonials" reveal className="bg-white">
      <SectionHeading kicker="Testimonials" title="What our customers are saying" />
      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        {quotes.map((item) => (
          <figure key={item.title} className="card rise-card flex h-full flex-col p-5">
            <h3 className="text-lg font-semibold tracking-tight">{item.title}</h3>
            <blockquote className="mt-3 flex-1 text-base leading-relaxed text-ink-700">“{item.quote}”</blockquote>
            <figcaption className="mt-4 text-base">
              <span className="font-semibold text-ink-950">{item.name}</span>
              <span className="text-ink-500"> · {item.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}

export function ClosingCta({ contactLabel = "Contact Us" }: { contactLabel?: string }) {
  return (
    <section data-reveal className="dark-surface relative isolate overflow-hidden bg-[#08172B] text-white">
      <img
        src={VISUALS.cta.src}
        alt=""
        width={VISUALS.cta.width}
        height={VISUALS.cta.height}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-right"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#08172B_0%,rgba(8,23,43,0.96)_38%,rgba(8,23,43,0.72)_62%,rgba(8,23,43,0.4)_100%)]" />
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:py-16">
        <p className="font-mono text-sm font-medium uppercase tracking-[0.14em] text-mint">Get started</p>
        <h2 className="mt-2 max-w-xl text-3xl font-semibold leading-tight tracking-tight text-balance sm:text-4xl">
          Move faster. Act safely.
        </h2>
        <p className="mt-3 max-w-xl text-lg leading-relaxed text-[#E6E7E9]">
          Get live, explainable runtime truth across your entire estate — without platform lock-in.
        </p>
        <div className="mt-6 flex flex-col gap-2 sm:flex-row">
          <SiteLink href={DEMO_URL} className="btn-primary">
            Schedule Demo
            <ArrowIcon />
          </SiteLink>
          <SiteLink href={CONTACT_URL} className="btn-dark">
            {contactLabel}
          </SiteLink>
        </div>
      </div>
    </section>
  );
}

export function RichFaq({
  items,
  initialId,
}: {
  items: { id: string; question: string; answer: ReactNode }[];
  initialId?: string;
}) {
  const [open, setOpen] = useState<string[]>(initialId ? [initialId] : items[0] ? [items[0].id] : []);

  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-white">
      {items.map((item) => {
        const expanded = open.includes(item.id);
        const panelId = `faq-${item.id}`;
        return (
          <div key={item.id}>
            <h3>
              <button
                type="button"
                className="faq-trigger flex min-h-11 w-full items-center justify-between gap-4 px-4 py-4 text-left text-base font-semibold"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() =>
                  setOpen((current) =>
                    current.includes(item.id) ? current.filter((id) => id !== item.id) : [...current, item.id],
                  )
                }
              >
                {item.question}
                <DisclosureMark open={expanded} />
              </button>
            </h3>
            <div id={panelId} role="region" hidden={!expanded} className="px-4 pb-4 text-base leading-relaxed text-ink-700">
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function InfoTip({ label, text, align = "start" }: { label: string; text: string; align?: "start" | "end" }) {
  const [hover, setHover] = useState(false);
  const [pinned, setPinned] = useState(false);
  const open = hover || pinned;
  const tipId = useId();
  const wrapRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!pinned) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPinned(false);
    };
    const onPointer = (event: PointerEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setPinned(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [pinned]);

  return (
    <span
      ref={wrapRef}
      className="relative inline-flex align-middle"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <button
        type="button"
        className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink-500 hover:bg-paper hover:text-ink-950"
        aria-expanded={open}
        aria-describedby={open ? tipId : undefined}
        aria-label={`About ${label}`}
        onClick={() => setPinned((value) => !value)}
        onFocus={() => setHover(true)}
        onBlur={() => setHover(false)}
      >
        <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
          <circle cx="10" cy="10" r="7.25" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M10 9.1v4.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="10" cy="6.4" r="0.85" fill="currentColor" />
        </svg>
      </button>
      {open ? (
        <span
          id={tipId}
          role="tooltip"
          className={`absolute top-full z-40 mt-1 w-64 rounded-xl border border-line bg-ink-950 p-3 text-left text-sm font-normal normal-case leading-relaxed tracking-normal text-white shadow-card ${
            align === "end" ? "right-0" : "left-0"
          }`}
        >
          {text}
        </span>
      ) : null}
    </span>
  );
}
