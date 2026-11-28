"use client";

import * as React from "react";
import { Dialog } from "@/components/store/dialog";
import { STORE, whatsappLink } from "@/lib/store-config";

const SIZE_ROWS = [
  { size: "S", chest: 52, length: 70, shoulder: 46 },
  { size: "M", chest: 55, length: 72, shoulder: 48 },
  { size: "L", chest: 58, length: 74, shoulder: 50 },
  { size: "XL", chest: 61, length: 76, shoulder: 52 },
];

type Panel = "talles" | "cambios" | null;

const linkClass = "text-sm text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:text-foreground";

export function SiteFooter() {
  const [panel, setPanel] = React.useState<Panel>(null);
  const close = React.useCallback(() => setPanel(null), []);

  return (
    <footer className="defer-render border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))]">
          <div>
            <p className="text-[13px] font-semibold tracking-[0.32em]">KOVA STUDIO</p>
            <p className="mt-4 max-w-[32ch] text-sm leading-relaxed text-muted-foreground">
              Básicos de algodón pesado y moldería propia, producidos en tiradas cortas en {STORE.city}.
            </p>
          </div>

          <nav aria-label="Tienda">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-muted-foreground">Tienda</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              <li><a href="#perchero" className={linkClass}>Perchero</a></li>
              <li><a href="#coleccion" className={linkClass}>Colección</a></li>
              <li><a href="#calidad" className={linkClass}>Calidad</a></li>
              <li><a href="#envios" className={linkClass}>Envíos</a></li>
            </ul>
          </nav>

          <nav aria-label="Ayuda">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-muted-foreground">Ayuda</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              <li><button type="button" onClick={() => setPanel("talles")} className={linkClass}>Guía de talles</button></li>
              <li><button type="button" onClick={() => setPanel("cambios")} className={linkClass}>Cambios y devoluciones</button></li>
              <li>
                <a href={whatsappLink(`Hola ${STORE.name}! Tengo una consulta.`)} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Atención por WhatsApp
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Redes sociales">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-muted-foreground">Seguinos</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              <li><a href={STORE.instagram} target="_blank" rel="noopener noreferrer" className={linkClass}>Instagram</a></li>
              <li><a href={STORE.tiktok} target="_blank" rel="noopener noreferrer" className={linkClass}>TikTok</a></li>
              <li><a href={STORE.pinterest} target="_blank" rel="noopener noreferrer" className={linkClass}>Pinterest</a></li>
            </ul>
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} KOVA STUDIO · {STORE.city}</p>
          <p>Tarjetas · Mercado Pago · Transferencia · Hasta {STORE.installments} cuotas sin recargo</p>
        </div>
      </div>

      <Dialog open={panel === "talles"} onClose={close} title="Guía de talles" eyebrow="Medidas en cm">
        <p className="text-sm leading-relaxed text-muted-foreground">Medidas de la prenda tomadas en plano. Si estás entre dos talles, elegí el más grande para un calce relajado.</p>
        <div className="mt-5 overflow-hidden rounded-2xl border border-border">
          <table className="w-full text-left text-sm">
            <thead className="bg-surface text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">Talle</th>
                <th scope="col" className="px-4 py-3 font-medium">Pecho</th>
                <th scope="col" className="px-4 py-3 font-medium">Largo</th>
                <th scope="col" className="px-4 py-3 font-medium">Hombro</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-card">
              {SIZE_ROWS.map((row) => (
                <tr key={row.size}>
                  <th scope="row" className="px-4 py-3 font-medium">{row.size}</th>
                  <td className="px-4 py-3 tabular-nums">{row.chest}</td>
                  <td className="px-4 py-3 tabular-nums">{row.length}</td>
                  <td className="px-4 py-3 tabular-nums">{row.shoulder}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-muted-foreground">Las piezas oversize llevan 4 cm extra de pecho y hombro caído.</p>
      </Dialog>

      <Dialog open={panel === "cambios"} onClose={close} title="Cambios y devoluciones" eyebrow="Política">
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
