import type { ReactNode } from "react";
import { cx } from "../lib/cx";
import { CheckIcon } from "./Icons";
import { VirimaIcon, type IconName } from "./icons";

type IconProps = { className?: string };

export function ChevronRight({ className = "h-3.5 w-3.5" }: IconProps) {
  return <VirimaIcon name="chevron-right" size="sm" className={className} />;
}

export function ArrowUpRight({ className = "h-3.5 w-3.5" }: IconProps) {
  return <VirimaIcon name="arrow-up-right" size="sm" className={className} />;
}

export function SelectMark({ active, className }: { active: boolean; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cx(
        "grid h-5 w-5 shrink-0 place-items-center rounded-full border transition-colors",
        active
          ? "border-[#15803D] bg-[#15803D] text-white"
          : "border-slate-300 bg-white text-ink-500 group-hover:border-[#15803D] group-hover:text-[#15803D]",
        className,
      )}
    >
      {active ? <CheckIcon className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
    </span>
  );
}

export function NavMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cx(
        "grid h-7 w-7 shrink-0 place-items-center rounded-full border border-slate-300/80 bg-white text-ink-500 shadow-[0_1px_2px_rgba(15,23,42,0.06)] transition-colors group-hover:border-[#15803D] group-hover:text-[#15803D]",
        className,
      )}
    >
      <ArrowUpRight className="h-3.5 w-3.5" />
    </span>
  );
}

export function TapHint({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cx("shrink-0 text-sm font-medium text-ink-500", className)}>{children}</p>;
}

export function DisclosureMark({ open }: { open: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cx(
        "grid h-7 w-7 shrink-0 place-items-center rounded-full border shadow-[0_1px_2px_rgba(15,23,42,0.06)] transition-colors",
        open ? "border-[#15803D] bg-[#15803D] text-white" : "border-slate-300/80 bg-white text-ink-500",
      )}
    >
      <ChevronRight className={cx("h-3.5 w-3.5 transition-transform duration-150 motion-reduce:transition-none", open && "rotate-90")} />
    </span>
  );
}

type ChipTone = "green" | "inverse" | "red" | "amber";

export function choiceChipClass(active: boolean, tone: ChipTone = "green") {
  if (!active) return "tap-chip";
  if (tone === "inverse") return "tap-chip border-ink-950 bg-ink-950 text-white hover:border-ink-950 hover:bg-ink-900";
  if (tone === "red") return "tap-chip border-red-700 bg-red-50 text-red-900 hover:border-red-700";
  if (tone === "amber") return "tap-chip border-amber-700 bg-amber-50 text-amber-950 hover:border-amber-700";
  return "tap-chip border-[#15803D] bg-[#E8F8EE] text-ink-950 hover:border-[#15803D]";
}

function chipCheckClass(tone: ChipTone) {
  if (tone === "inverse") return "text-white";
  if (tone === "red") return "text-red-800";
  if (tone === "amber") return "text-amber-800";
  return "text-[#15803D]";
}

export function ChoiceChip({
  active,
  onClick,
  children,
  tone = "green",
  role,
  id,
  ariaControls,
  className,
  icon,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
  tone?: ChipTone;
  role?: "tab";
  id?: string;
  ariaControls?: string;
  className?: string;
  icon?: IconName;
}) {
  return (
    <button
      type="button"
      id={id}
      role={role}
      aria-pressed={role === "tab" ? undefined : active}
      aria-selected={role === "tab" ? active : undefined}
      aria-controls={ariaControls}
      onClick={onClick}
      className={cx(choiceChipClass(active, tone), className)}
    >
      {icon ? <VirimaIcon name={icon} size="sm" className="shrink-0" /> : null}
      {active ? <CheckIcon className={cx("h-3.5 w-3.5 shrink-0", chipCheckClass(tone))} /> : null}
      {children}
    </button>
  );
}
