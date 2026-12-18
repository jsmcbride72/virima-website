import type { MouseEventHandler, ReactNode } from "react";
import { Link } from "react-router-dom";

export function SiteLink({
  to,
  href,
  className,
  children,
  onClick,
  ariaCurrent,
}: {
  to?: string;
  href?: string;
  className?: string;
  children: ReactNode;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  ariaCurrent?: "page";
}) {
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <Link to={to ?? "/"} className={className} onClick={onClick} aria-current={ariaCurrent}>
      {children}
    </Link>
  );
}
