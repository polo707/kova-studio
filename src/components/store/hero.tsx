"use client";

import * as React from "react";
import { ArrowDown, Check } from "lucide-react";
import ClothingRailHero from "@/components/ui/product-rail-gallery";
import type { RailGarment } from "@/components/ui/product-rail-gallery";
import { PRODUCTS, formatPrice, getProduct, type Size } from "@/lib/products";
import { useCartActions } from "@/components/cart/cart-context";
import { SizePicker } from "@/components/store/size-picker";
import { STORE } from "@/lib/store-config";

const LABELS = { front: "Frente", back: "Espalda", close: "Cerrar", show: "Ver" };

function scrollToCatalog() {
  document.getElementById("coleccion")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

const ACTION = (
  <button
    type="button"
    onClick={scrollToCatalog}
    className="group/cta inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background shadow-sm outline-none transition-[transform,box-shadow] hover:-translate-y-px hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none"
  >
    Explorar colección
    <ArrowDown aria-hidden="true" className="size-4 animate-[kova-nudge_1.8s_cubic-bezier(.45,0,.55,1)_infinite] motion-reduce:animate-none" strokeWidth={1.8} />
  </button>
);

/** Bloque de compra dentro de la vista 3D. En el celular queda fijo abajo para no tapar la prenda. */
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
    <div className="sticky bottom-[-1.5rem] z-10 -mx-6 mt-1 border-t border-border bg-background/95 px-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 backdrop-blur-md md:static md:mx-0 md:mt-2 md:bg-transparent md:px-0 md:pb-0 md:pt-5 md:backdrop-blur-none">
      <div className="flex items-center justify-between gap-3">
        <div className="text-left">
          <p className="text-lg font-medium tabular-nums tracking-tight">{formatPrice(product.price)}</p>
          <p aria-live="polite" className={`text-[12px] ${missing && !size ? "font-medium text-foreground" : "text-muted-foreground"}`}>
            {missing && !size ? "Elegí tu talle" : `Hasta ${STORE.installments} cuotas sin recargo`}
          </p>
        </div>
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
      </div>
      <button
        type="button"
        onClick={onAdd}
        className="mt-3 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background outline-none transition-transform duration-200 ease-out hover:-translate-y-px active:scale-[0.99] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none"
      >
        {added ? (
          <span key="ok" className="inline-flex items-center gap-2 animate-in fade-in zoom-in-95 [animation-duration:220ms]">
            <Check aria-hidden="true" className="size-4" /> Agregado al carrito
          </span>
        ) : (
          <span key="add">Agregar al carrito</span>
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
    <div id="perchero" data-rail-demo className="flex min-h-svh w-full flex-col bg-background pt-14 text-foreground">
      <ClothingRailHero
        className="flex flex-1 flex-col justify-center"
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
