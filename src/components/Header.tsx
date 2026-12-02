import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { NAV } from "../content";
import { cx } from "../lib/cx";
import { ArrowIcon, CloseIcon, MenuIcon } from "./Icons";
import { Logo } from "./Logo";

export function Header() {
  const { pathname, hash } = useLocation();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const panel = panelRef.current;
    const first = panel?.querySelector<HTMLElement>("a, button");
    first?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !panel) return;
      const items = panel.querySelectorAll<HTMLElement>("a, button");
      if (!items.length) return;
      const firstItem = items[0];
      const lastItem = items[items.length - 1];
      if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault();
        lastItem.focus();
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault();
        firstItem.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1280px)");
    const onChange = () => {
      if (media.matches) setOpen(false);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
        <Logo />
        <nav className="ml-2 hidden items-center gap-1 xl:flex" aria-label="Primary">
          {NAV.map((item) => {
            const active = item.to === pathname;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cx(
                  "rounded-full px-2.5 py-1.5 text-sm font-medium",
                  active ? "bg-paper text-ink-950" : "text-ink-500 hover:text-ink-950",
                )}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="ml-auto hidden items-center gap-2 xl:flex">
          <Link to="/demo" className="whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold text-ink-700 hover:text-ink-950">
            Schedule demo
          </Link>
          <Link to="/free-trial" className="btn-primary whitespace-nowrap">
            See Your First Map in 60 Min
            <ArrowIcon />
          </Link>
        </div>
        <button
          ref={buttonRef}
          type="button"
          className="ml-auto inline-flex h-11 w-11 items-center justify-center rounded-full border border-line xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>
      {open ? (
        <>
          <div className="fixed inset-0 top-16 z-40 bg-ink-950/40 xl:hidden" onClick={() => setOpen(false)} />
          <div
            id="mobile-nav"
            ref={panelRef}
            className="fixed inset-x-0 top-16 z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-line bg-white px-4 py-2 shadow-card animate-rise xl:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {NAV.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="border-b border-line py-3 text-base font-semibold text-ink-950"
                >
                  {item.label}
                </Link>
              ))}
              <Link to="/maturity" className="border-b border-line py-3 text-base font-semibold text-ink-950">
                CMDB quick-check
              </Link>
              <Link to="/demo" className="border-b border-line py-3 text-base font-semibold text-ink-950">
                Schedule demo
              </Link>
              <Link to="/free-trial" className="btn-primary mt-3 mb-2 w-full">
                See Your First Map in 60 Min
                <ArrowIcon />
              </Link>
            </nav>
          </div>
        </>
      ) : null}
    </header>
  );
}
