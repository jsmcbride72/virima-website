import type { ReactNode } from "react";
import { cx } from "../lib/cx";

export function Section({
  id,
  className,
  children,
  reveal = false,
  compact = false,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
  reveal?: boolean;
  compact?: boolean;
}) {
  return (
    <section
      id={id}
      {...(reveal ? { "data-reveal": "" } : {})}
      className={cx("scroll-mt-44", compact ? "py-8 sm:py-10" : "py-14 sm:py-20", className)}
    >
      <div className="mx-auto max-w-7xl px-4">{children}</div>
    </section>
  );
}

export function SectionHeading({
  kicker,
  title,
  lede,
}: {
  kicker: string;
  title: string;
  lede?: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="kicker">{kicker}</p>
      <h2 className="mt-2 text-[1.875rem] font-semibold leading-tight tracking-tight text-balance text-ink-950 sm:text-4xl">{title}</h2>
      {lede ? <p className="mt-3 text-lg leading-relaxed text-pretty text-ink-700">{lede}</p> : null}
    </div>
  );
}

export function PageHero({
  kicker,
  title,
  lede,
  children,
  visual,
}: {
  kicker: string;
  title: string;
  lede: string;
  children?: ReactNode;
  visual?: ReactNode;
}) {
  return (
    <header className="border-b border-line bg-white">
      <div
        className={cx(
          "mx-auto max-w-7xl px-4 py-10 sm:py-14",
          visual ? "grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-10" : undefined,
        )}
      >
        <div className="min-w-0">
          <p className="kicker">{kicker}</p>
          <h1 className="mt-2 max-w-3xl text-4xl font-semibold leading-[1.15] tracking-tight text-balance text-ink-950 sm:text-[2.75rem] sm:leading-[1.1]">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-pretty text-ink-700">{lede}</p>
          {children ? <div className="mt-6">{children}</div> : null}
        </div>
        {visual ? <div className="min-w-0">{visual}</div> : null}
      </div>
    </header>
  );
}
