"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { CreditCard, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart, useCartActions, type CartLine } from "@/components/cart/cart-context";
import { useModalBehavior } from "@/components/store/dialog";
import { formatPrice, getProduct } from "@/lib/products";
import { STORE, whatsappLink } from "@/lib/store-config";

function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.24-8.24 8.24Zm4.52-6.17c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.22-.16-.47-.29Z" />
    </svg>
  );
}

export function buildOrderMessage(lines: CartLine[], subtotal: number) {
  const rows = lines
    .map((line) => {
      const product = getProduct(line.id);
      if (!product) return null;
      return `• ${product.name} — Talle ${line.size} × ${line.qty} — ${formatPrice(product.price * line.qty)}`;
    })
    .filter(Boolean)
    .join("\n");
  const shipping = subtotal >= STORE.freeShippingFrom ? "Gratis" : "A coordinar";
  return [
    `Hola ${STORE.name}! Quiero hacer este pedido:`,
    "",
    rows,
    "",
    `Subtotal: ${formatPrice(subtotal)}`,
    `Envío: ${shipping}`,
    `Total: ${formatPrice(subtotal)}${shipping === "Gratis" ? "" : " + envío"}`,
    "",
    "¿Me confirman disponibilidad y forma de pago? Gracias.",
  ].join("\n");
}

function LineItem({ line }: { line: CartLine }) {
  const { setQty, remove } = useCartActions();
  const product = getProduct(line.id);
  if (!product) return null;
  return (
    <li className="flex gap-4 py-5">
      <div className="relative aspect-[3/4] w-20 shrink-0 overflow-hidden rounded-xl bg-surface">
        <img src={product.image} alt="" loading="lazy" decoding="async" className="absolute inset-[8%] size-[84%] object-contain" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{product.name}</p>
            <p className="mt-0.5 text-xs text-muted-foreground">Talle {line.size} · {formatPrice(product.price)}</p>
          </div>
          <p className="shrink-0 text-sm font-medium">{formatPrice(product.price * line.qty)}</p>
        </div>
        <div className="mt-auto flex items-center justify-between pt-3">
          <div className="inline-flex items-center rounded-full border border-border">
            <button
              type="button"
              aria-label={`Quitar una unidad de ${product.name}`}
              onClick={() => setQty(line.key, line.qty - 1)}
              className="inline-flex size-8 items-center justify-center rounded-full outline-none transition-colors hover:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Minus aria-hidden="true" className="size-3.5" strokeWidth={1.8} />
            </button>
            <span className="w-7 text-center text-xs font-medium tabular-nums" aria-label={`Cantidad ${line.qty}`}>
              {line.qty}
            </span>
            <button
              type="button"
              aria-label={`Sumar una unidad de ${product.name}`}
              onClick={() => setQty(line.key, line.qty + 1)}
              className="inline-flex size-8 items-center justify-center rounded-full outline-none transition-colors hover:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Plus aria-hidden="true" className="size-3.5" strokeWidth={1.8} />
            </button>
          </div>
          <button
            type="button"
            onClick={() => remove(line.key)}
            className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Trash2 aria-hidden="true" className="size-3.5" strokeWidth={1.6} /> Eliminar
          </button>
        </div>
      </div>
    </li>
  );
}

