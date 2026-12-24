import { useId, useRef, useState, type KeyboardEvent } from "react";
import { PERSONAS } from "../data/wave1";
import { cx } from "../lib/cx";
import { VirimaIcon } from "./icons";
import { LoopingVisual } from "./visuals/LoopingVisual";
import { HOME_LOOPS } from "./visuals";

type PersonaId = (typeof PERSONAS)[number]["id"];

export function PersonaShowcase() {
  const [personaId, setPersonaId] = useState<PersonaId>("cio");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const labelId = useId();
  const index = Math.max(
    0,
    PERSONAS.findIndex((item) => item.id === personaId),
  );
  const persona = PERSONAS[index] ?? PERSONAS[0];

  function select(next: PersonaId, focusTab = false) {
    setPersonaId(next);
    if (!focusTab) return;
    const nextIndex = PERSONAS.findIndex((item) => item.id === next);
    tabRefs.current[nextIndex]?.focus();
  }

  function step(direction: -1 | 1) {
    const next = PERSONAS[(index + direction + PERSONAS.length) % PERSONAS.length];
    if (next) select(next.id);
  }

  function onTabKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      const next = PERSONAS[(index + 1) % PERSONAS.length];
      if (next) select(next.id, true);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      const next = PERSONAS[(index - 1 + PERSONAS.length) % PERSONAS.length];
      if (next) select(next.id, true);
    } else if (event.key === "Home") {
      event.preventDefault();
      select(PERSONAS[0].id, true);
    } else if (event.key === "End") {
      event.preventDefault();
      select(PERSONAS[PERSONAS.length - 1].id, true);
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-[0_16px_40px_rgba(7,17,31,0.08)] ring-1 ring-slate-900/10">
      <div
        role="tablist"
        aria-label="IT personas"
        onKeyDown={onTabKey}
        className="flex gap-1 overflow-x-auto border-b border-line bg-paper p-1.5 lg:grid lg:grid-cols-5 lg:overflow-visible"
      >
        {PERSONAS.map((item, itemIndex) => {
          const on = item.id === persona.id;
          return (
            <button
              key={item.id}
              ref={(node) => {
                tabRefs.current[itemIndex] = node;
              }}
              type="button"
              role="tab"
              id={`persona-tab-${item.id}`}
              aria-selected={on}
              aria-controls="persona-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => select(item.id)}
              className={cx(
                "inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-xl px-3 text-sm font-semibold transition-colors lg:w-full lg:px-2",
                on ? "bg-white text-ink-950 shadow-sm ring-1 ring-slate-900/10" : "text-ink-700 hover:bg-white/70 hover:text-ink-950",
              )}
            >
              <VirimaIcon name={item.icon} size="sm" className={on ? "text-pine" : "text-ink-500"} />
              {item.title}
            </button>
          );
        })}
      </div>

      <div className="grid items-stretch lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)]">
        <div
          id="persona-panel"
          role="tabpanel"
          aria-labelledby={`persona-tab-${persona.id}`}
          className="order-2 flex min-h-[18.5rem] flex-col p-5 sm:min-h-[19.5rem] sm:p-6 lg:order-1 lg:min-h-[22rem]"
        >
          <div className="grid flex-1">
            {PERSONAS.map((item) => {
              const active = item.id === persona.id;
              return (
                <div
                  key={item.id}
                  className={cx(
                    "col-start-1 row-start-1 flex-col",
                    active ? "persona-swap flex" : "hidden lg:invisible lg:flex",
                  )}
                  aria-hidden={active ? undefined : true}
                >
                  <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-pine">
                    <VirimaIcon name={item.icon} size="sm" />
                    {item.focus}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950">{item.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-ink-700">{item.body}</p>
                  <ul className="mt-4 space-y-2">
                    {item.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2.5 text-sm leading-relaxed text-ink-700">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-pine" aria-hidden="true" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
            <p id={labelId} className="font-mono text-xs tracking-[0.12em] text-ink-500">
              {String(index + 1).padStart(2, "0")} / {String(PERSONAS.length).padStart(2, "0")}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line bg-white text-sm font-semibold text-ink-950 hover:border-ink-900/30"
                aria-label="Prev, previous role"
                onClick={() => step(-1)}
              >
                Prev
              </button>
              <button
                type="button"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line bg-white px-3 text-sm font-semibold text-ink-950 hover:border-ink-900/30"
                aria-label="Next, next role"
                onClick={() => step(1)}
              >
                Next
              </button>
            </div>
          </div>
        </div>

        <div className="relative order-1 min-h-[12.5rem] bg-[#07111F] lg:order-2 lg:min-h-full">
          <div className="relative aspect-video w-full lg:absolute lg:inset-0 lg:aspect-auto lg:h-full">
            <LoopingVisual
              src={HOME_LOOPS.teams.src}
              video={HOME_LOOPS.teams.video}
              alt={HOME_LOOPS.teams.alt}
              width={HOME_LOOPS.teams.width}
              height={HOME_LOOPS.teams.height}
            />
            <div
              key={persona.id}
              className="persona-swap absolute inset-x-3 bottom-3 max-w-[18rem] rounded-xl border border-white/20 bg-[#07111F]/55 p-2.5 text-white shadow-[0_10px_24px_rgba(0,0,0,0.22)] backdrop-blur-md sm:inset-x-auto sm:right-3 sm:p-3"
              aria-live="polite"
            >
              <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-white/70">
                <VirimaIcon name={persona.icon} size="sm" />
                Live role lens
              </p>
              <p className="mt-1 text-sm font-semibold leading-snug">{persona.focus}</p>
              <p className="mt-1 hidden text-xs leading-relaxed text-white/80 sm:block">{persona.lens}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
