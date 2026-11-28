import { CartProvider } from "@/components/cart/cart-context";
import { CartDrawer, CartToast } from "@/components/cart/cart-drawer";
import { CheckoutDialog } from "@/components/cart/checkout-dialog";
import { Catalog } from "@/components/store/catalog";
import { Hero } from "@/components/store/hero";
import { QualitySection, ShippingSection, TrustBar } from "@/components/store/sections";
import { SiteFooter } from "@/components/store/site-footer";
import { SiteHeader } from "@/components/store/site-header";

export default function Home() {
  return (
    <CartProvider>
      <SiteHeader />
      <main>
        <Hero />
        <TrustBar />
        <Catalog />
        <QualitySection />
        <ShippingSection />
      </main>
      <SiteFooter />
      <CartDrawer />
      <CheckoutDialog />
      <CartToast />
    </CartProvider>
  );
}
