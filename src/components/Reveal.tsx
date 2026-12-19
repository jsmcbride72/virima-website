import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export function RevealOnScroll() {
  const { pathname } = useLocation();

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      nodes.forEach((node) => node.classList.add("reveal-in"));
      return;
    }

    // Tall mobile sections (the integrations directory, the pricing matrix) are
    // larger than the viewport, so a 16% threshold never intersects. Phones
    // reveal as soon as the section enters. Desktop keeps the original threshold.
    const narrow = window.matchMedia("(max-width: 1023px)").matches;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("reveal-in");
          entry.target.classList.remove("reveal-wait");
          observer.unobserve(entry.target);
        }
      },
      narrow ? { threshold: 0, rootMargin: "0px" } : { threshold: 0.16, rootMargin: "0px 0px -6% 0px" },
    );

    for (const node of nodes) {
      const rect = node.getBoundingClientRect();
      const alreadyVisible = narrow
        ? rect.top < window.innerHeight && rect.bottom > 0
        : rect.top < window.innerHeight * 0.94 && rect.bottom > 0;
      if (alreadyVisible) node.classList.add("reveal-in");
      else {
        node.classList.add("reveal-wait");
        observer.observe(node);
      }
    }

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
