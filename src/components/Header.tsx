import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { LOGIN_URL, NAV, type NavItem } from "../data/nav";
import { cx } from "../lib/cx";
import { ArrowIcon, CloseIcon, MenuIcon } from "./Icons";
import { Logo } from "./Logo";

function Chevron({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" className={className} aria-hidden="true">
      <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function Header() {
  const { pathname, hash } = useLocation();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
    setMenu(null);
    setMobileGroup(null);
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
    if (!menu) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenu(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menu]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-4">
        <Logo />
        <nav className="ml-3 hidden items-center gap-0.5 xl:flex" aria-label="Primary">
          {NAV.map((item) => (
            <DesktopItem
              key={item.label}
              item={item}
              pathname={pathname}
              open={menu === item.label}
              align={item.label === "Resources" || item.label === "Company" ? "right" : "left"}
              onOpen={() => setMenu(item.label)}
              onClose={() => setMenu(null)}
              onToggle={() => setMenu((current) => (current === item.label ? null : item.label))}
            />
          ))}
        </nav>
        <div className="ml-auto hidden items-center gap-1 xl:flex">
          <a
            href={LOGIN_URL}
            className="whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold text-ink-700 hover:text-ink-950"
          >
            Log in
          </a>
          <Link to="/free-trial" className="btn-primary whitespace-nowrap">
            See Your First Map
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
            className="fixed inset-x-0 top-16 bottom-0 z-50 overflow-y-auto border-b border-line bg-white px-4 py-2 shadow-card animate-rise xl:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {NAV.map((item) =>
                item.children ? (
                  <div key={item.label} className="border-b border-line">
                    <button
                      type="button"
                      className="flex w-full items-center justify-between py-3 text-left text-base font-semibold text-ink-950"
                      aria-expanded={mobileGroup === item.label}
                      onClick={() => setMobileGroup((current) => (current === item.label ? null : item.label))}
                    >
                      {item.label}
                      <Chevron className={cx("h-4 w-4 transition-transform", mobileGroup === item.label && "rotate-180")} />
                    </button>
                    {mobileGroup === item.label ? (
                      <ul className="mb-3 space-y-1">
                        {item.children.map((child) => (
                          <li key={child.to}>
                            <Link to={child.to} className="block rounded-lg px-2 py-2 text-sm font-medium text-ink-700 hover:bg-paper">
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                ) : (
                  <Link key={item.to} to={item.to} className="block border-b border-line py-3 text-base font-semibold text-ink-950">
                    {item.label}
                  </Link>
                ),
              )}
              <a href={LOGIN_URL} className="block border-b border-line py-3 text-base font-semibold text-ink-950">
                Log in
              </a>
              <Link to="/free-trial" className="btn-primary mt-3 mb-2 w-full">
                See Your First Map
                <ArrowIcon />
              </Link>
            </nav>
          </div>
        </>
      ) : null}
    </header>
  );
}

function DesktopItem({
  item,
  pathname,
  open,
  align,
  onOpen,
  onClose,
  onToggle,
}: {
  item: NavItem;
  pathname: string;
  open: boolean;
  align: "left" | "right";
  onOpen: () => void;
  onClose: () => void;
  onToggle: () => void;
}) {
  const active = item.to === pathname || pathname.startsWith(`${item.to}/`);
  if (!item.children) {
    return (
      <Link
        to={item.to}
        className={cx(
          "rounded-full px-2.5 py-1.5 text-[13px] font-semibold",
          active ? "bg-paper text-ink-950" : "text-ink-700 hover:text-ink-950",
        )}
        aria-current={item.to === pathname ? "page" : undefined}
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div className="relative" onMouseEnter={onOpen} onMouseLeave={onClose}>
      <button
        type="button"
        className={cx(
          "inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[13px] font-semibold",
          active || open ? "bg-paper text-ink-950" : "text-ink-700 hover:text-ink-950",
        )}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={onToggle}
      >
        {item.label}
        <Chevron />
      </button>
      {open ? (
        <div className={cx("absolute top-full z-50 pt-2", align === "right" ? "right-0" : "left-0")}>
          <div className="w-64 rounded-2xl border border-line bg-white p-1.5 shadow-card">
            {item.children.map((child) => (
              <Link
                key={child.to}
                to={child.to}
                className="block rounded-xl px-3 py-2 hover:bg-paper"
                onClick={onClose}
              >
                <span className="block text-sm font-semibold text-ink-950">{child.label}</span>
                {child.note ? <span className="block text-xs text-ink-500">{child.note}</span> : null}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
