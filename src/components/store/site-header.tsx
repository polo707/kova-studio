"use client";

import * as React from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useCart, useCartActions } from "@/components/cart/cart-context";

const LINKS = [
  { href: "#perchero", label: "Perchero" },
  { href: "#coleccion", label: "Colección" },
  { href: "#calidad", label: "Calidad" },
  { href: "#envios", label: "Envíos" },
];

export function SiteHeader() {
  const { count } = useCart();
  const { openCart } = useCartActions();
  const [scrolled, setScrolled] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [bump, setBump] = React.useState(false);
  const lastCount = React.useRef(count);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    if (count > lastCount.current) {
      setBump(true);
      const timer = window.setTimeout(() => setBump(false), 420);
      lastCount.current = count;
      return () => window.clearTimeout(timer);
    }
    lastCount.current = count;
  }, [count]);

  const solid = scrolled || menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        solid ? "border-b border-border/80 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/70" : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#perchero" className="text-[13px] font-semibold tracking-[0.32em] outline-none focus-visible:ring-2 focus-visible:ring-ring" onClick={() => setMenuOpen(false)}>
          KOVA STUDIO
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="text-[13px] text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:text-foreground">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={openCart}
            aria-label={`Abrir carrito, ${count} ${count === 1 ? "prenda" : "prendas"}`}
            className="relative inline-flex size-10 items-center justify-center rounded-full outline-none transition-colors hover:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ShoppingBag aria-hidden="true" className="size-[19px]" strokeWidth={1.6} />
            {count > 0 && (
              <span
                className={`absolute right-0.5 top-0.5 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-foreground px-1 text-[10px] font-semibold leading-none text-background transition-transform duration-300 ${
                  bump ? "scale-125" : "scale-100"
                }`}
              >
                {count}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="menu-movil"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            className="inline-flex size-10 items-center justify-center rounded-full outline-none transition-colors hover:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-ring md:hidden"
          >
            {menuOpen ? <X aria-hidden="true" className="size-5" strokeWidth={1.6} /> : <Menu aria-hidden="true" className="size-5" strokeWidth={1.6} />}
          </button>
        </div>
      </div>

      <nav
        id="menu-movil"
        aria-label="Menú"
        className={`grid overflow-hidden transition-[grid-template-rows] duration-300 md:hidden ${menuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="min-h-0">
          <ul className="flex flex-col px-5 pb-4">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between border-b border-border py-3.5 text-[15px] outline-none last:border-0"
                >
                  {link.label}
                  <span aria-hidden="true" className="text-muted-foreground">→</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
