"use client";

import * as React from "react";
import { Check } from "lucide-react";
import ClothingRailHero from "@/components/ui/product-rail-gallery";
import type { RailGarment } from "@/components/ui/product-rail-gallery";
import { PRODUCTS, formatPrice, getProduct, type Size } from "@/lib/products";
import { useCartActions } from "@/components/cart/cart-context";
import { SizePicker } from "@/components/store/size-picker";

const LABELS = { front: "Frente", back: "Espalda", close: "Cerrar", show: "Ver" };

function scrollToCatalog() {
  document.getElementById("coleccion")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

const ACTION = (
  <button
    type="button"
    onClick={scrollToCatalog}
    className="rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background shadow-sm outline-none transition-[transform,box-shadow] hover:-translate-y-px hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none"
  >
    Explorar colección
  </button>
);

function DetailPurchase({ item }: { item: RailGarment }) {
  const { add } = useCartActions();
  const product = getProduct(item.id);
  const [size, setSize] = React.useState<Size | null>(null);
  const [missing, setMissing] = React.useState(false);
  const [added, setAdded] = React.useState(false);

  React.useEffect(() => {
    if (!added) return;
    const timer = window.setTimeout(() => setAdded(false), 1800);
    return () => window.clearTimeout(timer);
  }, [added]);

  if (!product) return null;

  const onAdd = () => {
    if (!size) {
      setMissing(true);
      return;
    }
    add(product.id, size);
    setAdded(true);
  };

  return (
    <div className="mt-2 flex flex-col items-center gap-4 border-t border-border pt-5 md:items-start">
      <div className="flex w-full items-baseline justify-between gap-4">
        <span className="text-xl font-medium tracking-tight">{formatPrice(product.price)}</span>
        <span className="text-xs text-muted-foreground">Hasta 6 cuotas sin recargo</span>
      </div>
      <div className="flex w-full flex-col items-center gap-2 md:items-start">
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
        onClick={onAdd}
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background outline-none transition-[transform,opacity] hover:-translate-y-px focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none"
      >
        {added ? (
          <>
            <Check aria-hidden="true" className="size-4" /> Agregado al carrito
          </>
        ) : (
          "Agregar al carrito"
        )}
      </button>
    </div>
  );
}

function renderDetailAction(item: RailGarment) {
  return <DetailPurchase key={item.id} item={item} />;
}

/** El perchero no consume el estado del carrito: no se vuelve a renderizar al agregar prendas. */
export const Hero = React.memo(function Hero() {
  return (
    <div id="perchero" data-rail-demo className="flex min-h-svh w-full items-center justify-center bg-background pt-14 text-foreground">
      <ClothingRailHero
        items={PRODUCTS}
        hanger="none"
        eyebrow="NUEVA TEMPORADA · 10 PIEZAS EN PERCHERO"
        heading="Un perchero interactivo, directo en tu tienda."
        caption="Deslizá sobre el barral, mové una percha o tocá una prenda para girarla."
        autoplay={true}
        labels={LABELS}
        action={ACTION}
        renderDetailAction={renderDetailAction}
      />
    </div>
  );
});
