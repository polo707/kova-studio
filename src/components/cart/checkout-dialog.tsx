"use client";

import * as React from "react";
import { Check, CreditCard, Lock, Wallet } from "lucide-react";
import { Dialog } from "@/components/store/dialog";
import { useCart, useCartActions } from "@/components/cart/cart-context";
import { formatPrice, getProduct } from "@/lib/products";
import { STORE } from "@/lib/store-config";

const METHODS = [
  { id: "card", label: "Tarjeta de crédito o débito", hint: `Hasta ${STORE.installments} cuotas sin recargo`, icon: CreditCard },
  { id: "mp", label: "Mercado Pago", hint: "Dinero en cuenta, tarjetas guardadas o QR", icon: Wallet },
] as const;

export function CheckoutDialog() {
  const { lines, subtotal, checkoutOpen } = useCart();
  const { closeCheckout } = useCartActions();
  const [method, setMethod] = React.useState<(typeof METHODS)[number]["id"]>("card");
  const [step, setStep] = React.useState<"summary" | "ready">("summary");

  React.useEffect(() => {
    if (checkoutOpen) setStep("summary");
  }, [checkoutOpen]);

  const freeShipping = subtotal >= STORE.freeShippingFrom;
  const installment = subtotal / STORE.installments;

  return (
    <Dialog open={checkoutOpen} onClose={closeCheckout} title={step === "summary" ? "Resumen del pedido" : "Pago listo para conectar"} eyebrow="Pago seguro" zIndex="z-[80]">
      {step === "summary" ? (
        <div className="flex flex-col gap-6">
          <ul className="flex flex-col divide-y divide-border rounded-2xl border border-border bg-card">
            {lines.map((line) => {
              const product = getProduct(line.id);
              if (!product) return null;
              return (
                <li key={line.key} className="flex items-center gap-3 px-4 py-3">
                  <span className="relative aspect-[3/4] w-10 shrink-0 overflow-hidden rounded-md bg-surface">
                    <img src={product.image} alt="" decoding="async" className="absolute inset-[6%] size-[88%] object-contain" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13px] font-medium">{product.name}</span>
                    <span className="block text-xs text-muted-foreground">
                      Talle {line.size} × {line.qty}
                    </span>
                  </span>
                  <span className="text-[13px] font-medium">{formatPrice(product.price * line.qty)}</span>
                </li>
              );
            })}
          </ul>

          <dl className="flex flex-col gap-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Subtotal</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Envío</dt>
              <dd>{freeShipping ? "Gratis" : "Se calcula según tu zona"}</dd>
            </div>
            <div className="flex justify-between border-t border-border pt-3 text-base font-medium">
              <dt>Total</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <p className="text-xs text-muted-foreground">
              o {STORE.installments} cuotas de {formatPrice(Math.round(installment * 100) / 100)} sin recargo
            </p>
          </dl>

          <fieldset className="flex flex-col gap-2.5">
            <legend className="mb-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">Medio de pago</legend>
            {METHODS.map(({ id, label, hint, icon: Icon }) => {
              const selected = method === id;
              return (
                <label
                  key={id}
                  className={`flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3.5 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring ${
                    selected ? "border-foreground bg-card" : "border-border bg-card hover:border-foreground/40"
                  }`}
                >
                  <input type="radio" name="metodo" value={id} checked={selected} onChange={() => setMethod(id)} className="sr-only" />
                  <Icon aria-hidden="true" className="size-5 shrink-0" strokeWidth={1.5} />
                  <span className="flex-1">
                    <span className="block text-sm font-medium">{label}</span>
                    <span className="block text-xs text-muted-foreground">{hint}</span>
                  </span>
                  <span aria-hidden="true" className={`inline-flex size-5 items-center justify-center rounded-full border ${selected ? "border-foreground bg-foreground text-background" : "border-border"}`}>
                    {selected && <Check className="size-3" strokeWidth={2.4} />}
                  </span>
                </label>
              );
            })}
          </fieldset>

          <button
            type="button"
            data-autofocus
            onClick={() => setStep("ready")}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground text-sm font-medium text-background outline-none transition-transform hover:-translate-y-px focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <Lock aria-hidden="true" className="size-4" strokeWidth={1.8} /> Continuar al pago · {formatPrice(subtotal)}
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-5 py-4 text-center">
          <span className="inline-flex size-14 items-center justify-center rounded-full bg-foreground text-background">
            <Check aria-hidden="true" className="size-6" strokeWidth={2} />
          </span>
          <p className="max-w-[36ch] text-sm leading-relaxed text-muted-foreground">
            En este paso se conecta el cobro en línea con {method === "mp" ? "Mercado Pago" : "tu procesador de tarjetas"} (o Stripe, dLocal y otras
            pasarelas), con confirmación automática del pedido y del stock. Mientras tanto, podés cerrar tu compra por WhatsApp.
          </p>
          <div className="w-full rounded-2xl bg-surface px-5 py-4 text-left text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total a cobrar</span>
              <span className="font-medium">{formatPrice(subtotal)}</span>
            </div>
            <div className="mt-1.5 flex justify-between">
              <span className="text-muted-foreground">Medio</span>
              <span className="font-medium">{method === "mp" ? "Mercado Pago" : "Tarjeta"}</span>
            </div>
          </div>
          <div className="flex w-full flex-col gap-2.5 sm:flex-row">
            <button
              type="button"
              onClick={() => setStep("summary")}
              className="inline-flex h-11 flex-1 items-center justify-center rounded-full border border-border text-sm font-medium outline-none hover:border-foreground/50 focus-visible:ring-2 focus-visible:ring-ring"
            >
              Volver
            </button>
            <button
              type="button"
              data-autofocus
              onClick={closeCheckout}
              className="inline-flex h-11 flex-1 items-center justify-center rounded-full bg-foreground text-sm font-medium text-background outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </Dialog>
  );
}
