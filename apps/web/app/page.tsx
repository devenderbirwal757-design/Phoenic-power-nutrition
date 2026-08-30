import { MobileActionBar } from "@/components/layout/mobile-action-bar";
import { Navbar } from "@/components/layout/navbar";
import { Hero } from "@/components/sections/hero";
import { CategoryGrid } from "@/components/sections/category-grid";
import { ContactSection } from "@/components/sections/contact-section";
import { FinalCta } from "@/components/sections/final-cta";
import { Footer } from "@/components/layout/footer";
import { PpnProducts } from "@/components/sections/ppn-products";
import { ProductsSection } from "@/components/sections/products-section";
import { Reviews } from "@/components/sections/reviews";
import { SocialSection } from "@/components/sections/social-section";
import { TrustBar } from "@/components/sections/trust-bar";
import { WhyChooseUs } from "@/components/sections/why-choose-us";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <CategoryGrid />
        <ProductsSection />
        <PpnProducts />
        <WhyChooseUs />
        <Reviews />
        <SocialSection />
        <ContactSection />
        <FinalCta />
      </main>
      <MobileActionBar />
      <Footer />
    </>
  );
}
