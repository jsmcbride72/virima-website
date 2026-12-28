import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";
import { cx } from "../lib/cx";
import { useMedia } from "../lib/useMedia";
import {
  LAID_EDGES,
  MAP_ARIA,
  NODE_INDEX,
  NODE_MAP,
  NODE_SIZE,
  NODES,
  RELS,
  STATUSES,
  VIEW,
  displayLabel,
  edgeKey,
  neighborsOf,
  nodeHasStatus,
  nodeKind,
  pointOnEdge,
  relatedToFilter,
  type CiNode,
  type RelType,
  type StatusKind,
} from "./consumerLending/data";
import { InspectorGlyph, LegendStatusIcon, NodeGlyph, StatusGlyph, VirimaEye } from "./consumerLending/icons";

type Filter = { kind: "status"; id: StatusKind } | { kind: "rel"; id: RelType } | null;
type Transform = { x: number; y: number; k: number };

export function ConsumerLendingMap({
  className,
  onExpandedChange,
}: {
  className?: string;
  onExpandedChange?: (expanded: boolean) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const expandBtnRef = useRef<HTMLButtonElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [origin, setOrigin] = useState<DOMRect | null>(null);

  const open = useCallback(() => {
    const rect = cardRef.current?.getBoundingClientRect() ?? null;
    setOrigin(rect);
    setExpanded(true);
    onExpandedChange?.(true);
  }, [onExpandedChange]);

  const close = useCallback(() => {
    setExpanded(false);
    onExpandedChange?.(false);
    window.setTimeout(() => expandBtnRef.current?.focus(), 0);
  }, [onExpandedChange]);

  return (
    <>
      <div ref={cardRef} className={cx("vivid-keep-light flex h-full flex-col overflow-hidden", className)}>
        <MapChrome expanded={false} onExpand={open} expandBtnRef={expandBtnRef} />
        <div
          className="vivid-home-stage relative cursor-zoom-in overflow-hidden"
          onClick={open}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              open();
            }
          }}
          role="button"
          tabIndex={0}
          aria-label="Expand Consumer Lending service map"
        >
          <MapCanvas interactive={false} playIntro />
        </div>
        <IconsLegend />
        <RelLegend />
      </div>
      {expanded ? createPortal(<ExpandedMap origin={origin} onClose={close} />, document.body) : null}
    </>
  );
}

function MapChrome({
  expanded,
  onExpand,
  onClose,
  expandBtnRef,
}: {
  expanded: boolean;
  onExpand?: () => void;
  onClose?: () => void;
  expandBtnRef?: RefObject<HTMLButtonElement>;
}) {
  return (
    <div className="vivid-card-hd">
      <span className="vivid-pw" aria-hidden="true">
        <span className="vivid-pd" />
        <span className="vivid-pr" />
      </span>
      <span className="vivid-ctitle">ViVID™ service map</span>
      <span className="vivid-csub">· Consumer Lending</span>
      <span className="vivid-ccount">
        <span className="vivid-cnum">74</span> CIs mapped
      </span>
      {expanded ? (
        <button type="button" className="vivid-expand-btn" onClick={onClose}>
          Close
        </button>
      ) : (
        <button ref={expandBtnRef} type="button" className="vivid-expand-btn" onClick={onExpand}>
          Expand
        </button>
      )}
    </div>
  );
}

