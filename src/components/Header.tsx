import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useLocation } from "react-router-dom";
import { DEMO_URL } from "../data/live";
import { LOGIN_URL, NAV, PARTNER_PORTAL_URL, SUPPORT_URL, type NavItem, type NavLink } from "../data/nav";
import { cx } from "../lib/cx";
import { ChevronRight } from "./affordance";
import { ArrowIcon, CloseIcon, MenuIcon } from "./Icons";
import { VirimaIcon } from "./icons";
import { BusinessProBanner } from "./BusinessProBanner";
import { Logo } from "./Logo";
import { SiteLink } from "./SiteLink";
import { ThemeToggle } from "./theme";

function Chevron({ className = "h-3 w-3" }: { className?: string }) {
  return <VirimaIcon name="chevron-down" size="sm" className={className} />;
}

function pathActive(to: string | undefined, pathname: string) {
  if (!to) return false;
  const path = to.split("#")[0];
  return pathname === path || (path !== "/" && pathname.startsWith(`${path}/`));
}

function itemActive(item: NavItem, pathname: string) {
  return pathActive(item.to, pathname) || (item.children?.some((child) => pathActive(child.to, pathname)) ?? false);
}

function navKey(item: NavLink) {
  return item.to ?? item.href ?? item.label;
}

const UTILITY = [
  { href: LOGIN_URL, label: "Customer Sign-In" },
  { href: PARTNER_PORTAL_URL, label: "Partner Portal" },
  { href: SUPPORT_URL, label: "Support" },
] as const;

