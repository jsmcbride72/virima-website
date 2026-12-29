import { cx } from "../../lib/cx";
import type { IconName } from "./registry";
import type { IconBadgeSize, IconBadgeVariant, IconSize } from "./types";
import { VirimaIcon } from "./VirimaIcon";

const ICON_FOR_BADGE: Record<IconBadgeSize, IconSize> = {
  sm: "sm",
  md: "md",
  lg: "lg",
};

const SIZE_CLASS: Record<IconBadgeSize, string> = {
  sm: "icon-badge-sm",
  md: "icon-badge-md",
  lg: "icon-badge-lg",
};

const VARIANT_CLASS: Record<IconBadgeVariant, string> = {
  subtle: "icon-badge-subtle",
  emerald: "icon-badge-emerald",
  mono: "icon-badge-mono",
};

export function IconBadge({
  name,
  variant = "subtle",
  size = "md",
  className,
}: {
  name: IconName;
  variant?: IconBadgeVariant;
  size?: IconBadgeSize;
  className?: string;
}) {
  return (
    <span className={cx("icon-badge", VARIANT_CLASS[variant], SIZE_CLASS[size], className)} aria-hidden="true">
      <VirimaIcon name={name} size={ICON_FOR_BADGE[size]} />
    </span>
  );
}
