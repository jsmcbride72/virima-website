import { cx } from "../../lib/cx";
import { TruthMark, VividMark } from "./bespoke";
import { isBespokeIcon, LUCIDE_ICONS, type IconName } from "./registry";
import { ICON_PX, ICON_STROKE, type IconSize } from "./types";

export type VirimaIconProps = {
  name: IconName;
  size?: IconSize | number;
  className?: string;
  title?: string;
};

function pixelSize(size: IconSize | number): number {
  return typeof size === "number" ? size : ICON_PX[size];
}

export function VirimaIcon({ name, size = "md", className, title }: VirimaIconProps) {
  const px = pixelSize(size);
  const decorative = !title;
  const classes = cx("virima-icon shrink-0", className);

  if (isBespokeIcon(name)) {
    const Mark = name === "vivid" ? VividMark : TruthMark;
    return (
      <span
        className={cx("inline-flex", classes)}
        aria-hidden={decorative ? true : undefined}
        aria-label={title}
        role={title ? "img" : undefined}
      >
        <Mark size={px} />
      </span>
    );
  }

  const Icon = LUCIDE_ICONS[name];
  return (
    <Icon
      size={px}
      strokeWidth={ICON_STROKE}
      absoluteStrokeWidth
      className={classes}
      aria-hidden={decorative ? true : undefined}
      aria-label={title}
      role={title ? "img" : undefined}
    />
  );
}
