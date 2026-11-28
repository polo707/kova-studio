import { CreditCard, MessageCircle, RefreshCw, Truck } from "lucide-react";
import { STORE } from "@/lib/store-config";

const TRUST = [
  { icon: Truck, title: "Envíos a todo el país", text: "En 24–48 h" },
  { icon: RefreshCw, title: "Cambios sin costo", text: "Durante 30 días" },
  { icon: MessageCircle, title: "Compra segura", text: "Atención directa por WhatsApp" },
  { icon: CreditCard, title: `Hasta ${STORE.installments} cuotas`, text: "Sin recargo" },
];

export function TrustBar() {
  return (
    <section aria-label="Beneficios" className="border-y border-border bg-background">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-y-5 px-5 py-6 sm:px-8 md:grid-cols-4 md:py-5">
        {TRUST.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex items-center gap-3 md:justify-center">
            <Icon aria-hidden="true" className="size-[18px] shrink-0 text-foreground" strokeWidth={1.5} />
            <span className="flex flex-col leading-tight">
              <span className="text-[13px] font-medium">{title}</span>
              <span className="text-[12px] text-muted-foreground">{text}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

const PILLARS = [
  {
    n: "01",
    title: "Algodón pesado, 240–400 gsm",
    text: "Tejidos con cuerpo que caen bien desde el primer uso y mantienen la forma lavado tras lavado. Nada de remeras que se transparentan.",
  },
  {
    n: "02",
    title: "Moldería propia",
    text: "Cada calce se dibuja y se prueba en el taller sobre cuerpos reales antes de cortar una sola pieza. Hombros, largos y puños pensados para usarse.",
  },
  {
    n: "03",
    title: "Producción en tiradas cortas",
    text: "Producimos poco y seguido: menos stock parado, más control en cada costura y prendas que no vas a ver repetidas en todos lados.",
  },
];

export function QualitySection() {
  return (
    <section id="calidad" className="defer-render bg-background">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
        <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:gap-16">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-muted-foreground">Calidad</p>
            <h2 className="mt-3 max-w-[14ch] text-balance text-3xl font-medium tracking-tight sm:text-4xl">Hecho para durar, no para una temporada.</h2>
          </div>
          <p className="max-w-[52ch] self-end text-[15px] leading-relaxed text-muted-foreground">
            Diseñamos básicos con intención: menos piezas, mejor hechas. Cada prenda pasa por el mismo proceso, desde la elección del hilado hasta la
            última terminación, para que se sienta igual de bien en la décima puesta que en la primera.
          </p>
        </div>

        <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:mt-20 md:grid-cols-3">
          {PILLARS.map((pillar) => (
            <li key={pillar.n} className="flex flex-col gap-10 bg-surface p-7 sm:p-9">
              <span className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground">{pillar.n}</span>
              <div>
                <h3 className="text-lg font-medium tracking-tight">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{pillar.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const SHIPPING = [
  {
    title: "Envíos",
    lines: [`Montevideo y área metropolitana: 24 h hábiles.`, "Resto del país: 48 h hábiles por agencia o a domicilio.", `Envío gratis en compras desde $${STORE.freeShippingFrom}.`],
  },
  {
    title: "Cambios",
    lines: ["30 días para cambiar talle o prenda, sin costo.", "La prenda tiene que estar sin uso y con etiqueta.", "Coordinás el cambio directo por WhatsApp."],
  },
  {
    title: "Pagos",
    lines: ["Tarjetas de crédito y débito.", `Hasta ${STORE.installments} cuotas sin recargo.`, "Mercado Pago, transferencia o efectivo al retirar."],
  },
];

export function ShippingSection() {
  return (
    <section id="envios" className="defer-render border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24">
        <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-muted-foreground">Envíos y cambios</p>
        <h2 className="mt-3 max-w-[22ch] text-balance text-3xl font-medium tracking-tight sm:text-4xl">Comprás hoy, lo tenés en dos días.</h2>
        <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
          {SHIPPING.map((block) => (
            <div key={block.title} className="border-t border-foreground/80 pt-5">
              <h3 className="text-sm font-medium">{block.title}</h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {block.lines.map((line) => (
                  <li key={line} className="text-sm leading-relaxed text-muted-foreground">
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
