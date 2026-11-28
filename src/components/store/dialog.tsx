"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { lockScroll } from "@/lib/scroll-lock";

/** Pila de paneles abiertos: solo el de arriba responde al teclado. */
const stack: symbol[] = [];

/** Manejo común de paneles: Escape, bloqueo de scroll, foco inicial y devolución del foco. */
export function useModalBehavior(open: boolean, onClose: () => void, panel: React.RefObject<HTMLElement | null>) {
  const closeRef = React.useRef(onClose);
  closeRef.current = onClose;

  React.useEffect(() => {
    if (!open) return;
    const token = Symbol("modal");
    stack.push(token);
    const previous = document.activeElement as HTMLElement | null;
    const release = lockScroll();
    const frame = window.requestAnimationFrame(() => {
      const target = panel.current?.querySelector<HTMLElement>("[data-autofocus]") ?? panel.current;
      target?.focus({ preventScroll: true });
    });
    const onKey = (event: KeyboardEvent) => {
      if (stack.at(-1) !== token) return;
      if (event.key === "Escape") {
        event.stopPropagation();
        closeRef.current();
        return;
      }
      if (event.key !== "Tab" || !panel.current) return;
      event.stopPropagation();
      const focusable = [...panel.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex='-1'])")].filter(
        (node) => node.offsetParent !== null,
      );
      const first = focusable[0];
      const last = focusable.at(-1);
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    // Captura en window: corre antes que otros listeners del documento (por ejemplo, el detalle 3D del perchero).
    window.addEventListener("keydown", onKey, true);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKey, true);
      const index = stack.indexOf(token);
      if (index >= 0) stack.splice(index, 1);
      release();
      previous?.focus?.({ preventScroll: true });
    };
  }, [open, panel]);
}

export function Dialog({
  open,
  onClose,
  title,
  eyebrow,
  children,
  size = "md",
  zIndex = "z-[60]",
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
  size?: "md" | "lg";
  zIndex?: string;
}) {
  const panel = React.useRef<HTMLDivElement | null>(null);
  const titleId = React.useId();
  useModalBehavior(open, onClose, panel);
  if (!open) return null;

  return createPortal(
    <div className={`fixed inset-0 ${zIndex} flex items-end justify-center sm:items-center sm:p-6`}>
      <div aria-hidden="true" className="absolute inset-0 bg-foreground/25 animate-in fade-in [animation-duration:200ms]" onClick={onClose} />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={`relative flex max-h-[92svh] w-full flex-col overflow-hidden rounded-t-3xl bg-background shadow-2xl outline-none animate-in fade-in slide-in-from-bottom-4 [animation-duration:260ms] sm:rounded-3xl sm:zoom-in-95 sm:slide-in-from-bottom-0 ${
          size === "lg" ? "sm:max-w-4xl" : "sm:max-w-lg"
        }`}
      >
        <div className="flex items-start justify-between gap-4 px-6 pb-2 pt-6 sm:px-8 sm:pt-7">
          <div>
            {eyebrow && <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-muted-foreground">{eyebrow}</p>}
            <h2 id={titleId} className="mt-1 text-xl font-medium tracking-tight">
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="-mr-2 -mt-1 inline-flex size-10 shrink-0 items-center justify-center rounded-full text-muted-foreground outline-none transition-colors hover:bg-foreground/5 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X aria-hidden="true" className="size-5" strokeWidth={1.6} />
          </button>
        </div>
        <div className="overflow-y-auto overscroll-contain px-6 pb-7 pt-2 sm:px-8 sm:pb-8">{children}</div>
      </div>
    </div>,
    document.body,
  );
}
