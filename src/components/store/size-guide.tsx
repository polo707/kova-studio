"use client";

import * as React from "react";
import { Dialog } from "@/components/store/dialog";

const EVENT = "kova:size-guide";

const SIZE_ROWS = [
  { size: "S", chest: 52, length: 70, shoulder: 46 },
  { size: "M", chest: 55, length: 72, shoulder: 48 },
  { size: "L", chest: 58, length: 74, shoulder: 50 },
  { size: "XL", chest: 61, length: 76, shoulder: 52 },
];

export function openSizeGuide() {
  window.dispatchEvent(new Event(EVENT));
}

export function SizeGuideButton({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <button type="button" onClick={openSizeGuide} className={className}>
      {children}
    </button>
  );
}

export function SizeGuideDialog() {
  const [open, setOpen] = React.useState(false);
  const close = React.useCallback(() => setOpen(false), []);

  React.useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(EVENT, onOpen);
    return () => window.removeEventListener(EVENT, onOpen);
  }, []);

  return (
    <Dialog open={open} onClose={close} title="Guía de talles" eyebrow="Medidas en centímetros">
      <p className="text-sm leading-relaxed text-muted-foreground">
        Medidas de la prenda tomadas en plano. Si estás entre dos talles, elegí el más grande para un calce relajado.
      </p>
      <div className="mt-5 overflow-hidden rounded-2xl border border-border">
        <table className="w-full text-left text-sm">
          <thead className="bg-surface text-[13px] text-muted-foreground">
            <tr>
              <th scope="col" className="px-4 py-3 font-medium">Talle</th>
              <th scope="col" className="px-4 py-3 font-medium">Pecho</th>
              <th scope="col" className="px-4 py-3 font-medium">Largo</th>
              <th scope="col" className="px-4 py-3 font-medium">Hombro</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border bg-card">
            {SIZE_ROWS.map((row) => (
              <tr key={row.size}>
                <th scope="row" className="px-4 py-3 font-medium">{row.size}</th>
                <td className="px-4 py-3 tabular-nums">{row.chest}</td>
                <td className="px-4 py-3 tabular-nums">{row.length}</td>
                <td className="px-4 py-3 tabular-nums">{row.shoulder}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-xs text-muted-foreground">Las piezas oversize llevan 4 cm extra de pecho y hombro caído.</p>
    </Dialog>
  );
}
