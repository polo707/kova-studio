"use client";

import * as React from "react";
import { getProduct } from "@/lib/products";
import { delay } from "@/lib/motion";
import { CONTAINER } from "@/lib/ui";

const PILLARS = [
  {
    n: "01",
    title: "Algodón pesado, de 240 a 400 gsm",
    text: "Tejidos con cuerpo que caen bien desde la primera puesta y mantienen la forma lavado tras lavado. Ninguna remera se transparenta.",
    productId: "bone-tee",
  },
  {
    n: "02",
    title: "Moldería propia",
    text: "Cada calce se dibuja y se prueba en el taller sobre cuerpos reales antes de cortar una sola pieza: hombros, largos y puños pensados para usarse.",
    productId: "oxford-sky",
  },
  {
    n: "03",
    title: "Producción en tiradas cortas",
    text: "Producimos poco y seguido. Menos stock parado, más control en cada costura y prendas que no vas a ver repetidas en todos lados.",
    productId: "cardigan-olive",
  },
];

const WEIGHTS = [
  { label: "Marinera manga larga", gsm: 220 },
  { label: "Remera pesada", gsm: 240 },
  { label: "Remera gráfica y oversize", gsm: 240 },
  { label: "Buzos de frisa", gsm: 400 },
];

export function QualitySection() {
  const [active, setActive] = React.useState(0);
  const rows = React.useRef<(HTMLLIElement | null)[]>([]);

  React.useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = Number((entry.target as HTMLElement).dataset.index);
          if (!Number.isNaN(index)) setActive(index);
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    rows.current.forEach((row) => row && io.observe(row));
    return () => io.disconnect();
  }, []);

  return (
    <section id="calidad" className="border-t border-border bg-background">
      <div className={`${CONTAINER} py-24 md:py-36`}>
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          {/* Visual fijo: cambia de prenda a medida que pasan los pilares (solo desktop). */}
          <div className="hidden md:col-span-5 md:block">
            <div className="sticky top-24">
              <div data-reveal="scale" className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-surface">
                {PILLARS.map((pillar, i) => {
                  const product = getProduct(pillar.productId);
                  if (!product) return null;
                  return (
                    <img
                      key={pillar.n}
                      src={product.image}
                      alt={i === active ? product.name : ""}
                      loading="lazy"
                      decoding="async"
                      className={`absolute inset-[10%] size-[80%] object-contain transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${
                        i === active ? "scale-100 opacity-100" : "scale-[0.96] opacity-0"
                      }`}
                    />
                  );
                })}
                <div className="absolute inset-x-6 bottom-6 flex items-center justify-between text-[13px]">
                  <span className="text-muted-foreground">{getProduct(PILLARS[active]?.productId ?? "")?.name}</span>
                  <span className="font-mono tabular-nums text-muted-foreground">
                    {PILLARS[active]?.n} / 0{PILLARS.length}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="min-w-0 md:col-span-6 md:col-start-7">
            <p data-reveal className="text-[14px] text-muted-foreground">
              Cómo hacemos cada prenda
            </p>
            <h2
              data-reveal
              style={delay(1)}
              className="mt-4 text-balance text-[34px] font-medium leading-[1.05] tracking-[-0.03em] [overflow-wrap:break-word] md:text-[52px]"
            >
              Hecho para durar, no para una temporada.
            </h2>

            <ol className="mt-12 md:mt-6">
              {PILLARS.map((pillar, i) => {
                const product = getProduct(pillar.productId);
                return (
                  <li
                    key={pillar.n}
                    ref={(node) => {
                      rows.current[i] = node;
                    }}
                    data-index={i}
                    className="border-t border-border py-9 first:border-t-0 md:flex md:min-h-[52vh] md:items-center md:border-t-0 md:py-0"
                  >
                    <div data-reveal className="w-full">
                      <div className={`transition-opacity duration-500 ease-out ${i === active ? "md:opacity-100" : "md:opacity-35"}`}>
                      {product && (
                        <div className="relative mb-7 aspect-[4/3] overflow-hidden rounded-[22px] bg-surface md:hidden">
                          <img src={product.image} alt={product.name} loading="lazy" decoding="async" className="absolute inset-[8%] size-[84%] object-contain" />
                        </div>
                      )}
                      <span className="font-mono text-[13px] tabular-nums text-muted-foreground">{pillar.n}</span>
                      <h3 className="mt-3 text-[24px] font-medium leading-tight tracking-[-0.02em] md:text-[28px]">{pillar.title}</h3>
                      <p className="mt-3 max-w-[48ch] text-[16px] leading-relaxed text-muted-foreground text-pretty">{pillar.text}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>

            <div data-reveal className="mt-10 rounded-[22px] bg-surface p-6 sm:p-8 md:mt-4">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-[17px] font-medium">Peso de cada tejido</h3>
                <span className="text-[13px] text-muted-foreground">gramos por m²</span>
              </div>
              <ul className="mt-6 flex flex-col gap-5">
                {WEIGHTS.map((weight, i) => (
                  <li key={weight.label}>
                    <div className="flex items-baseline justify-between text-[14px]">
                      <span>{weight.label}</span>
                      <span className="tabular-nums text-muted-foreground">{weight.gsm} gsm</span>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-background">
                      <div data-bar className="h-full rounded-full bg-foreground" style={{ ["--w" as string]: weight.gsm / 400, ...delay(i + 1, 120) }} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
