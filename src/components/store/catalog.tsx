"use client";

import * as React from "react";
import { Check, Eye, RotateCw } from "lucide-react";
import { CATEGORIES, PRODUCTS, formatPrice, type CategoryId, type Product, type Size } from "@/lib/products";
import { useCartActions } from "@/components/cart/cart-context";
import { SizePicker } from "@/components/store/size-picker";
import { QuickView } from "@/components/store/quick-view";

type Filter = "todas" | CategoryId;

const ProductCard = React.memo(function ProductCard({ product, onQuickView }: { product: Product; onQuickView: (product: Product, size: Size | null) => void }) {
  const { add } = useCartActions();
  const [flipped, setFlipped] = React.useState(false);
  const [size, setSize] = React.useState<Size | null>(null);
  const [missing, setMissing] = React.useState(false);
  const [added, setAdded] = React.useState(false);

  React.useEffect(() => {
    if (!added) return;
    const timer = window.setTimeout(() => setAdded(false), 1600);
    return () => window.clearTimeout(timer);
  }, [added]);

  const onAdd = () => {
    if (!size) {
      setMissing(true);
      return;
    }
    add(product.id, size);
    setAdded(true);
  };

  return (
    <article className="flex flex-col">
      <div className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-surface">
        <button
          type="button"
          onClick={() => onQuickView(product, size)}
          aria-label={`Vista 360° de ${product.name}`}
          className="absolute inset-0 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            decoding="async"
            draggable={false}
            className={`pointer-events-none absolute inset-[7%] size-[86%] object-contain transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none group-hover:scale-[1.02] group-hover:opacity-0 ${
              flipped ? "opacity-0" : "opacity-100"
            }`}
          />
          <img
            src={product.backImage}
            alt=""
            loading="lazy"
            decoding="async"
            draggable={false}
            className={`pointer-events-none absolute inset-[7%] size-[86%] object-contain transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none group-hover:scale-[1.02] group-hover:opacity-100 ${
              flipped ? "opacity-100" : "opacity-0"
            }`}
          />
        </button>
        <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-background/85 px-2 py-0.5 text-[10px] font-medium tracking-wide text-muted-foreground">
          {product.details?.[0]}
        </span>
        <button
          type="button"
          onClick={() => setFlipped((value) => !value)}
          aria-pressed={flipped}
          aria-label={flipped ? `Ver frente de ${product.name}` : `Ver espalda de ${product.name}`}
          className="absolute right-2.5 top-2.5 inline-flex size-8 items-center justify-center rounded-full bg-background/85 text-foreground shadow-sm outline-none transition-transform active:scale-95 focus-visible:ring-2 focus-visible:ring-ring"
        >
          <RotateCw aria-hidden="true" className={`size-3.5 transition-transform duration-500 ${flipped ? "rotate-180" : ""}`} strokeWidth={1.8} />
        </button>
        <span className="pointer-events-none absolute inset-x-3 bottom-3 hidden translate-y-1 items-center justify-center gap-1.5 rounded-full bg-background/90 py-2 text-[11px] font-medium opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-y-0 group-hover:opacity-100 [@media(hover:hover)]:flex">
          <Eye aria-hidden="true" className="size-3.5" strokeWidth={1.8} /> Vista rápida 360°
        </span>
      </div>

      <div className="mt-3.5 flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[13px] font-medium leading-snug sm:text-sm">{product.name}</h3>
          <span className="shrink-0 text-[13px] font-medium sm:text-sm">{formatPrice(product.price)}</span>
        </div>
        <p className="mt-0.5 text-[12px] text-muted-foreground">{product.material}</p>

        <div className="mt-3 flex flex-col gap-1.5">
          <SizePicker
            size="sm"
            label={`Talle de ${product.name}`}
            value={size}
            invalid={missing && !size}
            onChange={(next) => {
              setSize(next);
              setMissing(false);
            }}
          />
          <span aria-live="polite" className={`min-h-4 text-[11px] ${missing && !size ? "text-foreground" : "text-transparent"}`}>
            {missing && !size ? "Elegí un talle para agregar" : "·"}
          </span>
        </div>

        <div className="mt-auto flex gap-2 pt-1">
          <button
            type="button"
            onClick={onAdd}
            className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-foreground px-4 text-[13px] font-medium text-background outline-none transition-transform hover:-translate-y-px active:translate-y-0 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            {added ? (
              <>
                <Check aria-hidden="true" className="size-3.5" /> Agregado
              </>
            ) : (
              "Agregar"
            )}
          </button>
          <button
            type="button"
            onClick={() => onQuickView(product, size)}
            aria-label={`Vista rápida de ${product.name}`}
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-card outline-none transition-colors hover:border-foreground/50 focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Eye aria-hidden="true" className="size-4" strokeWidth={1.6} />
          </button>
        </div>
      </div>
    </article>
  );
});

export function Catalog() {
  const [filter, setFilter] = React.useState<Filter>("todas");
  const [quick, setQuick] = React.useState<{ product: Product; size: Size | null } | null>(null);
  const visible = React.useMemo(() => (filter === "todas" ? PRODUCTS : PRODUCTS.filter((product) => product.category === filter)), [filter]);
  const openQuick = React.useCallback((product: Product, size: Size | null) => setQuick({ product, size }), []);
  const closeQuick = React.useCallback(() => setQuick(null), []);

  return (
    <section id="coleccion" className="bg-background">
      <div className="mx-auto max-w-7xl px-5 pb-20 pt-16 sm:px-8 md:pb-28 md:pt-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-muted-foreground">Colección</p>
            <h2 className="mt-3 text-balance text-3xl font-medium tracking-tight sm:text-4xl">Básicos de temporada</h2>
            <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-muted-foreground">
              Diez piezas pensadas para combinarse entre sí. Pasá el cursor o tocá el ícono de giro para ver la espalda.
            </p>
          </div>
          <div role="group" aria-label="Filtrar por categoría" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0">
            {CATEGORIES.map((category) => {
              const active = filter === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(category.id)}
                  className={`h-9 shrink-0 rounded-full border px-4 text-[13px] outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-ring ${
                    active ? "border-foreground bg-foreground text-background" : "border-border bg-card text-foreground hover:border-foreground/50"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-8 text-[12px] text-muted-foreground" aria-live="polite">
          {visible.length} {visible.length === 1 ? "prenda" : "prendas"}
        </p>

        <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-14">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} onQuickView={openQuick} />
          ))}
        </div>
      </div>

      <QuickView product={quick?.product ?? null} initialSize={quick?.size ?? null} onClose={closeQuick} />
    </section>
  );
}
