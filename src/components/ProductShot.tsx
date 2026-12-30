import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { cx } from "../lib/cx";

export function ProductShot({
  src,
  alt,
  width,
  height,
  className,
  priority = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
}) {
  void priority;
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className={cx("product-shot vivid-keep-light block w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-white text-left shadow-card", className)}
        onClick={() => setOpen(true)}
        aria-label={`Enlarge ${alt}`}
      >
        <img src={src} alt={alt} width={width} height={height} className="h-auto w-full object-contain" loading="eager" decoding="async" />
      </button>
      {open ? createPortal(<ShotLightbox src={src} alt={alt} width={width} height={height} onClose={() => setOpen(false)} />, document.body) : null}
    </>
  );
}

function ShotLightbox({
  src,
  alt,
  width,
  height,
  onClose,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  onClose: () => void;
}) {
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
      <button type="button" className="absolute inset-0" aria-label="Close enlarged image" onClick={onClose} />
      <div className="relative z-10 max-h-[92vh] w-full max-w-[96rem] overflow-auto rounded-2xl bg-white p-3 shadow-card">
        <div className="mb-2 flex justify-end">
          <button type="button" className="vivid-expand-btn" onClick={onClose}>
            Close
          </button>
        </div>
        <img src={src} alt={alt} width={width} height={height} className="product-shot-enlarged h-auto object-contain" />
      </div>
    </div>
  );
}
