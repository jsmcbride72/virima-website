import { useState } from "react";
import { FAQS } from "../content";

export function FaqList() {
  const [open, setOpen] = useState<string[]>(["asset"]);

  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-white">
      {FAQS.map((item) => {
        const expanded = open.includes(item.id);
        const panelId = `faq-${item.id}`;
        return (
          <div key={item.id}>
            <h3>
              <button
                type="button"
                className="flex min-h-[44px] w-full items-center justify-between gap-4 px-4 py-4 text-left text-base font-semibold"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() =>
                  setOpen((current) =>
                    current.includes(item.id) ? current.filter((id) => id !== item.id) : [...current, item.id],
                  )
                }
              >
                {item.question}
                <span aria-hidden="true" className="font-mono text-lg text-pine">
                  {expanded ? "–" : "+"}
                </span>
              </button>
            </h3>
            <div id={panelId} role="region" hidden={!expanded} className="px-4 pb-4 text-base leading-relaxed text-ink-700">
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
