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
  EDGES,
  NODE_MAP,
  NODES,
  REL_COLOR,
  RELS,
  STATUSES,
  blastRadius,
  compactLabel,
  curve,
  nodeHasStatus,
  pathOf,
  type CiNode,
  type IconKind,
  type RelType,
  type StatusKind,
} from "./consumerLending/data";

type Filter =
  | { kind: "status"; id: StatusKind }
  | { kind: "rel"; id: RelType }
  | null;

type Transform = { x: number; y: number; k: number };

const VIEW = { w: 900, h: 680 };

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
  const [hoverId, setHoverId] = useState<string | null>(null);
  const hoverPath = hoverId ? pathOf(hoverId) : null;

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
      <div
        ref={cardRef}
        className={cx(
          "flex h-full min-h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[0_16px_40px_rgba(7,17,31,0.08)]",
          className,
        )}
      >
        <MapChrome
          expanded={false}
          onExpand={open}
          expandBtnRef={expandBtnRef}
        />
        <div
          className="relative min-h-[22rem] flex-1 cursor-zoom-in overflow-hidden sm:min-h-[26rem]"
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
          <div className="absolute inset-0">
            <MapCanvas
              interactive={false}
              compact
              hoverId={hoverId}
              path={hoverPath}
              onHover={setHoverId}
            />
          </div>
        </div>
        <LegendBar compact />
      </div>
      {expanded
        ? createPortal(
            <ExpandedMap origin={origin} onClose={close} />,
            document.body,
          )
        : null}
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
    <div className="flex items-center justify-between gap-2 border-b border-line px-3 py-2.5 sm:px-4">
      <p className="flex min-w-0 items-center gap-2 text-sm font-semibold text-ink-950 sm:text-base">
        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#E8F1FF] text-[#2563EB]" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
        </span>
        <span className="truncate sm:hidden">ViVID map</span>
        <span className="hidden truncate sm:inline">ViVID™ service map</span>
        <span className="hidden text-ink-500 sm:inline" aria-hidden="true">
          ·
        </span>
        <span className="hidden truncate font-medium text-ink-500 sm:inline">Consumer Lending</span>
      </p>
      <div className="flex shrink-0 items-center gap-2">
        <span className="hidden font-mono text-xs font-semibold text-[#2563EB] sm:inline sm:text-sm">74 CIs mapped</span>
        {expanded ? (
          <button type="button" className="btn-line px-3 text-sm" onClick={onClose}>
            Collapse map
          </button>
        ) : (
          <button
            ref={expandBtnRef}
            type="button"
            className="inline-flex min-h-11 items-center rounded-full border border-pine/30 bg-pine-soft px-3 text-sm font-semibold text-pine hover:border-pine"
            onClick={onExpand}
          >
            Expand map
          </button>
        )}
      </div>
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
  const [selectedId, setSelectedId] = useState<string | null>("sql11");
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>(null);
  const [transform, setTransform] = useState<Transform>({ x: 0, y: 0, k: 1 });
  const drag = useRef<{ x: number; y: number; tx: number; ty: number; pointerId: number; panning: boolean } | null>(null);
  const panned = useRef(false);

  const target = useMemo(() => expandedRect(origin, narrow), [origin, narrow]);
  const start = origin ?? target;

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
      if (event.key === "Tab" && panelRef.current) {
        trapFocus(event, panelRef.current);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const activeId = hoverId ?? selectedId;
  const path = activeId ? pathOf(activeId) : null;
  const selected = selectedId ? NODE_MAP[selectedId] : null;
  const blast = selectedId ? blastRadius(selectedId) : null;

  function zoomBy(delta: number) {
    setTransform((current) => ({
      ...current,
      k: Math.min(2.8, Math.max(0.7, Number((current.k + delta).toFixed(2)))),
    }));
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
      <button
        type="button"
        aria-label="Close expanded service map"
        className="absolute inset-0 bg-ink-950/45"
        onClick={onClose}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="absolute flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[0_24px_60px_rgba(7,17,31,0.28)]"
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
        <div className="flex flex-col gap-2 border-b border-line px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:px-4">
          <p id={titleId} className="flex min-w-0 items-center gap-2 text-sm font-semibold text-ink-950 sm:text-base">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#E8F1FF]" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
            </span>
            <span className="truncate sm:hidden">ViVID map</span>
            <span className="hidden truncate sm:inline">ViVID™ service map</span>
            <span className="hidden truncate text-ink-500 sm:inline">· Consumer Lending · 74 CIs mapped</span>
            <span className="truncate text-ink-500 sm:hidden">· 74 CIs</span>
          </p>
          <div className="flex shrink-0 flex-wrap items-center justify-end gap-1.5">
            <ZoomButton label="Zoom out" onClick={() => zoomBy(-0.2)}>
              −
            </ZoomButton>
            <ZoomButton label="Zoom in" onClick={() => zoomBy(0.2)}>
              +
            </ZoomButton>
            <ZoomButton label="Reset zoom" onClick={() => setTransform({ x: 0, y: 0, k: 1 })}>
              Reset
            </ZoomButton>
            <button
              ref={closeBtnRef}
              type="button"
              className="btn-line whitespace-nowrap px-3 text-sm"
              aria-label="Collapse map"
              onClick={onClose}
            >
              Collapse map
            </button>
          </div>
        </div>
        <div className="grid min-h-0 flex-1 grid-rows-[minmax(14rem,1fr)_auto] lg:grid-cols-[minmax(0,1fr)_16.5rem] lg:grid-rows-1">
          <div
            ref={stageRef}
            className="relative min-h-[16rem] cursor-grab touch-none overflow-hidden bg-white active:cursor-grabbing lg:min-h-0"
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
                compact={false}
                selectedId={selectedId}
                hoverId={hoverId}
                filter={filter}
                path={path}
                onSelect={setSelectedId}
                onHover={setHoverId}
              />
            </div>
          </div>
          <aside className="max-h-56 overflow-y-auto border-t border-line bg-[#F8FAFC] p-4 lg:max-h-none lg:border-l lg:border-t-0">
            {selected && blast ? (
              <Inspector node={selected} blast={blast} />
            ) : (
              <p className="text-sm leading-relaxed text-ink-700">Select a CI to inspect host, status, and blast radius.</p>
            )}
          </aside>
        </div>
        <div className="shrink-0">
          <LegendBar
            compact={false}
            dense
            filter={filter}
            onFilter={(next) => setFilter((current) => (sameFilter(current, next) ? null : next))}
          />
        </div>
      </div>
    </div>
  );
}

