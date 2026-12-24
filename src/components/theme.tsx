import { createContext, useContext, useState, type ReactNode } from "react";
import { cx } from "../lib/cx";
import { VirimaIcon } from "./icons";

export const THEME_KEY = "virima-theme";

export type Theme = "light" | "dark";

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  if (theme === "dark") {
    root.setAttribute("data-theme", "dark");
    root.classList.add("dark");
  } else {
    root.removeAttribute("data-theme");
    root.classList.remove("dark");
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "dark" ? "#07111C" : "#ffffff");
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* storage can be blocked */
  }
}

function readTheme(): Theme {
  if (typeof document !== "undefined" && document.documentElement.getAttribute("data-theme") === "dark") {
    return "dark";
  }
  return "light";
}

const ThemeContext = createContext<{ theme: Theme; toggleTheme: () => void }>({
  theme: "light",
  toggleTheme: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(readTheme);

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    applyTheme(next);
    setTheme(next);
  };

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}

export function ThemeToggle({ className, full = false }: { className?: string; full?: boolean }) {
  const { theme, toggleTheme } = useTheme();
  const dark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-pressed={dark}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className={cx(
        "theme-toggle inline-flex min-h-9 items-center justify-center gap-1.5 rounded-full border border-line bg-white px-3 text-sm font-semibold text-ink-700 shadow-sm",
        full && "min-h-11 w-full",
        className,
      )}
    >
      <VirimaIcon name={dark ? "sun" : "moon"} size="sm" />
      <span>{dark ? "Light" : "Dark"}</span>
    </button>
  );
}
