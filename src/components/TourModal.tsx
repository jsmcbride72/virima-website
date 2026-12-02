import { useEffect, useRef, useState } from "react";
import { VividMap } from "./VividMap";

const STEPS = [
  {
    id: "dependencies",
    title: "Relationships, already drawn",
    body: "ViVID hangs infrastructure under a business service. Select any CI. The lines are dependencies from discovery, not a diagram someone redrew for the meeting.",
    vuln: false,
    change: false,
  },
  {
    id: "inspector",
    title: "Owner and connections, beside the node",
    body: "The inspector is the record you would otherwise hunt for: kind, owner, environment, and what this CI touches. This step parks you on app-srv-03.",
    vuln: false,
    change: false,
  },
  {
    id: "vuln",
    title: "Vulnerabilities on the thing they threaten",
    body: "Turn the overlay on and findings sit on the CI, in the service, not in a spreadsheet that forgot the service. Counts on the nodes are sample data.",
    vuln: true,
    change: false,
  },
  {
    id: "change",
    title: "Blast radius before the window",
    body: "The blast-radius card names impacted services, open incidents, and the pending change on the CI you select. Amber marks the path. That is the conversation for the change board — known before approval.",
    vuln: false,
    change: true,
  },
] as const;

export function TourModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [wasOpen, setWasOpen] = useState(open);
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setStep(0);
  }

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab") return;
      const node = dialogRef.current;
      if (!node) return;
      const items = node.querySelectorAll<HTMLElement>("button, a, input, select, textarea");
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    const focusTimer = window.setTimeout(() => {
      dialogRef.current?.querySelector<HTMLElement>("button")?.focus();
    }, 0);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
      previouslyFocused?.focus();
    };
  }, [open]);

  if (!open) return null;

  const current = STEPS[step];

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-ink-950/60 sm:items-center sm:p-6">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="tour-title"
        className="flex max-h-[100dvh] w-full flex-col bg-white sm:max-h-[92vh] sm:max-w-3xl sm:rounded-2xl sm:shadow-card"
      >
        <div className="flex items-start justify-between gap-3 border-b border-line px-4 py-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-pine">
              ViVID tour · step {step + 1} of {STEPS.length}
            </p>
            <h2 id="tour-title" className="mt-1 text-lg font-semibold tracking-tight">
              {current.title}
            </h2>
          </div>
          <button type="button" className="btn-line shrink-0 px-3" onClick={onClose}>
            Close
          </button>
        </div>
        <div className="overflow-y-auto px-4 py-4">
          <p className="text-sm leading-relaxed text-ink-500">{current.body}</p>
          <div className="mt-3 flex gap-1" aria-hidden="true">
            {STEPS.map((item, index) => (
              <span key={item.id} className={index <= step ? "h-1 flex-1 rounded-full bg-pine" : "h-1 flex-1 rounded-full bg-ink-100"} />
            ))}
          </div>
          <div className="mt-4">
            <VividMap
              key={current.id}
              density="compact"
              initialVuln={current.vuln}
              initialChange={current.change}
              initialSelected="appsrv"
            />
          </div>
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-3">
          <button type="button" className="btn-line" onClick={() => setStep((value) => value - 1)} disabled={step === 0}>
            Back
          </button>
          <p className="hidden text-xs text-ink-500 sm:block">Four beats. No form.</p>
          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              if (step === STEPS.length - 1) onClose();
              else setStep((value) => value + 1);
            }}
          >
            {step === STEPS.length - 1 ? "Close tour" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
}
