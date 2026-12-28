import { useState, type ReactNode } from "react";
import { useTheme } from "../components/theme";
import { cx } from "../lib/cx";
import type { Swatch } from "./palette";

export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  }
}

export function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [state, setState] = useState<"idle" | "done" | "error">("idle");

  return (
    <button
      type="button"
      className="btn-line min-h-11 shrink-0 px-3"
      onClick={() => {
        void copyText(text).then((ok) => {
          setState(ok ? "done" : "error");
          window.setTimeout(() => setState("idle"), 1600);
        });
      }}
    >
      <span aria-live="polite">{state === "done" ? "Copied!" : state === "error" ? "Copy failed" : label}</span>
    </button>
  );
}

export function CodeBlock({ code }: { code: string }) {
  return (
    <pre
      className="max-w-full overflow-x-auto rounded-xl p-4 font-mono text-xs leading-relaxed"
      style={{ background: "#07111F", color: "#E7EEF6" }}
    >
      <code>{code}</code>
    </pre>
  );
}

export function GuideSection({
  id,
  kicker,
  title,
  lede,
  children,
}: {
  id: string;
  kicker: string;
  title: string;
  lede?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-[var(--sg-header)] border-t border-line py-12 sm:py-14">
      <p className="kicker">{kicker}</p>
      <h2 className="mt-2 max-w-3xl text-[1.875rem] font-semibold leading-tight tracking-tight text-balance text-ink-950 sm:text-4xl">
        {title}
      </h2>
      {lede ? <p className="mt-3 max-w-3xl text-lg leading-relaxed text-pretty text-ink-700">{lede}</p> : null}
      <div className="mt-6 min-w-0">{children}</div>
    </section>
  );
}

export function Dual({ title, preview, code }: { title: string; preview: ReactNode; code: string }) {
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const previewId = `${title.replace(/\s+/g, "-").toLowerCase()}-preview`;
  const codeId = `${title.replace(/\s+/g, "-").toLowerCase()}-code`;

  return (
    <div className="card min-w-0 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-3 py-2">
        <div role="tablist" aria-label={title} className="flex flex-wrap gap-1">
          <button
            type="button"
            role="tab"
            id={`${previewId}-tab`}
            aria-selected={tab === "preview"}
            aria-controls={previewId}
            className={cx(
              "min-h-11 rounded-full px-3 text-sm font-semibold",
              tab === "preview" ? "bg-pine text-white" : "text-ink-700",
            )}
            onClick={() => setTab("preview")}
          >
            Preview
          </button>
          <button
            type="button"
            role="tab"
            id={`${codeId}-tab`}
            aria-selected={tab === "code"}
            aria-controls={codeId}
            className={cx(
              "min-h-11 rounded-full px-3 text-sm font-semibold",
              tab === "code" ? "bg-pine text-white" : "text-ink-700",
            )}
            onClick={() => setTab("code")}
          >
            shadcn/ui + CVA
          </button>
        </div>
        {tab === "code" ? <CopyButton text={code} /> : null}
      </div>
      <div className="min-w-0 p-4 sm:p-5">
        {tab === "preview" ? (
          <div role="tabpanel" id={previewId} aria-labelledby={`${previewId}-tab`}>
            {preview}
          </div>
        ) : (
          <div role="tabpanel" id={codeId} aria-labelledby={`${codeId}-tab`}>
            <CodeBlock code={code} />
          </div>
        )}
      </div>
    </div>
  );
}

function promoFill(mode: "light" | "dark") {
  if (mode === "dark") return "linear-gradient(108deg, #06131d 0%, #0a2428 48%, #082f21 100%)";
  return "linear-gradient(108deg, #f2fdf7 0%, #e1f8ec 52%, #cef3e0 100%)";
}

export function SwatchCard({ swatch }: { swatch: Swatch }) {
  const { theme } = useTheme();
  const [copied, setCopied] = useState(false);
  const activeHex = theme === "dark" ? swatch.darkHex : swatch.lightHex;
  const activeHsl = theme === "dark" ? swatch.darkHsl : swatch.lightHsl;
  const liveFill = swatch.name === "Promo wash" ? promoFill(theme) : activeHex;

  return (
    <button
      type="button"
      className="card min-w-0 p-4 text-left transition-colors hover:border-pine"
      onClick={() => {
        void copyText(activeHex).then((ok) => {
          if (!ok) return;
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1600);
        });
      }}
    >
      <span className="block h-16 rounded-xl border border-line" style={{ background: liveFill }} />
      <span className="mt-3 block text-base font-semibold text-ink-950">{swatch.name}</span>
      <span className="mt-1 block font-mono text-xs text-pine">{swatch.token}</span>
      <span className="mt-3 grid grid-cols-2 gap-2">
        <span className="min-w-0">
          <span className="block h-8 rounded-lg border border-line" style={{ background: swatch.name === "Promo wash" ? promoFill("light") : swatch.lightHex }} />
          <span className="mt-1 block font-mono text-[11px] uppercase tracking-[0.12em] text-ink-500">Light</span>
          <span className="block break-all font-mono text-xs text-ink-950">{swatch.lightHex}</span>
          <span className="block break-all font-mono text-[11px] text-ink-500">{swatch.lightHsl}</span>
        </span>
        <span className="min-w-0">
          <span className="block h-8 rounded-lg border border-line" style={{ background: swatch.name === "Promo wash" ? promoFill("dark") : swatch.darkHex }} />
          <span className="mt-1 block font-mono text-[11px] uppercase tracking-[0.12em] text-ink-500">Dark</span>
          <span className="block break-all font-mono text-xs text-ink-950">{swatch.darkHex}</span>
          <span className="block break-all font-mono text-[11px] text-ink-500">{swatch.darkHsl}</span>
        </span>
      </span>
      <span className="mt-3 block text-sm leading-relaxed text-ink-700" aria-live="polite">
        {copied ? "Copied!" : swatch.contrast}
      </span>
      <span className="mt-2 block font-mono text-[11px] text-ink-500">
        {copied ? activeHex : `Live HSL ${activeHsl} · click to copy hex`}
      </span>
    </button>
  );
}
