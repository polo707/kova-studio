"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { Dialog } from "@/components/store/dialog";
import { SizePicker } from "@/components/store/size-picker";
import { useCartActions } from "@/components/cart/cart-context";
import { formatPrice, type Product, type Size } from "@/lib/products";

function Turntable({ product }: { product: Product }) {
  const spin = React.useRef<HTMLDivElement | null>(null);
  const angle = React.useRef(0);
  const drag = React.useRef<{ x: number; start: number; moved: boolean } | null>(null);
  const [side, setSide] = React.useState<"front" | "back">("front");

  const apply = (deg: number, animate: boolean) => {
    const node = spin.current;
    if (!node) return;
    node.style.transition = animate ? "transform 700ms cubic-bezier(.22,.85,.3,1)" : "none";
    node.style.transform = `rotateY(${deg.toFixed(2)}deg)`;
  };

  const turnTo = (next: "front" | "back") => {
    const base = Math.round(angle.current / 360) * 360;
    let target = base + (next === "back" ? 180 : 0);
    if (Math.abs(target - angle.current) > 180) target -= 360 * Math.sign(target - angle.current);
    angle.current = target;
    setSide(next);
    apply(target, true);
  };

  return (
    <div className="flex flex-col gap-4">
      <div
        className="relative aspect-[3/4] w-full cursor-grab touch-pan-y select-none overflow-hidden rounded-2xl bg-surface active:cursor-grabbing [perspective:1300px]"
        onPointerDown={(event) => {
          if (event.button !== 0) return;
          drag.current = { x: event.clientX, start: angle.current, moved: false };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          const d = drag.current;
          if (!d) return;
          const dx = event.clientX - d.x;
          if (!d.moved && Math.abs(dx) < 4) return;
          d.moved = true;
          angle.current = d.start + dx * 0.55;
          apply(angle.current, false);
        }}
        onPointerUp={() => {
          const d = drag.current;
          drag.current = null;
          if (!d) return;
          if (!d.moved) {
            turnTo(side === "front" ? "back" : "front");
            return;
          }
          const facing = ((angle.current % 360) + 360) % 360;
          turnTo(facing > 90 && facing < 270 ? "back" : "front");
        }}
        onPointerCancel={() => {
          drag.current = null;
          turnTo(side);
        }}
      >
        <div aria-hidden="true" className="absolute inset-x-[18%] bottom-[5%] h-6 rounded-[50%] bg-foreground/10 blur-md" />
        <div ref={spin} className="absolute inset-[6%] [transform-style:preserve-3d]" style={{ transform: "rotateY(0deg)" }}>
          <img
            src={product.image}
            alt={`${product.name}, frente`}
            draggable={false}
            decoding="async"
            className="pointer-events-none absolute inset-0 size-full object-contain [backface-visibility:hidden]"
          />
          <img
            src={product.backImage}
            alt={`${product.name}, espalda`}
            draggable={false}
            decoding="async"
            className="pointer-events-none absolute inset-0 size-full object-contain [backface-visibility:hidden] [transform:rotateY(180deg)]"
          />
        </div>
        <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-background/80 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground backdrop-blur-sm">
          Vista 360°
        </span>
      </div>
      <div className="flex items-center justify-between">
        <div role="group" aria-label="Frente / Espalda" className="inline-flex gap-6">
          {(["front", "back"] as const).map((face) => (
            <button
              key={face}
              type="button"
              aria-pressed={side === face}
              onClick={() => turnTo(face)}
              className={`relative pb-1.5 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring ${side === face ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              {face === "front" ? "Frente" : "Espalda"}
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-0 h-px origin-left bg-foreground transition-transform duration-300 ${side === face ? "scale-x-100" : "scale-x-0"}`}
              />
            </button>
          ))}
        </div>
        <span className="text-[11px] text-muted-foreground">Arrastrá para girar</span>
      </div>
    </div>
  );
}

export function QuickView({ product, initialSize, onClose }: { product: Product | null; initialSize: Size | null; onClose: () => void }) {
  const { add } = useCartActions();
  const [size, setSize] = React.useState<Size | null>(initialSize);
  const [missing, setMissing] = React.useState(false);
  const [added, setAdded] = React.useState(false);

  React.useEffect(() => {
    setSize(initialSize);
    setMissing(false);
    setAdded(false);
  }, [product, initialSize]);

  React.useEffect(() => {
    if (!added) return;
    const timer = window.setTimeout(() => setAdded(false), 1800);
    return () => window.clearTimeout(timer);
  }, [added]);

  return (
    <Dialog open={product !== null} onClose={onClose} title={product?.name ?? ""} eyebrow={product?.material} size="lg">
      {product && (
        <div className="grid gap-7 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] md:gap-10">
          <Turntable key={product.id} product={product} />
          <div className="flex flex-col gap-5">
            <p className="text-2xl font-medium tracking-tight">{formatPrice(product.price)}</p>
            {product.description && <p className="text-sm leading-relaxed text-muted-foreground">{product.description}</p>}
            {product.details && (
              <ul className="flex flex-wrap gap-2">
                {product.details.map((detail) => (
                  <li key={detail} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
                    {detail}
                  </li>
                ))}
              </ul>
            )}
            <div className="flex flex-col gap-2 border-t border-border pt-5">
              <span className={`text-[11px] font-medium uppercase tracking-[0.2em] ${missing && !size ? "text-foreground" : "text-muted-foreground"}`}>
                {missing && !size ? "Elegí tu talle" : "Talle"}
              </span>
              <SizePicker
                label={`Talle de ${product.name}`}
                value={size}
                invalid={missing && !size}
                onChange={(next) => {
                  setSize(next);
                  setMissing(false);
                }}
              />
            </div>
            <button
              type="button"
              data-autofocus
              onClick={() => {
                if (!size) {
                  setMissing(true);
                  return;
                }
                add(product.id, size);
                setAdded(true);
              }}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background outline-none transition-transform hover:-translate-y-px focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              {added ? (
                <>
                  <Check aria-hidden="true" className="size-4" /> Agregado al carrito
                </>
              ) : (
                "Agregar al carrito"
              )}
            </button>
            <p className="text-xs leading-relaxed text-muted-foreground">Envío gratis desde $120 · Cambios sin costo por 30 días · Hasta 6 cuotas sin recargo</p>
          </div>
        </div>
      )}
    </Dialog>
  );
}