function ExpandedMap({ origin, onClose }: { origin: DOMRect | null; onClose: () => void }) {
  const reduceMotion = useMedia("(prefers-reduced-motion: reduce)");
  const narrow = useMedia("(max-width: 767px)");
  const panelRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const [ready, setReady] = useState(reduceMotion);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>(null);
  const [transform, setTransform] = useState<Transform>({ x: 0, y: 0, k: 1 });
  const drag = useRef<{ x: number; y: number; tx: number; ty: number; pointerId: number; panning: boolean } | null>(null);
  const panned = useRef(false);

  const target = useMemo(() => expandedRect(narrow), [narrow]);
  const start = origin ?? target;
  const selected = selectedId ? NODE_MAP[selectedId] : null;
  const highlight = filter ? relatedToFilter(filter) : selectedId ? pathHighlight(selectedId) : null;

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setReady(true));
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();
    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
      if (event.key === "Tab" && panelRef.current) trapFocus(event, panelRef.current);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  function zoomBy(delta: number) {
    setTransform((current) => ({
      ...current,
      k: Math.min(3.2, Math.max(0.65, Number((current.k + delta).toFixed(2)))),
    }));
  }

  function fit() {
    setTransform({ x: 0, y: 0, k: 1 });
  }

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      zoomBy(event.deltaY > 0 ? -0.12 : 0.12);
    };
    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, []);

  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    panned.current = false;
    drag.current = {
      x: event.clientX,
      y: event.clientY,
      tx: transform.x,
      ty: transform.y,
      pointerId: event.pointerId,
      panning: false,
    };
  }

  function onPointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const currentDrag = drag.current;
    if (!currentDrag) return;
    const dx = event.clientX - currentDrag.x;
    const dy = event.clientY - currentDrag.y;
    if (!currentDrag.panning && Math.hypot(dx, dy) < 6) return;
    if (!currentDrag.panning) {
      currentDrag.panning = true;
      panned.current = true;
      event.currentTarget.setPointerCapture(currentDrag.pointerId);
    }
    setTransform((current) => ({
      ...current,
      x: currentDrag.tx + dx,
      y: currentDrag.ty + dy,
    }));
  }

  function onPointerUp() {
    drag.current = null;
  }

  const box = ready ? target : start;

  return (
    <div
      className="fixed inset-0 z-[120]"
      onTouchStart={(event) => event.stopPropagation()}
      onTouchMove={(event) => event.stopPropagation()}
      onTouchEnd={(event) => event.stopPropagation()}
      onTouchCancel={(event) => event.stopPropagation()}
    >
      <button type="button" aria-label="Close expanded service map" className="absolute inset-0 bg-[#07111F]/50" onClick={onClose} />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="vivid-expanded absolute flex flex-col overflow-hidden"
        style={{
          top: box.top,
          left: box.left,
          width: box.width,
          height: box.height,
          transition: reduceMotion
            ? "none"
            : "top 420ms cubic-bezier(0.22, 1, 0.36, 1), left 420ms cubic-bezier(0.22, 1, 0.36, 1), width 420ms cubic-bezier(0.22, 1, 0.36, 1), height 420ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <div className="vivid-expanded-hd">
          <p id={titleId} className="vivid-expanded-title">
            <span className="vivid-pw" aria-hidden="true">
              <span className="vivid-pd" />
              <span className="vivid-pr" />
            </span>
            ViVID™ service map
            <span className="vivid-csub">· Consumer Lending</span>
            <span className="vivid-ccount">
              <span className="vivid-cnum">74</span> CIs mapped
            </span>
          </p>
          <div className="vivid-expanded-tools">
            <button type="button" className="vivid-tool-btn" aria-label="Zoom out" onClick={() => zoomBy(-0.2)}>
              −
            </button>
            <button type="button" className="vivid-tool-btn" aria-label="Zoom in" onClick={() => zoomBy(0.2)}>
              +
            </button>
            <button type="button" className="vivid-tool-btn vivid-tool-fit" aria-label="Fit map" onClick={fit}>
              Fit
            </button>
            {filter ? (
              <button type="button" className="vivid-tool-btn vivid-tool-fit" onClick={() => setFilter(null)}>
                Reset filter
              </button>
            ) : null}
            <button ref={closeBtnRef} type="button" className="vivid-expand-btn" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
        <div className="vivid-expanded-body">
          <div
            ref={stageRef}
            className="vivid-expanded-stage"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onClickCapture={(event) => {
              if (!panned.current) return;
              event.preventDefault();
              event.stopPropagation();
              panned.current = false;
            }}
          >
            <div
              className="absolute inset-0 origin-center"
              style={{ transform: `translate(${transform.x}px, ${transform.y}px) scale(${transform.k})` }}
            >
              <MapCanvas
                interactive
                playIntro={false}
                selectedId={selectedId}
                highlight={highlight}
                filter={filter}
                onSelect={setSelectedId}
              />
            </div>
          </div>
          {selected ? (
            <Inspector
              node={selected}
              onClose={() => setSelectedId(null)}
              onSelect={setSelectedId}
            />
          ) : (
            <p className="vivid-inspect-hint">Select a CI to inspect its type, ViVID overlays, and direct relationships.</p>
          )}
        </div>
        <IconsLegend
          filter={filter}
          onFilter={(next) => setFilter((current) => (sameFilter(current, next) ? null : next))}
        />
        <RelLegend
          filter={filter}
          onFilter={(next) => setFilter((current) => (sameFilter(current, next) ? null : next))}
        />
      </div>
    </div>
  );
}

function MapCanvas({
  interactive,
  playIntro,
  selectedId,
  highlight,
  filter,
  onSelect,
}: {
  interactive: boolean;
  playIntro: boolean;
  selectedId?: string | null;
  highlight?: { nodes: Set<string>; edges: Set<string> } | null;
  filter?: Filter;
  onSelect?: (id: string) => void;
}) {
  const reduceMotion = useMedia("(prefers-reduced-motion: reduce)");
  const uid = useId().replace(/:/g, "");
  const wrapRef = useRef<HTMLDivElement>(null);
  const packetRefs = useRef<(SVGCircleElement | null)[]>([]);
  const hotRef = useRef<SVGCircleElement | null>(null);
  const animate = playIntro && !reduceMotion;

  usePacketAnimation({
    wrapRef,
    packetRefs,
    hotRef,
    enabled: !reduceMotion,
  });

  return (
    <div ref={wrapRef} className="vivid-map-wrap">
      <svg
        viewBox={`0 0 ${VIEW.w} ${VIEW.h}`}
        className="vivid-map-svg"
        preserveAspectRatio="xMidYMid meet"
        role={interactive ? "group" : "img"}
        aria-label={MAP_ARIA}
      >
        <defs>
          <radialGradient id={`${uid}-bg`} cx="62%" cy="20%" r="80%">
            <stop offset="0%" stopColor="#F7FAFF" />
            <stop offset="100%" stopColor="#FFFFFF" />
          </radialGradient>
        </defs>
        <rect x={0} y={0} width={VIEW.w} height={VIEW.h} fill={`url(#${uid}-bg)`} />
        {LAID_EDGES.map((edge) => {
          const key = edgeKey(edge);
          const dim = Boolean(highlight && !highlight.edges.has(key));
          return (
            <path
              key={`p-${key}`}
              d={edge.d}
              fill="none"
              stroke={edge.color}
              strokeWidth={2.4}
              strokeLinecap="round"
              pathLength={100}
              opacity={dim ? 0.16 : 1}
              className={animate ? "vivid-draw" : undefined}
              style={animate ? { animationDelay: `${(0.25 + 0.025 * edge.index).toFixed(3)}s` } : undefined}
            />
          );
        })}
        {LAID_EDGES.map((edge) => {
          const key = edgeKey(edge);
          const dim = Boolean(highlight && !highlight.edges.has(key));
          return (
            <g
              key={`a-${key}`}
              transform={`translate(${edge.end.x},${edge.end.y}) rotate(${edge.ang})`}
              opacity={dim ? 0.16 : 1}
              className={animate ? "vivid-fade" : undefined}
              style={animate ? { animationDelay: `${(0.9 + 0.025 * edge.index).toFixed(3)}s` } : undefined}
            >
              <path d="M0 0 L-9 -5 L-9 5 Z" fill={edge.color} />
            </g>
          );
        })}
        {LAID_EDGES.filter((edge) => edge.label).map((edge) => (
          <text
            key={`l-${edgeKey(edge)}`}
            x={edge.mid.x}
            y={edge.mid.y - 6}
            textAnchor="middle"
            fontSize={13}
            fontWeight={600}
            fill="#8A6D2F"
            fontFamily="inherit"
          >
            {edge.label}
          </text>
        ))}
        <g>
          {LAID_EDGES.map((edge, index) => (
            <circle
              key={`k-${edgeKey(edge)}`}
              ref={(node) => {
                packetRefs.current[index] = node;
              }}
              r={3.6}
              fill={edge.color}
              opacity={0}
            />
          ))}
        </g>
        {NODES.map((node, index) => {
          const size = NODE_SIZE[node.t] || 24;
          const dim = Boolean(highlight && !highlight.nodes.has(node.id));
          const active = node.id === selectedId;
          const statusMatch = filter?.kind === "status" ? nodeHasStatus(node, filter.id) : true;
          return (
            <g
              key={node.id}
              opacity={dim ? 0.2 : 1}
              className={cx(animate && "vivid-node-in", interactive && "vivid-node-hit")}
              style={
                animate
                  ? { transformOrigin: `${node.x}px ${node.y}px`, animationDelay: `${(0.035 * index).toFixed(3)}s` }
                  : undefined
              }
              onClick={
                interactive
                  ? (event) => {
                      event.stopPropagation();
                      onSelect?.(node.id);
                    }
                  : undefined
              }
            >
              {node.hot ? (
                <circle
                  ref={hotRef}
                  cx={node.x}
                  cy={node.y}
                  r={40}
                  fill="none"
                  stroke="#E23B2E"
                  strokeWidth={1.6}
                  opacity={0.22}
                />
              ) : null}
              {node.t === "more" ? (
                <circle cx={node.x} cy={node.y} r={size + 8} fill="none" stroke="#A3A3A3" strokeWidth={1.5} strokeDasharray="4 4" />
              ) : null}
              {active ? <circle cx={node.x} cy={node.y} r={size + 10} fill="none" stroke="#2563EB" strokeWidth={2} /> : null}
              {filter?.kind === "status" && statusMatch ? (
                <circle cx={node.x} cy={node.y} r={size + 8} fill="none" stroke="#2563EB" strokeWidth={1.6} opacity={0.7} />
              ) : null}
              <g transform={`translate(${node.x},${node.y})`}>
                <NodeGlyph type={node.t} />
              </g>
              {node.t === "more" ? (
                <text x={node.x + size + 14} y={node.y + 5} fontSize={16} fontWeight={700} fill="#2456A6" fontFamily="inherit">
                  +2
                </text>
              ) : null}
              {node.badges?.map((badge, badgeIndex) => (
                <g key={badge} transform={`translate(${node.x + size + 7 + 21 * badgeIndex},${node.y - size + 8})`}>
                  <StatusGlyph kind={badge} />
                </g>
              ))}
              {node.t !== "more" ? (
                <text
                  x={node.x}
                  y={node.y + size + 19}
                  textAnchor="middle"
                  fontSize={13.5}
                  fontWeight={600}
                  fill="#3F3F46"
                  fontFamily="inherit"
                >
                  {displayLabel(node)}
                </text>
              ) : null}
              {interactive ? (
                <circle cx={node.x} cy={node.y} r={Math.max(28, size + 10)} fill="transparent" />
              ) : null}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function usePacketAnimation({
  wrapRef,
  packetRefs,
  hotRef,
  enabled,
}: {
  wrapRef: RefObject<HTMLDivElement>;
  packetRefs: RefObject<(SVGCircleElement | null)[]>;
  hotRef: RefObject<SVGCircleElement | null>;
  enabled: boolean;
}) {
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    let raf = 0;
    let last: number | null = null;
    let t = 0;
    let visible = true;
    let running = false;

    const hidePackets = () => {
      packetRefs.current?.forEach((packet) => packet?.setAttribute("opacity", "0"));
    };

    const tick = () => {
      const fade = Math.min(1, Math.max(0, t - 1.2));
      LAID_EDGES.forEach((edge, index) => {
        const packet = packetRefs.current?.[index];
        if (!packet) return;
        const r = (t * (0.22 + (edge.index % 5) * 0.04) + 0.13 * edge.index) % 1;
        const point = pointOnEdge(edge, r);
        const pulse = Math.sin(r * Math.PI);
        packet.setAttribute("cx", point.x.toFixed(1));
        packet.setAttribute("cy", point.y.toFixed(1));
        packet.setAttribute("opacity", (fade * (0.3 + 0.7 * pulse)).toFixed(3));
      });
      const hot = hotRef.current;
      if (hot) {
        const hotIndex = NODE_INDEX.sql ?? 0;
        const v = 1 + 0.5 * (0.5 + 0.5 * Math.sin(2 * t + hotIndex));
        const half = NODE_SIZE.ci;
        hot.setAttribute("r", (half + 4 + 9 * v).toFixed(1));
        hot.setAttribute("opacity", Math.max(0, 0.45 - 0.24 * v).toFixed(3));
      }
    };

    const loop = (now: number) => {
      if (last === null) last = now;
      const delta = now - last;
      if (delta >= 45) {
        last = now;
        t += Math.min(delta, 100) / 1000;
        tick();
      }
      raf = window.requestAnimationFrame(loop);
    };

    const play = () => {
      if (running || !enabled) return;
      running = true;
      last = null;
      raf = window.requestAnimationFrame(loop);
    };

    const pause = () => {
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0;
      running = false;
    };

    const sync = () => {
      if (visible && enabled) play();
      else {
        pause();
        if (!enabled) hidePackets();
      }
    };

    const observer =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries) => {
              visible = entries[entries.length - 1]?.isIntersecting ?? true;
              sync();
            },
            { rootMargin: "50px" },
          )
        : null;
    observer?.observe(wrap);
    if (!observer) visible = true;
    sync();

    return () => {
      pause();
      observer?.disconnect();
    };
  }, [enabled, hotRef, packetRefs, wrapRef]);
}

function IconsLegend({
  filter,
  onFilter,
}: {
  filter?: Filter;
  onFilter?: (filter: Exclude<Filter, null>) => void;
}) {
  const gradientId = useId().replace(/:/g, "");
  return (
    <div className="vivid-icons" role="group" aria-label="ViVID Icons">
      <div className="vivid-ih" aria-hidden="true">
        <VirimaEye className="vivid-eye" gradientId={`vivid-eye-${gradientId}`} />
        <span className="vivid-brand">
          ViVID<sup>™</sup>
        </span>
        Icons
      </div>
      <ul className="vivid-il">
        {STATUSES.map((item) => {
          const on = filter?.kind === "status" && filter.id === item.id;
          const content = (
            <>
              <LegendStatusIcon kind={item.id} />
              {item.label}
            </>
          );
          if (!onFilter) {
            return <li key={item.id}>{content}</li>;
          }
          return (
            <li key={item.id}>
              <button
                type="button"
                aria-pressed={on}
                className={cx("vivid-filter-btn", on && "is-on")}
                onClick={() => onFilter({ kind: "status", id: item.id })}
              >
                {content}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function RelLegend({
  filter,
  onFilter,
}: {
  filter?: Filter;
  onFilter?: (filter: Exclude<Filter, null>) => void;
}) {
  return (
    <div className="vivid-leg" role="group" aria-label="Relationship colours">
      {RELS.map((item) => {
        const on = filter?.kind === "rel" && filter.id === item.id;
        const swatch = <span className="vivid-ll" style={{ background: item.color }} aria-hidden="true" />;
        if (!onFilter) {
          return (
            <span key={item.id} className="vivid-li">
              {swatch}
              {item.label}
            </span>
          );
        }
        return (
          <button
            key={item.id}
            type="button"
            aria-pressed={on}
            className={cx("vivid-li vivid-filter-btn", on && "is-on")}
            onClick={() => onFilter({ kind: "rel", id: item.id })}
          >
            {swatch}
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

function Inspector({
  node,
  onClose,
  onSelect,
}: {
  node: CiNode;
  onClose: () => void;
  onSelect: (id: string) => void;
}) {
  const links = neighborsOf(node.id);
  const relLabel = Object.fromEntries(RELS.map((item) => [item.id, item.label])) as Record<RelType, string>;
  return (
    <aside className="vivid-inspector">
      <div className="vivid-inspector-top">
        <InspectorGlyph type={node.t} />
        <div className="min-w-0">
          <p className="vivid-inspector-kicker">{nodeKind(node)}</p>
          <h3 className="vivid-inspector-title">{node.label}</h3>
        </div>
        <button type="button" className="vivid-inspector-close" onClick={onClose} aria-label="Close CI inspector">
          ×
        </button>
      </div>
      <div className="vivid-inspector-badges">
        {node.badges?.length ? (
          node.badges.map((badge) => (
            <span key={badge} className="vivid-inspector-badge">
              <LegendStatusIcon kind={badge} />
              {STATUSES.find((item) => item.id === badge)?.label}
            </span>
          ))
        ) : (
          <span className="vivid-inspector-empty">No ViVID overlays on this CI</span>
        )}
      </div>
      <DependencyList title="Upstream" items={links.upstream} relLabel={relLabel} onSelect={onSelect} />
      <DependencyList title="Downstream" items={links.downstream} relLabel={relLabel} onSelect={onSelect} />
    </aside>
  );
}

function DependencyList({
  title,
  items,
  relLabel,
  onSelect,
}: {
  title: string;
  items: { node: CiNode; rel: RelType; label?: string }[];
  relLabel: Record<RelType, string>;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="vivid-dep">
      <p className="vivid-dep-title">{title}</p>
      {items.length ? (
        <ul>
          {items.map((item) => (
            <li key={`${item.node.id}-${item.rel}`}>
              <button type="button" onClick={() => onSelect(item.node.id)}>
                <span className="vivid-dep-rel">{relLabel[item.rel]}</span>
                <span className="vivid-dep-name">{item.node.label}</span>
                {item.label ? <span className="vivid-dep-note">{item.label}</span> : null}
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="vivid-inspector-empty">None on this map</p>
      )}
    </div>
  );
}

function pathHighlight(id: string) {
  const nodes = new Set<string>([id]);
  const edges = new Set<string>();
  for (const edge of LAID_EDGES) {
    if (edge.from.id === id || edge.to.id === id) {
      edges.add(edgeKey(edge));
      nodes.add(edge.from.id);
      nodes.add(edge.to.id);
    }
  }
  return { nodes, edges };
}

function expandedRect(narrow: boolean) {
  const margin = narrow ? 8 : 16;
  return {
    top: margin,
    left: margin,
    width: window.innerWidth - margin * 2,
    height: Math.max(360, window.innerHeight - margin * 2),
  };
}

function sameFilter(a: Filter, b: Exclude<Filter, null>) {
  return Boolean(a && a.kind === b.kind && a.id === b.id);
}

function trapFocus(event: KeyboardEvent, root: HTMLElement) {
  const nodes = [...root.querySelectorAll<HTMLElement>("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])")].filter(
    (node) => !node.hasAttribute("disabled"),
  );
  if (!nodes.length) return;
  const first = nodes[0];
  const last = nodes[nodes.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}
