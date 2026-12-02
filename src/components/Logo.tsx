import { Link } from "react-router-dom";
import { cx } from "../lib/cx";

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <Link to="/" className="inline-flex items-center gap-2 rounded-lg" aria-label="Virima home">
      <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="#07111F" />
        <path
          d="M5 16c3.2-5.2 7.2-7.4 11-7.4S23.8 10.8 27 16c-3.2 5.2-7.2 7.4-11 7.4S8.2 21.2 5 16z"
          fill="none"
          stroke="#8EEDC4"
          strokeWidth="1.6"
        />
        <circle cx="16" cy="16" r="3" fill="#8EEDC4" />
        <circle cx="16" cy="16" r="1.15" fill="#07111F" />
      </svg>
      <span className={cx("text-lg font-extrabold tracking-tight", tone === "light" ? "text-white" : "text-ink-950")}>
        Virima
      </span>
    </Link>
  );
}
