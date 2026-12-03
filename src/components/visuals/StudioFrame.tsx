import { cx } from "../../lib/cx";

export function StudioFrame({
  src,
  alt,
  width,
  height,
  priority = false,
  badge,
  flush = false,
  aspect,
  fill = false,
  className,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  badge?: string;
  flush?: boolean;
  aspect?: "4/3" | "16/9";
  /** Stretch to the grid cell so a short photo does not leave an empty column. */
  fill?: boolean;
  className?: string;
}) {
  const ratio = aspect ? aspect.replace("/", " / ") : `${width} / ${height}`;

  return (
    <div
      className={cx(
        "relative overflow-hidden bg-[#F7F6F3]",
        flush ? "border-b border-slate-200/80" : "rounded-2xl border border-slate-200/80 shadow-card",
        fill && "min-h-64 xl:h-full xl:min-h-[28rem]",
        className,
      )}
      style={fill ? undefined : { aspectRatio: ratio }}
    >
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        className="absolute inset-0 h-full w-full object-cover"
      />
      {badge ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-3 inline-flex max-w-[calc(100%-1.5rem)] truncate rounded-full border border-slate-200/80 bg-white/95 px-3 py-1.5 text-sm font-semibold text-ink-950 shadow-sm"
        >
          {badge}
        </span>
      ) : null}
    </div>
  );
}
