"use client";

import * as React from "react";
import { getProduct, type Size } from "@/lib/products";

export interface CartLine {
  key: string;
  id: string;
  size: Size;
  qty: number;
}

interface CartState {
  lines: CartLine[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  checkoutOpen: boolean;
  toast: { id: number; text: string } | null;
}

interface CartActions {
  add: (id: string, size: Size, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  openCart: () => void;
  closeCart: () => void;
  openCheckout: () => void;
  closeCheckout: () => void;
  dismissToast: () => void;
}

const STORAGE_KEY = "kova-cart-v1";
const StateContext = React.createContext<CartState | null>(null);
const ActionsContext = React.createContext<CartActions | null>(null);

function readStored(): CartLine[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (line): line is CartLine =>
        typeof line === "object" && line !== null && typeof line.id === "string" && typeof line.qty === "number" && Boolean(getProduct(line.id)),
    );
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = React.useState<CartLine[]>([]);
  const [isOpen, setOpen] = React.useState(false);
  const [checkoutOpen, setCheckoutOpen] = React.useState(false);
  const [toast, setToast] = React.useState<CartState["toast"]>(null);
  const hydrated = React.useRef(false);

  React.useEffect(() => {
    const stored = readStored();
    if (stored.length) setLines(stored);
    hydrated.current = true;
  }, []);

  React.useEffect(() => {
    if (!hydrated.current) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* almacenamiento no disponible: el carrito sigue funcionando en memoria */
    }
  }, [lines]);

  React.useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const actions = React.useMemo<CartActions>(
    () => ({
      add: (id, size, qty = 1) => {
        const product = getProduct(id);
        if (!product) return;
        const key = `${id}__${size}`;
        setLines((old) => {
          const found = old.find((line) => line.key === key);
          if (found) return old.map((line) => (line.key === key ? { ...line, qty: Math.min(20, line.qty + qty) } : line));
          return [...old, { key, id, size, qty }];
        });
        setToast({ id: Date.now(), text: `${product.name} · Talle ${size}` });
      },
      setQty: (key, qty) =>
        setLines((old) => (qty <= 0 ? old.filter((line) => line.key !== key) : old.map((line) => (line.key === key ? { ...line, qty: Math.min(20, qty) } : line)))),
      remove: (key) => setLines((old) => old.filter((line) => line.key !== key)),
      clear: () => setLines([]),
      openCart: () => {
        setToast(null);
        setOpen(true);
      },
      closeCart: () => setOpen(false),
      openCheckout: () => setCheckoutOpen(true),
      closeCheckout: () => setCheckoutOpen(false),
      dismissToast: () => setToast(null),
    }),
    [],
  );

  const state = React.useMemo<CartState>(() => {
    let count = 0;
    let subtotal = 0;
    for (const line of lines) {
      const product = getProduct(line.id);
      if (!product) continue;
      count += line.qty;
      subtotal += product.price * line.qty;
    }
    return { lines, count, subtotal, isOpen, checkoutOpen, toast };
  }, [lines, isOpen, checkoutOpen, toast]);

  return (
    <ActionsContext.Provider value={actions}>
      <StateContext.Provider value={state}>{children}</StateContext.Provider>
    </ActionsContext.Provider>
  );
}

export function useCart() {
  const value = React.useContext(StateContext);
  if (!value) throw new Error("useCart debe usarse dentro de <CartProvider>");
  return value;
}

/** Acciones estables: los componentes que solo agregan no se vuelven a renderizar cuando cambia el carrito. */
export function useCartActions() {
  const value = React.useContext(ActionsContext);
  if (!value) throw new Error("useCartActions debe usarse dentro de <CartProvider>");
  return value;
}
