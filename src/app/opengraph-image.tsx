import { ImageResponse } from "next/og";
import sharp from "sharp";
import { getProduct } from "@/lib/products";

/**
 * Imagen de vista previa para WhatsApp, Instagram y redes (og:image).
 * Se genera una sola vez en el build: baja las fotos reales de las prendas,
 * las pasa a PNG (el motor de imágenes no lee WebP) y entrega un JPG liviano.
 */
export const dynamic = "force-static";
export const alt = "KOVA STUDIO: perchero interactivo con la nueva temporada";
export const size = { width: 1200, height: 630 };
export const contentType = "image/jpeg";

const GARMENTS = ["oxford-sky", "oversized-ochre", "cardigan-olive"];

async function photo(url: string) {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const png = await sharp(Buffer.from(await res.arrayBuffer())).resize({ height: 620 }).png().toBuffer();
    return `data:image/png;base64,${png.toString("base64")}`;
  } catch {
    return null;
  }
}

async function font(weight: number) {
  try {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=Manrope:wght@${weight}`)).text();
    const src = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/);
    if (!src?.[1]) return null;
    const res = await fetch(src[1]);
    if (!res.ok) return null;
    return { name: "Manrope", data: await res.arrayBuffer(), weight: weight as 500 | 600, style: "normal" as const };
  } catch {
    return null;
  }
}

export default async function OpengraphImage() {
  const products = GARMENTS.map((id) => getProduct(id)).filter((product) => product !== undefined);
  const [images, medium, semibold] = await Promise.all([Promise.all(products.map((product) => photo(product.image))), font(500), font(600)]);
  const fonts = [medium, semibold].filter((entry) => entry !== null);

  const png = new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#FAF9F6", color: "#111113", fontFamily: fonts.length ? "Manrope" : undefined }}>
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            display: "flex",
            background: "radial-gradient(90% 80% at 85% 10%, rgba(17,17,19,0.06), rgba(17,17,19,0) 60%)",
          }}
        />

        {/* Texto */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 540, padding: "64px 0 60px 72px" }}>
          <div style={{ display: "flex", fontSize: 22, fontWeight: 600, letterSpacing: 7 }}>KOVA STUDIO</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 20, color: "#6E6E73" }}>Nueva temporada, 10 piezas en el perchero</div>
            <div style={{ display: "flex", marginTop: 18, fontSize: 58, fontWeight: 500, lineHeight: 1.06, letterSpacing: -1.8 }}>
              Un perchero interactivo, directo en tu tienda.
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ display: "flex", background: "#111113", color: "#FAF9F6", borderRadius: 999, padding: "14px 26px", fontSize: 20, fontWeight: 600 }}>
              Explorar colección
            </div>
            <div style={{ display: "flex", marginLeft: 20, fontSize: 18, color: "#6E6E73" }}>Envíos en 24–48 h</div>
          </div>
        </div>

        {/* Perchero con prendas reales: los ganchos de las fotos apoyan sobre el barral. */}
        <div style={{ position: "relative", display: "flex", width: 660, height: 630 }}>
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 28,
              top: 92,
              height: 12,
              borderRadius: 999,
              display: "flex",
              background: "linear-gradient(to bottom, #C9C9CC 0%, #FFFFFF 18%, #B8B8BC 40%, #6E6E73 65%, #3A3A3D 100%)",
              boxShadow: "0 6px 14px rgba(17,17,19,0.18)",
            }}
          />
          <div style={{ position: "absolute", left: 4, top: 82, width: 16, height: 32, borderRadius: 4, display: "flex", background: "linear-gradient(to right, #B8B8BC, #6E6E73, #3A3A3D)" }} />
          <div style={{ position: "absolute", right: 32, top: 82, width: 16, height: 32, borderRadius: 4, display: "flex", background: "linear-gradient(to right, #B8B8BC, #6E6E73, #3A3A3D)" }} />
          {[0, 2, 1].map((i) => {
            const product = products[i];
            if (!product) return null;
            const src = images[i];
            const h = i === 1 ? 440 : 392;
            const w = Math.round((h * 200) / 310);
            const left = i === 0 ? 30 : i === 2 ? 632 - 30 - w : Math.round((632 - w) / 2);
            const box = { position: "absolute" as const, left, top: 86, width: w, height: h, display: "flex" };
            return src ? (
              <img key={product.id} src={src} alt="" width={w} height={h} style={{ ...box, objectFit: "contain" }} />
            ) : (
              <div key={product.id} style={{ ...box, top: 110, borderRadius: 24, background: product.color }} />
            );
          })}
        </div>
      </div>
    ),
    { ...size, fonts: fonts.length ? fonts : undefined },
  );

  const jpeg = await sharp(Buffer.from(await png.arrayBuffer())).jpeg({ quality: 84, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpeg), { headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=31536000, immutable" } });
}
