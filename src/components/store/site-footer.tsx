"use client";

import * as React from "react";
import { Dialog } from "@/components/store/dialog";
import { SizeGuideButton } from "@/components/store/size-guide";
import { STORE, whatsappLink } from "@/lib/store-config";
import { delay } from "@/lib/motion";
import { CONTAINER } from "@/lib/ui";

const linkClass =
  "text-[15px] text-foreground/80 outline-none transition-colors duration-200 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

const WORDMARK = "KOVA STUDIO".split("");

export function SiteFooter() {
  const [policy, setPolicy] = React.useState(false);
  const close = React.useCallback(() => setPolicy(false), []);

  return (
    <footer className="mt-6 overflow-hidden border-t border-border bg-surface sm:mt-8">
      <div className={`${CONTAINER} pt-16 md:pt-24`}>
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <p data-reveal className="max-w-[30ch] text-balance text-[24px] font-medium leading-[1.15] tracking-[-0.02em] md:col-span-5 md:text-[28px]">
            Básicos de algodón pesado, hechos en tiradas cortas en {STORE.city}.
          </p>

          <nav aria-label="Tienda" data-reveal style={delay(1)} className="md:col-span-2 md:col-start-7">
            <p className="text-[14px] text-muted-foreground">Tienda</p>
            <ul className="mt-4 flex flex-col gap-3">
              <li><a href="#perchero" className={linkClass}>Perchero</a></li>
              <li><a href="#coleccion" className={linkClass}>Colección</a></li>
              <li><a href="#calidad" className={linkClass}>Calidad</a></li>
              <li><a href="#envios" className={linkClass}>Envíos</a></li>
            </ul>
          </nav>

          <nav aria-label="Ayuda" data-reveal style={delay(2)} className="md:col-span-2">
            <p className="text-[14px] text-muted-foreground">Ayuda</p>
            <ul className="mt-4 flex flex-col gap-3">
              <li><SizeGuideButton className={`${linkClass} text-left`}>Guía de talles</SizeGuideButton></li>
              <li><button type="button" onClick={() => setPolicy(true)} className={`${linkClass} text-left`}>Cambios y devoluciones</button></li>
              <li>
                <a href={whatsappLink(`Hola ${STORE.name}! Tengo una consulta.`)} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  WhatsApp
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Redes sociales" data-reveal style={delay(3)} className="md:col-span-2">
            <p className="text-[14px] text-muted-foreground">Seguinos</p>
            <ul className="mt-4 flex flex-col gap-3">
              <li><a href={STORE.instagram} target="_blank" rel="noopener noreferrer" className={linkClass}>Instagram</a></li>
              <li><a href={STORE.tiktok} target="_blank" rel="noopener noreferrer" className={linkClass}>TikTok</a></li>
              <li><a href={STORE.pinterest} target="_blank" rel="noopener noreferrer" className={linkClass}>Pinterest</a></li>
            </ul>
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-border py-6 text-[13px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between md:mt-24">
          <p>© {new Date().getFullYear()} KOVA STUDIO, {STORE.city}</p>
          <p>Tarjetas, Mercado Pago y transferencia. Hasta {STORE.installments} cuotas sin recargo.</p>
        </div>

        {/* Wordmark a todo el ancho: las letras suben una por una al entrar en pantalla. */}
        <p
          aria-label="KOVA STUDIO"
          data-reveal="letters"
          className="-mb-[0.18em] flex select-none justify-between overflow-hidden whitespace-nowrap text-[length:min(12.6vw,186px)] font-semibold leading-[1] tracking-[-0.04em] text-foreground"
        >
          {WORDMARK.map((letter, i) => (
            <span key={i} aria-hidden="true" style={delay(i, 45)} className="inline-block">
              {letter === " " ? " " : letter}
            </span>
          ))}
        </p>
      </div>

      <Dialog open={policy} onClose={close} title="Cambios y devoluciones" eyebrow="Política de la tienda">
        <ul className="flex flex-col gap-4 text-sm leading-relaxed text-muted-foreground">
          <li><strong className="font-medium text-foreground">30 días para cambiar.</strong> Podés cambiar talle o prenda sin costo dentro de los 30 días de recibido tu pedido.</li>
          <li><strong className="font-medium text-foreground">Prenda sin uso.</strong> Tiene que estar sin lavar, sin uso y con su etiqueta original.</li>
          <li><strong className="font-medium text-foreground">Cómo hacerlo.</strong> Escribinos por WhatsApp con tu número de pedido y coordinamos el retiro o el cambio en el local.</li>
          <li><strong className="font-medium text-foreground">Devoluciones.</strong> Si no hay talle disponible para el cambio, te devolvemos el dinero por el mismo medio de pago.</li>
        </ul>
      </Dialog>
    </footer>
  );
}
