"use client";

import * as React from "react";
import { Check, Plus, RotateCw } from "lucide-react";
import { CATEGORIES, PRODUCTS, SIZES, formatPrice, getProduct, type CategoryId, type Product, type Size } from "@/lib/products";
import { useCartActions } from "@/components/cart/cart-context";
import { QuickView } from "@/components/store/quick-view";
import { delay } from "@/lib/motion";
import { CONTAINER } from "@/lib/ui";

type Filter = "todas" | CategoryId;

const ProductCard = React.memo(function ProductCard({
  product,
  index,
  onQuickView,
}: {
  product: Product;
  index: number;
  onQuickView: (product: Product) => void;
}) {
  const { add } = useCartActions();
  const [flipped, setFlipped] = React.useState(false);
  const [panel, setPanel] = React.useState(false);
  const [added, setAdded] = React.useState<Size | null>(null);

  React.useEffect(() => {
    if (!added) return;
    const timer = window.setTimeout(() => {
      setAdded(null);
      setPanel(false);
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [added]);

  const quickAdd = (size: Size) => {
    add(product.id, size);
    setAdded(size);
  };

  return (
    <article data-reveal style={delay(index % 4)} className="group/card flex min-w-0 flex-col">
      <div className="relative aspect-[3/4] overflow-hidden rounded-[20px] bg-surface">
        <button
          type="button"
          onClick={() => onQuickView(product)}
          aria-label={`Vista 360° de ${product.name}`}
          className="absolute inset-0 outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
        >
          <img
            src={product.image}
            alt={product.name}
            width={200}
            height={310}
            loading="lazy"
            decoding="async"
            draggable={false}
            className={`pointer-events-none absolute inset-[8%] size-[84%] object-contain transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none group-hover/card:scale-[1.035] group-hover/card:opacity-0 ${
              flipped ? "opacity-0" : "opacity-100"
            }`}
          />
          <img
            src={product.backImage}
            alt=""
            width={200}
            height={310}
            loading="lazy"
            decoding="async"
            draggable={false}
            className={`pointer-events-none absolute inset-[8%] size-[84%] object-contain transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none group-hover/card:scale-[1.035] group-hover/card:opacity-100 ${
              flipped ? "opacity-100" : "opacity-0"
            }`}
          />
        </button>

        <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-background/90 px-2.5 py-1 text-[11px] text-muted-foreground">{product.details?.[0]}</span>

        <button
          type="button"
          onClick={() => setFlipped((value) => !value)}
          aria-pressed={flipped}
          aria-label={flipped ? `Ver frente de ${product.name}` : `Ver espalda de ${product.name}`}
          className="absolute right-3 top-3 inline-flex size-8 items-center justify-center rounded-full bg-background/90 text-foreground outline-none transition-transform duration-200 ease-out active:scale-90 focus-visible:outline-2 focus-visible:outline-ring"
        >
          <RotateCw aria-hidden="true" className={`size-3.5 transition-transform duration-500 ease-out ${flipped ? "rotate-180" : ""}`} strokeWidth={1.8} />
        </button>

        {/* Agregar rápido: aparece al pasar el cursor (desktop) o con el botón + (celular). */}
        <div
          className={`absolute inset-x-2.5 bottom-2.5 rounded-2xl bg-background/95 p-2.5 shadow-[0_8px_24px_-12px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)] transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none ${
            panel ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
          } [@media(hover:hover)]:group-hover/card:pointer-events-auto [@media(hover:hover)]:group-hover/card:translate-y-0 [@media(hover:hover)]:group-hover/card:opacity-100 group-has-[:focus-visible]/card:pointer-events-auto group-has-[:focus-visible]/card:translate-y-0 group-has-[:focus-visible]/card:opacity-100`}
        >
          <p aria-live="polite" className="flex h-5 items-center justify-center gap-1.5 text-[12px] text-muted-foreground">
            {added ? (
              <span key="ok" className="inline-flex items-center gap-1 font-medium text-foreground animate-in fade-in [animation-duration:200ms]">
                <Check aria-hidden="true" className="size-3.5" /> Talle {added} agregado
              </span>
            ) : (
              <span key="label">Agregar talle</span>
            )}
          </p>
          <div className="mt-1.5 grid grid-cols-4 gap-1.5">
            {SIZES.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => quickAdd(size)}
                aria-label={`Agregar ${product.name} talle ${size}`}
                className={`h-9 rounded-xl text-[12px] font-medium outline-none transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-ring ${
                  added === size ? "bg-foreground text-background" : "bg-surface text-foreground hover:bg-foreground hover:text-background"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPanel((open) => !open)}
          aria-expanded={panel}
          aria-label={panel ? "Cerrar talles" : `Agregar ${product.name} al carrito`}
          className={`absolute bottom-3 right-3 inline-flex size-9 items-center justify-center rounded-full bg-foreground text-background shadow-md outline-none transition-[opacity,transform] duration-300 ease-out active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [@media(hover:hover)]:hidden ${
            panel ? "pointer-events-none scale-75 opacity-0" : "scale-100 opacity-100"
          }`}
        >
          <Plus aria-hidden="true" className="size-4" strokeWidth={2} />
        </button>
      </div>

      <button type="button" onClick={() => onQuickView(product)} className="mt-4 flex flex-col text-left outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
        <span className="flex w-full items-start justify-between gap-3">
          <span className="text-[14px] font-medium leading-snug sm:text-[15px]">{product.name}</span>
          <span className="shrink-0 text-[14px] font-medium tabular-nums sm:text-[15px]">{formatPrice(product.price)}</span>
        </span>
        <span className="mt-1.5 flex items-center gap-2 text-[13px] text-muted-foreground">
          <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full ring-1 ring-foreground/15" style={{ background: product.color }} />
          {product.material}
        </span>
      </button>
    </article>
  );
});

function EditorialTile() {
  const hoodie = getProduct("hoodie-heather");
  return (
    <div data-reveal style={delay(1)} className="group/tile relative col-span-2 flex min-h-[340px] overflow-hidden rounded-[20px] bg-foreground text-background">
      <div className="relative z-10 flex max-w-[64%] flex-col justify-between gap-8 p-7 sm:max-w-[22rem] sm:p-9">
        <p className="text-[14px] text-background/60">Probador en la pantalla</p>
        <div>
          <p className="text-balance text-[28px] font-medium leading-[1.05] tracking-[-0.03em] sm:text-[36px] lg:text-[40px]">Girá cada prenda antes de llevarla.</p>
          <p className="mt-4 max-w-[30ch] text-[15px] leading-relaxed text-background/65">En el perchero ves el frente, la espalda y el perfil de las diez piezas.</p>
        </div>
        <a
          href="#perchero"
          className="inline-flex h-11 w-fit items-center rounded-full bg-background px-5 text-sm font-medium text-foreground outline-none transition-transform duration-200 ease-out hover:-translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
        >
          Volver al perchero
        </a>
      </div>
      {hoodie && (
        <img
          src={hoodie.backImage}
          alt=""
          width={200}
          height={310}
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute -right-[18%] bottom-[-6%] h-[78%] w-auto sm:-right-[4%] sm:bottom-[-14%] sm:h-[112%] rotate-[-7deg] object-contain opacity-90 transition-transform duration-1000 ease-out group-hover/tile:rotate-[-3deg] group-hover/tile:scale-[1.03] motion-reduce:transition-none sm:-right-[4%]"
        />
      )}
    </div>
  );
}

export function Catalog() {
  const [filter, setFilter] = React.useState<Filter>("todas");
  const [quick, setQuick] = React.useState<Product | null>(null);
  const visible = React.useMemo(() => (filter === "todas" ? PRODUCTS : PRODUCTS.filter((product) => product.category === filter)), [filter]);
  const openQuick = React.useCallback((product: Product) => setQuick(product), []);
  const closeQuick = React.useCallback(() => setQuick(null), []);

  const items: React.ReactNode[] = visible.map((product, i) => <ProductCard key={product.id} product={product} index={i} onQuickView={openQuick} />);
  if (filter === "todas") items.splice(4, 0, <EditorialTile key="tile" />);

  return (
    <section id="coleccion" className="bg-background">
      <div className={`${CONTAINER} pb-24 pt-20 md:pb-36 md:pt-32`}>
        <div className="grid gap-8 md:grid-cols-12 md:items-end md:gap-8">
          <div className="min-w-0 md:col-span-7">
            <p data-reveal className="text-[14px] text-muted-foreground">
              Colección de temporada
            </p>
            <h2
              data-reveal
              style={delay(1)}
              className="mt-4 text-balance text-[34px] font-medium leading-[1.05] tracking-[-0.03em] [overflow-wrap:break-word] md:text-[52px]"
            >
              Diez piezas pensadas para combinarse entre sí.
            </h2>
          </div>
          <p data-reveal style={delay(2)} className="max-w-[40ch] text-[16px] leading-relaxed text-muted-foreground text-pretty md:col-span-4 md:col-start-9">
            Pasá el cursor o tocá el ícono de giro para ver la espalda. Con el + elegís talle y sumás al carrito.
          </p>
        </div>

        <div
          data-reveal
          style={delay(3)}
          className="sticky top-14 z-20 -mx-5 mt-12 flex items-center justify-between gap-4 border-b border-border bg-background/90 px-5 py-3 backdrop-blur-md sm:-mx-8 sm:px-8 md:mt-16 lg:-mx-16 lg:px-16"
        >
          <div role="group" aria-label="Filtrar por categoría" className="no-scrollbar flex min-w-0 gap-1.5 overflow-x-auto">
            {CATEGORIES.map((category) => {
              const active = filter === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(category.id)}
                  className={`h-9 shrink-0 rounded-full px-4 text-[14px] outline-none transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-ring ${
                    active ? "bg-foreground text-background" : "text-muted-foreground hover:bg-surface hover:text-foreground"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
          <p className="hidden shrink-0 text-[14px] tabular-nums text-muted-foreground sm:block" aria-live="polite">
            {visible.length} {visible.length === 1 ? "prenda" : "prendas"}
          </p>
        </div>

        <div key={filter} className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 md:mt-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-16">
          {items}
        </div>
      </div>

      <QuickView product={quick} initialSize={null} onClose={closeQuick} />
    </section>
  );
}
