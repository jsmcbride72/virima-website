import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { cx } from "../lib/cx";
import { useMedia } from "../lib/useMedia";
import { VIVID_EDGE_PATHS } from "./vividServiceMapPaths";

const SRC = "/images/platform/vivid-service-map-source.png";
const VIEW = { w: 2565, h: 1283 } as const;
const ALT =
  "ViVID service map of Lending, with Commercial Lending, Consumer Lending, CreditQuest, LaserPro, eps-d02, SQL Server, EPIC, SAP, Citrix, web servers, and the Fairfax switch.";

type Point = readonly [number, number];

function pathLength(points: readonly Point[]) {
  let length = 0;
  for (let index = 1; index < points.length; index += 1) {
    const [x1, y1] = points[index - 1];
    const [x2, y2] = points[index];
    length += Math.hypot(x2 - x1, y2 - y1);
  }
  return length;
}

function pointOnPath(points: readonly Point[], t: number) {
  const total = pathLength(points);
  if (total === 0) return { x: points[0][0], y: points[0][1] };
  let remaining = total * t;
  for (let index = 1; index < points.length; index += 1) {
    const [x1, y1] = points[index - 1];
    const [x2, y2] = points[index];
    const segment = Math.hypot(x2 - x1, y2 - y1);
    if (remaining <= segment || index === points.length - 1) {
      const u = segment === 0 ? 0 : remaining / segment;
      return { x: x1 + (x2 - x1) * u, y: y1 + (y2 - y1) * u };
    }
    remaining -= segment;
  }
  const last = points[points.length - 1];
  return { x: last[0], y: last[1] };
}

export function VividServiceMap({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className={cx("vivid-platform-shell vivid-keep-light", className)}>
        <button type="button" className="vivid-platform-open" onClick={() => setOpen(true)} aria-label="Enlarge ViVID service map">
          <MapCanvas animate />
        </button>
      </div>
      {open ? createPortal(<MapLightbox onClose={() => setOpen(false)} />, document.body) : null}
    </>
  );
}

function MapLightbox({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-[#07111F]/55 p-3 sm:p-6">
      <button type="button" className="absolute inset-0" aria-label="Close enlarged service map" onClick={onClose} />
      <div className="vivid-platform-shell vivid-platform-lightbox vivid-keep-light relative z-10 max-h-[92vh] w-full max-w-[96rem] overflow-auto">
        <div className="flex items-center justify-between border-b border-[#E5E5E5] px-4 py-2">
          <p className="text-sm font-semibold text-[#0A0A0A]">ViVID™ service map</p>
          <button type="button" className="vivid-expand-btn" onClick={onClose}>
            Close
          </button>
        </div>
        <MapCanvas animate={false} />
      </div>
    </div>
  );
}

function MapCanvas({ animate }: { animate: boolean }) {
  const reduceMotion = useMedia("(prefers-reduced-motion: reduce)");
  const play = animate && !reduceMotion;
  const packetRefs = useRef<(SVGCircleElement | null)[]>([]);

  useEffect(() => {
    if (!play) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const elapsed = now - start;
      VIVID_EDGE_PATHS.forEach((points, index) => {
        const node = packetRefs.current[index];
        if (!node) return;
        const delay = 1200 + index * 40;
        if (elapsed < delay) {
          node.setAttribute("opacity", "0");
          return;
        }
        const t = ((elapsed - delay) / 3200 + index * 0.07) % 1;
        const point = pointOnPath(points.points, t);
        node.setAttribute("cx", String(point.x));
        node.setAttribute("cy", String(point.y));
        node.setAttribute("opacity", "0.92");
      });
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [play]);

  return (
    <div className="vivid-platform-stage">
      <img
        src={SRC}
        alt={ALT}
        width={VIEW.w}
        height={VIEW.h}
        className={cx("vivid-platform-img", play && "vivid-platform-reveal")}
        decoding="async"
      />
      {play ? (
        <svg viewBox={`0 0 ${VIEW.w} ${VIEW.h}`} className="vivid-platform-flow" aria-hidden="true">
          {VIVID_EDGE_PATHS.map((points, index) => (
            <circle
              key={index}
              ref={(node) => {
                packetRefs.current[index] = node;
              }}
              r={4.2}
              fill={points.color}
              opacity={0}
            />
          ))}
        </svg>
      ) : null}
    </div>
  );
}
