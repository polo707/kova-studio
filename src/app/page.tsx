import { CartProvider } from "@/components/cart/cart-context";
import { CartDrawer, CartToast } from "@/components/cart/cart-drawer";
import { CheckoutDialog } from "@/components/cart/checkout-dialog";
import { Catalog } from "@/components/store/catalog";
import { Hero } from "@/components/store/hero";
import { QualitySection } from "@/components/store/quality";
import { RevealController } from "@/components/store/reveal-controller";
import { ClosingBand, ShippingSection, TrustBar } from "@/components/store/sections";
import { SiteFooter } from "@/components/store/site-footer";
import { SiteHeader } from "@/components/store/site-header";
import { SizeGuideDialog } from "@/components/store/size-guide";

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
        <ClosingBand />
      </main>
      <SiteFooter />
      <CartDrawer />
      <CheckoutDialog />
      <SizeGuideDialog />
      <CartToast />
      <RevealController />
    </CartProvider>
  );
}
