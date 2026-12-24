import { cx } from "../../lib/cx";
import type { IconName } from "./registry";
import type { IconBadgeSize, IconBadgeVariant, IconSize } from "./types";
import { VirimaIcon } from "./VirimaIcon";

const ICON_FOR_BADGE: Record<IconBadgeSize, IconSize> = {
  sm: "sm",
  md: "md",
  lg: "lg",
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
    <span className={cx("icon-badge", `icon-badge-${variant}`, `icon-badge-${size}`, className)} aria-hidden="true">
      <VirimaIcon name={name} size={ICON_FOR_BADGE[size]} />
    </span>
  );
}