export function Header() {
  const { pathname, hash } = useLocation();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const [headerH, setHeaderH] = useState(64);
  const headerRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
    setMenu(null);
    setMobileGroup(null);
  }, [pathname, hash]);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const measure = () => {
      const height = el.getBoundingClientRect().height;
      setHeaderH(height);
      document.documentElement.style.setProperty("--site-header", `${height}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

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
  const dismissMenu = () => {
    setOpen(false);
    buttonRef.current?.focus();
  };

  const mobileNav =
    open && typeof document !== "undefined"
      ? createPortal(
          <>
            <div className="fixed inset-0 z-[100] bg-ink-950/40 xl:hidden" onClick={dismissMenu} />
            <div
              id="mobile-nav"
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              style={{ top: headerH }}
              className="mobile-drawer fixed inset-x-0 bottom-0 z-[105] overflow-y-auto overscroll-contain border-t border-line bg-white px-4 pt-2 shadow-card xl:hidden"
            >
              <nav aria-label="Mobile" className="flex flex-col">
                <div className="border-b border-line py-3">
                  <ThemeToggle full />
                </div>
                {NAV.map((item) =>
                  item.children ? (
                    <MobileGroup
                      key={item.label}
                      item={item}
                      pathname={pathname}
                      expanded={mobileGroup === item.label}
                      onToggle={() => setMobileGroup((current) => (current === item.label ? null : item.label))}
                      onNavigate={closeMenu}
                    />
                  ) : (
                    <SiteLink
                      key={item.label}
                      to={item.to}
                      href={item.href}
                      onClick={closeMenu}
                      ariaCurrent={pathActive(item.to, pathname) ? "page" : undefined}
                      className="flex min-h-11 items-center border-b border-line py-3 text-base font-semibold text-ink-950"
                    >
                      {item.label}
                    </SiteLink>
                  ),
                )}
                {UTILITY.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMenu}
                    className="flex min-h-11 items-center border-b border-line py-3 text-base font-semibold text-ink-950"
                  >
                    {item.label}
                  </a>
                ))}
                <SiteLink href={DEMO_URL} onClick={closeMenu} className="btn-primary mt-3 mb-2 w-full">
                  Schedule Demo
                  <ArrowIcon />
                </SiteLink>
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
      ref={headerRef}
      className={cx("sticky top-0 border-b border-line bg-white/95 backdrop-blur", open ? "z-[110]" : "z-50")}
    >
      <BusinessProBanner />
      <div className="hidden border-b border-line xl:block">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-end gap-4 px-4">
          {UTILITY.map((item) => (
            <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer" className="nav-link text-sm font-semibold text-ink-700 hover:text-ink-950">
              {item.label}
            </a>
          ))}
          <ThemeToggle />
        </div>
      </div>
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-4">
        <Logo />
        <nav className="ml-3 hidden items-center gap-0.5 xl:flex" aria-label="Primary">
          {NAV.map((item) => (
            <DesktopItem
              key={item.label}
              item={item}
              pathname={pathname}
              open={menu === item.label}
              align={item.label === "Resources" || item.label === "Company" || item.label === "Partners" ? "right" : "left"}
              onOpen={() => setMenu(item.label)}
              onClose={() => setMenu(null)}
              onToggle={() => setMenu((current) => (current === item.label ? null : item.label))}
            />
          ))}
        </nav>
        <div className="ml-auto hidden items-center gap-1 xl:flex">
          <SiteLink href={DEMO_URL} className="btn-primary whitespace-nowrap">
            Schedule Demo
            <ArrowIcon />
          </SiteLink>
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
  pathname,
  expanded,
  onToggle,
  onNavigate,
}: {
  item: NavItem;
  pathname: string;
  expanded: boolean;
  onToggle: () => void;
  onNavigate: () => void;
}) {
  const panelId = `mobile-sub-${item.label.toLowerCase().replace(/[^a-z]+/g, "-")}`;
  return (
    <div className="border-b border-line">
      <div className="flex items-stretch">
        <SiteLink
          to={item.to}
          href={item.href}
          onClick={onNavigate}
          ariaCurrent={pathActive(item.to, pathname) ? "page" : undefined}
          className="flex min-h-11 flex-1 items-center py-3 text-base font-semibold text-ink-950"
        >
          {item.label}
        </SiteLink>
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
        <ul id={panelId} className="nav-panel mb-2 space-y-0.5">
          {item.children?.map((child) => (
            <li key={navKey(child)}>
              {child.dividerBefore ? <div className="my-1 border-t border-line" role="separator" /> : null}
              <SiteLink
                to={child.to}
                href={child.href}
                onClick={onNavigate}
                className="nav-drop flex min-h-11 items-center justify-between gap-3 rounded-lg px-3 py-2 text-base font-medium text-ink-700 hover:bg-paper"
              >
                <span className="inline-flex min-w-0 items-center gap-2.5">
                  {child.icon ? <VirimaIcon name={child.icon} size="sm" className="text-ink-500" /> : null}
                  {child.label}
                </span>
                <ChevronRight className="h-4 w-4 shrink-0 text-ink-500" />
              </SiteLink>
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
  const active = itemActive(item, pathname);
  if (!item.children) {
    return (
      <SiteLink
        to={item.to}
        href={item.href}
        className={cx(
          "nav-link rounded-full px-2.5 py-1.5 text-[13px] font-semibold",
          active ? "bg-paper text-ink-950" : "text-ink-700 hover:text-ink-950",
        )}
        ariaCurrent={pathActive(item.to, pathname) ? "page" : undefined}
      >
        {item.label}
      </SiteLink>
    );
  }

  return (
    <div className="relative" onMouseEnter={onOpen} onMouseLeave={onClose}>
      <button
        type="button"
        className={cx(
          "nav-link inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[13px] font-semibold",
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
          <div className="nav-panel nav-panel-desktop w-80 rounded-2xl border border-line bg-white p-1.5 shadow-card">
            {item.children.map((child) => (
              <div key={navKey(child)}>
                {child.dividerBefore ? <div className="my-1 border-t border-line" role="separator" /> : null}
              <SiteLink
                to={child.to}
                href={child.href}
                className="nav-drop flex items-center justify-between gap-2 rounded-xl px-3 py-2 hover:bg-paper"
                onClick={onClose}
              >
                <span className="flex min-w-0 items-start gap-2.5">
                  {child.icon ? <VirimaIcon name={child.icon} size="sm" className="mt-0.5 text-ink-500" /> : null}
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-ink-950">{child.label}</span>
                    {child.note ? <span className="block text-xs leading-snug text-ink-500">{child.note}</span> : null}
                  </span>
                </span>
                <ChevronRight className="h-4 w-4 shrink-0 text-ink-500" />
              </SiteLink>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
