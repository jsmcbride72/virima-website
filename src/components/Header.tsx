import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation } from "react-router-dom";
import { LOGIN_URL, NAV, type NavItem } from "../data/nav";
import { cx } from "../lib/cx";
import { ChevronRight } from "./affordance";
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
    const scrollY = window.scrollY;
    const pathAtOpen = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    const body = document.body;
    const previous = {
      overflow: body.style.overflow,
      position: body.style.position,
      top: body.style.top,
      width: body.style.width,
    };
    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.width = "100%";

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
      body.style.overflow = previous.overflow;
      body.style.position = previous.position;
      body.style.top = previous.top;
      body.style.width = previous.width;
      const here = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      if (here === pathAtOpen) window.scrollTo(0, scrollY);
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

  const closeMenu = () => setOpen(false);

  const mobileNav =
    open && typeof document !== "undefined"
      ? createPortal(
          <>
            <div className="fixed inset-0 z-[100] bg-ink-950/40 xl:hidden" onClick={closeMenu} />
            <div
              id="mobile-nav"
              ref={panelRef}
              className="mobile-drawer fixed inset-x-0 top-16 bottom-0 z-[105] overflow-y-auto overscroll-contain border-t border-line bg-white px-4 pt-2 shadow-card xl:hidden"
            >
              <nav aria-label="Mobile" className="flex flex-col">
                {NAV.map((item) =>
                  item.children ? (
                    <MobileGroup
                      key={item.label}
                      item={item}
                      expanded={mobileGroup === item.label}
                      onToggle={() => setMobileGroup((current) => (current === item.label ? null : item.label))}
                      onNavigate={closeMenu}
                    />
                  ) : (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={closeMenu}
                      className="flex min-h-11 items-center border-b border-line py-3 text-base font-semibold text-ink-950"
                    >
                      {item.label}
                    </Link>
                  ),
                )}
                <a
                  href={LOGIN_URL}
                  onClick={closeMenu}
                  className="flex min-h-11 items-center border-b border-line py-3 text-base font-semibold text-ink-950"
                >
                  Log in
                </a>
                <Link to="/free-trial" onClick={closeMenu} className="btn-primary mt-3 mb-2 w-full">
                  See Your First Map
                  <ArrowIcon />
                </Link>
                <button type="button" className="btn-line mb-2 w-full" onClick={closeMenu}>
                  Close menu
                </button>
              </nav>
            </div>
          </>,
          document.body,
        )
      : null;

  return (
    <header
      className={cx(
        "sticky top-0 border-b border-line bg-white/95 backdrop-blur",
        open ? "z-[110]" : "z-50",
      )}
    >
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
          className="ml-auto inline-flex h-11 w-11 touch-manipulation items-center justify-center rounded-full border border-line xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>
      {mobileNav}
    </header>
  );
}

function MobileGroup({
  item,
  expanded,
  onToggle,
  onNavigate,
}: {
  item: NavItem;
  expanded: boolean;
  onToggle: () => void;
  onNavigate: () => void;
}) {
  const panelId = `mobile-sub-${item.label.toLowerCase().replace(/[^a-z]+/g, "-")}`;
  return (
    <div className="border-b border-line">
      <div className="flex items-stretch">
        <Link
          to={item.to}
          onClick={onNavigate}
          className="flex min-h-11 flex-1 items-center py-3 text-base font-semibold text-ink-950"
        >
          {item.label}
        </Link>
        <button
          type="button"
          className="inline-flex min-h-11 w-11 items-center justify-center text-ink-700"
          aria-expanded={expanded}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <Chevron className={cx("h-4 w-4 transition-transform", expanded && "rotate-180")} />
          <span className="sr-only">{expanded ? `Collapse ${item.label}` : `Expand ${item.label}`}</span>
        </button>
      </div>
      {expanded ? (
        <ul id={panelId} className="mb-2 space-y-0.5">
          {item.children?.map((child) => (
            <li key={child.to}>
              <Link
                to={child.to}
                onClick={onNavigate}
                className="flex min-h-11 items-center justify-between gap-3 rounded-lg px-3 py-2 text-base font-medium text-ink-700 hover:bg-paper"
              >
                {child.label}
                <ChevronRight className="h-4 w-4 shrink-0 text-ink-500" />
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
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
                className="flex items-center justify-between gap-2 rounded-xl px-3 py-2 hover:bg-paper"
                onClick={onClose}
              >
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-ink-950">{child.label}</span>
                  {child.note ? <span className="block text-xs leading-snug text-ink-500">{child.note}</span> : null}
                </span>
                <ChevronRight className="h-4 w-4 shrink-0 text-ink-500" />
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
