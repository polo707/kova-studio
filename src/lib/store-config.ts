/** Datos de la marca: se cambian acá para adaptar la tienda a otra marca. */
export const STORE = {
  name: "KOVA STUDIO",
  city: "Montevideo",
  /** Número de WhatsApp en formato internacional sin "+" ni espacios (ej. 59899123456). Vacío = el cliente elige el chat. */
  whatsapp: "",
  freeShippingFrom: 120,
  installments: 6,
  instagram: "https://www.instagram.com/",
  tiktok: "https://www.tiktok.com/",
  pinterest: "https://www.pinterest.com/",
} as const;

export function whatsappLink(message: string) {
  const base = STORE.whatsapp ? `https://wa.me/${STORE.whatsapp}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(message)}`;
}
