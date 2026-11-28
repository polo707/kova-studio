import { CreditCard, MessageCircle, RefreshCw, Truck } from "lucide-react";
import { STORE, whatsappLink } from "@/lib/store-config";
import { delay } from "@/lib/motion";
import { CONTAINER } from "@/lib/ui";
import { SizeGuideButton } from "@/components/store/size-guide";

const TRUST = [
  { icon: Truck, title: "Envíos a todo el país", text: "Llega en 24–48 h" },
  { icon: RefreshCw, title: "Cambios sin costo", text: "Durante 30 días" },
  { icon: MessageCircle, title: "Compra segura", text: "Atención directa por WhatsApp" },
  { icon: CreditCard, title: `Hasta ${STORE.installments} cuotas`, text: "Sin recargo" },
];

export function TrustBar() {
  return (
    <section aria-label="Beneficios" className="border-y border-border bg-background">
      <ul className={`${CONTAINER} grid grid-cols-2 md:grid-cols-4`}>
        {TRUST.map(({ icon: Icon, title, text }, i) => (
          <li
            key={title}
            data-reveal
            style={delay(i)}
            className={`flex items-center gap-3.5 py-6 md:justify-center md:py-7 ${i % 2 === 1 ? "pl-4 md:pl-0" : "pr-4 md:pr-0"} ${
              i > 1 ? "border-t border-border md:border-t-0" : ""
            } ${i > 0 ? "md:border-l md:border-border" : ""} ${i % 2 === 1 ? "border-l border-border md:border-l" : ""}`}
          >
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-surface">
              <Icon aria-hidden="true" className="size-[18px]" strokeWidth={1.5} />
            </span>
            <span className="flex min-w-0 flex-col leading-snug">
              <span className="text-[13px] font-medium sm:text-sm">{title}</span>
              <span className="text-[12px] text-muted-foreground sm:text-[13px]">{text}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

const FIGURES = [
  { value: "24–48 h", title: "Envíos a todo el país", text: "Montevideo y área metropolitana en 24 h hábiles. Resto del país en 48 h, por agencia o a domicilio." },
  { value: `$${STORE.freeShippingFrom}`, title: "Envío gratis", text: `Las compras desde $${STORE.freeShippingFrom} viajan sin costo. Ves cuánto te falta directo en el carrito.` },
  { value: "30 días", title: "Cambios sin costo", text: "Cambiás talle o prenda sin uso y con etiqueta. Lo coordinás por WhatsApp y retiramos o cambiás en el local." },
  { value: `${STORE.installments} cuotas`, title: "Sin recargo", text: "Tarjetas de crédito y débito, Mercado Pago, transferencia o efectivo al retirar." },
];

export function ShippingSection() {
  return (
    <section id="envios" className="bg-background">
      <div className={`${CONTAINER} py-24 md:py-36`}>
        <div className="grid gap-6 md:grid-cols-12 md:gap-8">
          <h2
            data-reveal
            className="min-w-0 text-balance text-[34px] font-medium leading-[1.05] tracking-[-0.03em] [overflow-wrap:break-word] md:col-span-7 md:text-[52px]"
          >
            Comprás hoy, lo tenés en dos días.
          </h2>
          <p data-reveal style={delay(1)} className="max-w-[44ch] self-end text-[16px] leading-relaxed text-muted-foreground text-pretty md:col-span-4 md:col-start-9">
            Despachamos todos los días hábiles desde {STORE.city}. Si algo no te queda, lo cambiamos.
          </p>
        </div>

        <ol className="mt-14 md:mt-20">
          {FIGURES.map((figure, i) => (
            <li key={figure.title} data-reveal style={delay(i)} className="grid gap-2 border-t border-border py-7 md:grid-cols-12 md:items-baseline md:gap-8 md:py-9">
              <p className="text-[40px] font-medium leading-none tracking-[-0.035em] tabular-nums md:col-span-4 md:text-[64px]">{figure.value}</p>
              <h3 className="mt-2 text-[17px] font-medium md:col-span-3 md:mt-0 md:text-[19px]">{figure.title}</h3>
              <p className="max-w-[52ch] text-[15px] leading-relaxed text-muted-foreground text-pretty md:col-span-5">{figure.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ClosingBand() {
  return (
    <section aria-labelledby="cierre-titulo" className="bg-background pb-6 sm:pb-8">
      <div className={CONTAINER}>
        <div data-reveal="scale" className="relative overflow-hidden rounded-[28px] bg-foreground px-6 py-14 text-background sm:px-12 md:px-16 md:py-20">
          <div className="grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="text-[14px] text-background/60">Asesoramiento de talle</p>
              <h2 id="cierre-titulo" className="mt-4 text-balance text-[32px] font-medium leading-[1.05] tracking-[-0.03em] md:text-[52px]">
                ¿Dudás entre dos talles? Te ayudamos a elegir.
              </h2>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row md:col-span-5 md:justify-end">
              <a
                href={whatsappLink(`Hola ${STORE.name}! Quiero ayuda para elegir mi talle.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center rounded-full bg-background px-6 text-sm font-medium text-foreground outline-none transition-transform duration-200 ease-out hover:-translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
              >
                Escribinos por WhatsApp
              </a>
              <SizeGuideButton className="inline-flex h-12 items-center justify-center rounded-full border border-background/30 px-6 text-sm font-medium text-background outline-none transition-colors duration-200 hover:border-background/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background">
                Ver guía de talles
              </SizeGuideButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
