import type { ReactNode } from "react";
import { cx } from "../lib/cx";

export function Section({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cx("scroll-mt-20 py-14 sm:py-20", className)}>
      <div className="mx-auto max-w-6xl px-4">{children}</div>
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
      <h2 className="mt-2 text-3xl font-semibold tracking-tight text-balance text-ink-950 sm:text-4xl">{title}</h2>
      {lede ? <p className="mt-3 text-base leading-relaxed text-pretty text-ink-500 sm:text-lg">{lede}</p> : null}
    </div>
  );
}

export function PageHero({
  kicker,
  title,
  lede,
  children,
}: {
  kicker: string;
  title: string;
  lede: string;
  children?: ReactNode;
}) {
  return (
    <header className="border-b border-line bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
        <p className="kicker">{kicker}</p>
        <h1 className="mt-2 max-w-3xl text-4xl font-semibold tracking-tight text-balance text-ink-950 sm:text-[2.75rem] sm:leading-[1.1]">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-pretty text-ink-500 sm:text-lg">{lede}</p>
        {children ? <div className="mt-6">{children}</div> : null}
      </div>
    </header>
  );
}
