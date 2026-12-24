import type { ReactNode } from "react";
import { ICON_STROKE } from "./types";

type MarkProps = {
  size: number;
  className?: string;
};

function Mark({ size, className, children }: MarkProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={ICON_STROKE}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

/** ViVID™ topology: three live nodes with a highlighted impact path. */
export function VividMark({ size, className }: MarkProps) {
  return (
    <Mark size={size} className={className}>
      <circle cx="6.2" cy="7.2" r="2.15" />
      <circle cx="17.8" cy="7.2" r="2.15" />
      <circle cx="12" cy="17.4" r="2.15" />
      <path d="M8.1 8.4 10.5 15.4" />
      <path d="M15.9 8.4 13.5 15.4" />
      <path d="M8.4 7.2h7.2" />
    </Mark>
  );
}

/** Trusted Runtime Truth: a live record with a verified core. */
export function TruthMark({ size, className }: MarkProps) {
  return (
    <Mark size={size} className={className}>
      <rect x="4.2" y="4.2" width="15.6" height="15.6" rx="3.2" />
      <circle cx="12" cy="12" r="3.15" />
      <path d="m10.55 12.05 1.05 1.1 2.05-2.2" />
      <path d="M12 4.2v2.1M12 17.7v2.1M4.2 12h2.1M17.7 12h2.1" />
    </Mark>
  );
}