export function CartDrawer() {
  const { lines, count, subtotal, isOpen } = useCart();
  const { closeCart, openCheckout } = useCartActions();
  const panel = React.useRef<HTMLDivElement | null>(null);
  const [mounted, setMounted] = React.useState(false);
  useModalBehavior(isOpen, closeCart, panel);

  React.useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const remaining = Math.max(0, STORE.freeShippingFrom - subtotal);
  const progress = Math.min(1, subtotal / STORE.freeShippingFrom);
  const empty = lines.length === 0;

  return createPortal(
    <div className={`fixed inset-0 z-[70] ${isOpen ? "" : "pointer-events-none"}`} aria-hidden={!isOpen} inert={!isOpen}>
      <div
        aria-hidden="true"
        onClick={closeCart}
        className={`absolute inset-0 bg-foreground/25 transition-opacity duration-300 motion-reduce:transition-none ${isOpen ? "opacity-100" : "opacity-0"}`}
      />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label="Carrito"
        tabIndex={-1}
        className={`absolute inset-y-0 right-0 flex w-full max-w-[420px] flex-col bg-background shadow-2xl outline-none transition-transform duration-[400ms] ease-[cubic-bezier(.22,.85,.3,1)] will-change-transform motion-reduce:transition-none ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-border px-6">
          <p className="text-sm font-medium">
            Tu carrito <span className="text-muted-foreground">({count})</span>
          </p>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Cerrar carrito"
            className="-mr-2 inline-flex size-10 items-center justify-center rounded-full text-muted-foreground outline-none transition-colors hover:bg-foreground/5 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X aria-hidden="true" className="size-5" strokeWidth={1.6} />
          </button>
        </div>

        {empty ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <span className="inline-flex size-14 items-center justify-center rounded-full bg-surface">
              <ShoppingBag aria-hidden="true" className="size-6" strokeWidth={1.4} />
            </span>
            <p className="text-base font-medium">Tu carrito está vacío</p>
            <p className="max-w-[28ch] text-sm text-muted-foreground">Elegí tus prendas en el perchero o en la colección.</p>
            <a
              href="#coleccion"
              onClick={closeCart}
              className="mt-2 inline-flex h-11 items-center rounded-full bg-foreground px-6 text-sm font-medium text-background outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Ver colección
            </a>
          </div>
        ) : (
          <>
            <div className="border-b border-border px-6 py-4">
              <p className="text-xs">
                {remaining > 0 ? (
                  <>
                    Te faltan <strong className="font-semibold">{formatPrice(remaining)}</strong> para el envío gratis
                  </>
                ) : (
                  <strong className="font-semibold">¡Tenés envío gratis!</strong>
                )}
              </p>
              <div
                className="mt-2.5 h-1 overflow-hidden rounded-full bg-surface"
                role="progressbar"
                aria-label="Progreso hacia el envío gratis"
                aria-valuemin={0}
                aria-valuemax={STORE.freeShippingFrom}
                aria-valuenow={Math.min(subtotal, STORE.freeShippingFrom)}
              >
                <div className="h-full origin-left rounded-full bg-foreground transition-transform duration-500 ease-out" style={{ transform: `scaleX(${progress})` }} />
              </div>
            </div>

            <ul className="flex-1 divide-y divide-border overflow-y-auto overscroll-contain px-6">
              {lines.map((line) => (
                <LineItem key={line.key} line={line} />
              ))}
            </ul>

            <div className="border-t border-border px-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-5">
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-muted-foreground">Subtotal</span>
                <span className="text-lg font-medium tracking-tight">{formatPrice(subtotal)}</span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                {remaining > 0 ? "Envío calculado al confirmar." : "Envío gratis incluido."} Hasta {STORE.installments} cuotas sin recargo.
              </p>
              <a
                href={whatsappLink(buildOrderMessage(lines, subtotal))}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground text-sm font-medium text-background outline-none transition-transform hover:-translate-y-px focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <WhatsAppGlyph className="size-[18px]" /> Finalizar pedido por WhatsApp
              </a>
              <button
                type="button"
                onClick={openCheckout}
                className="mt-2.5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-foreground/80 bg-transparent text-sm font-medium outline-none transition-colors hover:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-ring"
              >
                <CreditCard aria-hidden="true" className="size-4" strokeWidth={1.6} /> Pagar con tarjeta / Mercado Pago
              </button>
            </div>
          </>
        )}
      </div>
    </div>,
    document.body,
  );
}

export function CartToast() {
  const { toast } = useCart();
  const { openCart, dismissToast } = useCartActions();
  if (!toast) return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-[65] flex justify-center px-4">
      <div
        key={toast.id}
        role="status"
        className="pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-full bg-foreground py-2 pl-5 pr-2 text-background shadow-xl animate-in fade-in slide-in-from-bottom-3 [animation-duration:250ms]"
      >
        <span className="min-w-0 flex-1 truncate text-[13px]">
          <span className="opacity-70">Agregado:</span> {toast.text}
        </span>
        <button
          type="button"
          onClick={openCart}
          className="shrink-0 rounded-full bg-background px-3.5 py-1.5 text-xs font-medium text-foreground outline-none focus-visible:ring-2 focus-visible:ring-background"
        >
          Ver carrito
        </button>
        <button type="button" onClick={dismissToast} aria-label="Cerrar aviso" className="shrink-0 rounded-full p-1.5 opacity-70 outline-none hover:opacity-100">
          <X aria-hidden="true" className="size-3.5" />
        </button>
      </div>
    </div>
  );
}
