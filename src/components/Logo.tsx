import { Link } from "react-router-dom";
import { cx } from "../lib/cx";

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <Link to="/" className="inline-flex min-h-11 items-center gap-2 rounded-lg" aria-label="Virima home">
      <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0" aria-hidden="true">
        <path
          d="M4.5 16c3.4-5.6 7.6-8 11.5-8s8.1 2.4 11.5 8c-3.4 5.6-7.6 8-11.5 8S7.9 21.6 4.5 16z"
          fill="none"
          stroke="#16A34A"
          strokeWidth="1.7"
        />
        <circle cx="16" cy="16" r="3.1" fill="#16A34A" />
        <circle cx="16" cy="16" r="1.2" fill="#07111F" />
      </svg>
      <span
        className={cx(
          "text-[15px] font-extrabold tracking-[0.16em]",
          tone === "light" ? "text-white" : "text-ink-950",
        )}
      >
        VIRIMA
      </span>
    </Link>
  );
}
