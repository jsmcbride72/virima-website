import { ChevronRight } from "./affordance";

export function Qa({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="divide-y divide-line rounded-2xl border border-slate-300/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.06)]">
      {items.map((item) => (
        <details key={item.question} className="group px-4">
          <summary className="tap-summary">
            <span>{item.question}</span>
            <span
              aria-hidden="true"
              className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-slate-300/80 bg-white text-ink-500 shadow-[0_1px_2px_rgba(15,23,42,0.06)] transition-colors group-open:border-[#15803D] group-open:bg-[#15803D] group-open:text-white"
            >
              <ChevronRight className="h-3.5 w-3.5 transition-transform duration-150 group-open:rotate-90 motion-reduce:transition-none" />
            </span>
          </summary>
          <p className="pb-4 text-base leading-relaxed text-ink-700">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
