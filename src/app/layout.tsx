import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kova-studio-mu.vercel.app"),
  title: "KOVA STUDIO · Nueva temporada",
  description: "Básicos de algodón pesado, moldería propia y tiradas cortas. Probá las prendas en el perchero interactivo y comprá con envío en 24–48 h.",
  openGraph: {
    title: "KOVA STUDIO · Nueva temporada",
    description: "Un perchero interactivo, directo en tu tienda. Diez piezas de algodón pesado con envío a todo el país.",
    type: "website",
    locale: "es_UY",
    siteName: "KOVA STUDIO",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "KOVA STUDIO · Nueva temporada",
    description: "Un perchero interactivo, directo en tu tienda.",
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF9F6",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={manrope.variable} suppressHydrationWarning>
      <head>
        {/* Activa las animaciones de entrada solo si hay JavaScript; sin JS todo se ve igual. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('js-reveal')}catch(e){}",
          }}
        />
        <link rel="preconnect" href="https://cdn.21st.dev" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://cdn.21st.dev" />
      </head>
      <body className="min-h-svh bg-background font-sans text-foreground antialiased">{children}</body>
    </html>
  );
}