function MapCanvas({
  interactive,
  compact,
  selectedId,
  hoverId,
  filter,
  path,
  onSelect,
  onHover,
}: {
  interactive: boolean;
  compact: boolean;
  selectedId?: string | null;
  hoverId?: string | null;
  filter?: Filter;
  path?: { nodes: Set<string>; edges: Set<string> } | null;
  onSelect?: (id: string) => void;
  onHover?: (id: string | null) => void;
}) {
  const reduceMotion = useMedia("(prefers-reduced-motion: reduce)");
  const activeId = hoverId ?? selectedId ?? null;

  return (
    <svg
      viewBox={`0 0 ${VIEW.w} ${VIEW.h}`}
      className="block h-full w-full"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid meet"
      role={interactive ? "group" : "img"}
      aria-label="Consumer Lending ViVID service map with 74 configuration items"
    >
      {EDGES.map((edge) => {
        const from = NODE_MAP[edge.from];
        const to = NODE_MAP[edge.to];
        const key = `${edge.from}-${edge.to}-${edge.rel}`;
        const relOn = !filter || (filter.kind === "rel" && filter.id === edge.rel) || filter.kind === "status";
        const onPath = !path || path.edges.has(key);
        const dim = Boolean((filter && filter.kind === "rel" && filter.id !== edge.rel) || (path && !onPath));
        return (
          <g key={key} opacity={dim ? 0.16 : relOn ? 1 : 0.16} pointerEvents="none">
            <path d={curve(from, to)} fill="none" stroke={REL_COLOR[edge.rel]} strokeWidth={onPath && path ? 2.1 : 1.35} />
            {reduceMotion ? null : (
              <circle r={compact ? 2.1 : 2.6} fill={REL_COLOR[edge.rel]}>
                <animateMotion dur={`${2.8 + (edge.from.length % 5) * 0.35}s`} repeatCount="indefinite" path={curve(from, to)} />
              </circle>
            )}
          </g>
        );
      })}
      {NODES.map((node) => {
        const statusOn = !filter || filter.kind !== "status" || nodeHasStatus(node, filter.id);
        const onPath = !path || path.nodes.has(node.id);
        const dim = Boolean((filter && !statusOn && filter.kind === "status") || (path && !onPath));
        const active = node.id === activeId;
        return (
          <g
            key={node.id}
            transform={`translate(${node.x} ${node.y})`}
            opacity={dim ? 0.22 : 1}
            className={interactive ? "cursor-pointer" : undefined}
            onMouseEnter={() => onHover?.(node.id)}
            onMouseLeave={() => onHover?.(null)}
            onClick={
              interactive
                ? (event) => {
                    event.stopPropagation();
                    onSelect?.(node.id);
                  }
                : undefined
            }
          >
            <g pointerEvents="none">
              <NodeMark node={node} compact={compact} active={active} reduceMotion={reduceMotion} />
              {compact && hideCompactLabel(node) ? null : (
                <text
                  y={compact ? 24 : 28}
                  textAnchor="middle"
                  className="fill-ink-700"
                  fontSize={compact ? 12 : 14}
                  fontWeight={600}
                >
                  {compact ? compactLabel(node) : node.label}
                </text>
              )}
            </g>
            <circle r={compact ? 18 : 22} fill="transparent" />
            {interactive ? (
              <foreignObject x={-22} y={-22} width={44} height={44}>
                <button
                  type="button"
                  className="h-11 w-11 rounded-md bg-transparent"
                  aria-pressed={node.id === selectedId}
                  aria-label={`${node.label}, ${node.kind}`}
                  onClick={(event) => {
                    event.stopPropagation();
                    onSelect?.(node.id);
                  }}
                  onFocus={() => onHover?.(node.id)}
                  onBlur={() => onHover?.(null)}
                />
              </foreignObject>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}

function NodeMark({
  node,
  compact,
  active,
  reduceMotion,
}: {
  node: CiNode;
  compact: boolean;
  active: boolean;
  reduceMotion: boolean;
}) {
  const size = compact ? 11 : 14;
  return (
    <g>
      {active ? <circle r={size + 7} fill="none" stroke="#15803D" strokeWidth="1.6" /> : null}
      <NodeIcon kind={node.icon} />
      {node.incident ? <StatusPip x={8} y={-10} kind="incident" pulse={!reduceMotion} /> : null}
      {node.pendingChange ? <StatusPip x={-10} y={-10} kind="pending" pulse={!reduceMotion} /> : null}
      {node.completedChange ? <StatusPip x={-10} y={8} kind="completed" pulse={!reduceMotion} /> : null}
      {node.vuln ? <StatusPip x={9} y={8} kind="vuln" pulse={!reduceMotion} /> : null}
    </g>
  );
}

function NodeIcon({ kind }: { kind: IconKind }) {
  if (kind === "service") {
    return (
      <g>
        <polygon points="0,-12 10,-6 10,6 0,12 -10,6 -10,-6" fill="#16A34A" />
        <circle r="3.2" fill="#ECFDF5" />
      </g>
    );
  }
  if (kind === "workstation") {
    return (
      <g>
        <rect x="-9" y="-8" width="18" height="12" rx="1.5" fill="#1D4ED8" />
        <rect x="-4" y="5" width="8" height="2" fill="#1E3A8A" />
      </g>
    );
  }
  if (kind === "app") {
    return <rect x="-8" y="-8" width="16" height="16" rx="2" fill="#2563EB" />;
  }
  if (kind === "sql") {
    return (
      <g>
        <rect x="-9" y="-9" width="18" height="18" rx="2" fill="#1D4ED8" />
        <ellipse cx="0" cy="-3" rx="5" ry="2" fill="#DBEAFE" />
        <path d="M-5 -3v6c0 1.2 2.2 2.2 5 2.2s5-1 5-2.2v-6" fill="#93C5FD" />
      </g>
    );
  }
  if (kind === "db") {
    return (
      <g>
        <ellipse cx="0" cy="-5" rx="8" ry="3" fill="#1D4ED8" />
        <path d="M-8 -5v10c0 1.8 3.6 3.2 8 3.2s8-1.4 8-3.2v-10" fill="#2563EB" />
      </g>
    );
  }
  if (kind === "ec2") {
    return <rect x="-8" y="-8" width="16" height="16" rx="2" fill="#F59E0B" />;
  }
  if (kind === "vpc") {
    return <ellipse cx="0" cy="0" rx="11" ry="7" fill="#F59E0B" />;
  }
  if (kind === "nat" || kind === "ip") {
    return <circle r="8" fill="#111827" />;
  }
  if (kind === "sg") {
    return <path d="M0-9 8-5v6c0 4-3.2 6.5-8 8-4.8-1.5-8-4-8-8v-6z" fill="#DC2626" />;
  }
  if (kind === "elb") {
    return <circle r="8" fill="#F59E0B" />;
  }
  if (kind === "cluster") {
    return (
      <g opacity="0.55">
        <rect x="-10" y="-8" width="8" height="8" rx="1" fill="#93C5FD" />
        <rect x="1" y="-8" width="8" height="8" rx="1" fill="#86EFAC" />
        <rect x="-4" y="2" width="8" height="8" rx="1" fill="#FCD34D" />
      </g>
    );
  }
  return (
    <g>
      <rect x="-9" y="-9" width="18" height="18" rx="2" fill="#1D4ED8" />
      <rect x="-6" y="-6" width="5" height="5" fill="#F87171" />
      <rect x="1" y="-6" width="5" height="5" fill="#4ADE80" />
      <rect x="-6" y="1" width="5" height="5" fill="#60A5FA" />
      <rect x="1" y="1" width="5" height="5" fill="#FACC15" />
    </g>
  );
}

function StatusPip({
  x,
  y,
  kind,
  pulse,
}: {
  x: number;
  y: number;
  kind: StatusKind;
  pulse: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y})`} className={pulse ? "vivid-badge-pulse" : undefined}>
      {kind === "incident" ? (
        <g>
          <circle r="4.2" fill="#fff" />
          <text y="2.4" textAnchor="middle" fontSize="7" fontWeight="800" fill="#DC2626">
            !
          </text>
        </g>
      ) : null}
      {kind === "pending" ? <circle r="3.6" fill="#fff" stroke="#111827" strokeWidth="1.1" /> : null}
      {kind === "completed" ? (
        <text y="2.5" textAnchor="middle" fontSize="8" fontWeight="800" fill="#DC2626">
          ⇄
        </text>
      ) : null}
      {kind === "vuln" ? <path d="M0-4.4 3.6-2.4v3.2c0 2-1.5 3.2-3.6 4-2.1-.8-3.6-2-3.6-4v-3.2z" fill="#DC2626" /> : null}
    </g>
  );
}

function LegendBar({
  compact,
  dense = false,
  filter,
  onFilter,
}: {
  compact: boolean;
  dense?: boolean;
  filter?: Filter;
  onFilter?: (filter: Exclude<Filter, null>) => void;
}) {
  return (
    <div className={cx("border-t border-line bg-white px-3 py-2.5 sm:px-4", dense && "max-h-36 overflow-y-auto sm:max-h-none")}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-950 sm:text-sm">
          <span className="grid h-5 w-5 place-items-center rounded bg-pine-soft text-[10px] text-pine">Vi</span>
          ViVID™ Icons
        </span>
        {STATUSES.map((item) => {
          const on = filter?.kind === "status" && filter.id === item.id;
          const content = (
            <>
              <LegendStatus kind={item.id} />
              {item.label}
            </>
          );
          if (!onFilter) {
            return (
              <span key={item.id} className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-700 sm:text-sm">
                {content}
              </span>
            );
          }
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={on}
              onClick={() => onFilter({ kind: "status", id: item.id })}
              className={cx(
                dense
                  ? "inline-flex min-h-9 items-center gap-1.5 rounded-full px-2 text-xs font-medium sm:min-h-11 sm:text-sm"
                  : "inline-flex min-h-11 items-center gap-1.5 rounded-full px-2 text-xs font-medium sm:text-sm",
                on ? "bg-pine-soft text-ink-950" : "text-ink-700 hover:bg-paper",
              )}
            >
              {content}
            </button>
          );
        })}
      </div>
      <div className={cx("mt-2 flex flex-wrap gap-x-3 gap-y-1.5", compact && "text-xs")}>
        {RELS.map((item) => {
          const on = filter?.kind === "rel" && filter.id === item.id;
          const swatch = <span className="h-0.5 w-5 rounded-full" style={{ background: item.color }} aria-hidden="true" />;
          if (!onFilter) {
            return (
              <span key={item.id} className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-700 sm:text-sm">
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
              onClick={() => onFilter({ kind: "rel", id: item.id })}
              className={cx(
                dense
                  ? "inline-flex min-h-9 items-center gap-1.5 rounded-full px-2 text-xs font-medium sm:min-h-11 sm:text-sm"
                  : "inline-flex min-h-11 items-center gap-1.5 rounded-full px-2 text-xs font-medium sm:text-sm",
                on ? "bg-pine-soft text-ink-950" : "text-ink-700 hover:bg-paper",
              )}
            >
              {swatch}
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function LegendStatus({ kind }: { kind: StatusKind }) {
  if (kind === "incident") return <span className="font-black text-red-600">!</span>;
  if (kind === "pending") return <span className="text-ink-950">⟳</span>;
  if (kind === "completed") return <span className="font-bold text-red-600">⇄</span>;
  return <span className="inline-block h-3 w-2.5 rounded-sm bg-red-600" aria-hidden="true" />;
}

function Inspector({
  node,
  blast,
}: {
  node: CiNode;
  blast: { services: number; incidents: number; changes: number; vulns: number };
}) {
  return (
    <div>
      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-pine">CI inspector</p>
      <h3 className="mt-1 text-lg font-semibold tracking-tight text-ink-950">{node.label}</h3>
      <dl className="mt-3 space-y-2 text-sm text-ink-700">
        <div>
          <dt className="font-semibold text-ink-950">Host / environment</dt>
          <dd>
            {node.host} · {node.environment}
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-ink-950">Open incident/Alert</dt>
          <dd>{node.incident ? "Open" : "None"}</dd>
        </div>
        <div>
          <dt className="font-semibold text-ink-950">Pending / completed change</dt>
          <dd>
            {node.pendingChange ? "Pending" : "No pending"} · {node.completedChange ? "Completed" : "No completed"}
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-ink-950">NVD vulnerability</dt>
          <dd>{node.vuln ? "Finding mapped" : "Clear"}</dd>
        </div>
        <div>
          <dt className="font-semibold text-ink-950">Blast-radius impact</dt>
          <dd>
            {blast.services} related CIs · {blast.incidents} incidents · {blast.changes} pending changes · {blast.vulns}{" "}
            vulnerabilities
          </dd>
        </div>
      </dl>
    </div>
  );
}

function ZoomButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line bg-white px-2 text-sm font-semibold text-ink-950 hover:bg-paper"
    >
      {children}
    </button>
  );
}

function expandedRect(origin: DOMRect | null, narrow: boolean) {
  const margin = narrow ? 8 : 16;
  const top = margin;
  const height = Math.max(360, window.innerHeight - margin * 2);
  if (narrow || !origin) {
    return {
      top,
      left: margin,
      width: window.innerWidth - margin * 2,
      height,
    };
  }
  const hero = document.getElementById("home-hero")?.getBoundingClientRect();
  const left = Math.max(margin, hero?.left ?? margin);
  const right = Math.max(origin.right, left + origin.width);
  return {
    top,
    left,
    width: Math.min(window.innerWidth - left - margin, Math.max(origin.width, right - left)),
    height,
  };
}

function hideCompactLabel(node: { icon: string }) {
  return node.icon === "ec2" || node.icon === "sg" || node.icon === "vpc" || node.icon === "nat" || node.icon === "elb" || node.icon === "ip";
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
