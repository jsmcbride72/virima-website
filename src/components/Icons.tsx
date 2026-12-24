import { VirimaIcon } from "./icons";

type IconProps = { className?: string };

export function ArrowIcon({ className = "h-4 w-4" }: IconProps) {
  return <VirimaIcon name="arrow-right" size="sm" className={`nudge-x ${className}`} />;
}

export function CheckIcon({ className = "h-4 w-4" }: IconProps) {
  return <VirimaIcon name="check" size="sm" className={className} />;
}

export function MenuIcon({ className = "h-5 w-5" }: IconProps) {
  return <VirimaIcon name="menu" size="md" className={className} />;
}

export function CloseIcon({ className = "h-5 w-5" }: IconProps) {
  return <VirimaIcon name="x" size="md" className={className} />;
}
