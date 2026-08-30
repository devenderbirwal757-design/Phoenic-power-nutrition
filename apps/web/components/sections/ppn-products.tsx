import { Crown, MessageCircle } from "lucide-react";

import { ProductCard } from "@/components/product/product-card";
import { products } from "@/data/products";
import { createWhatsAppUrl } from "@/lib/whatsapp";

export function PpnProducts() {
  const ppnProducts = products.filter((product) => product.isPpnProduct && product.status === "active");
  return (
    <section id="ppn-range" className="site-container py-24 sm:py-32" aria-labelledby="ppn-heading">
      <div className="mb-10 flex flex-col justify-between gap-6 rounded-3xl border border-[color:var(--brand-accent)]/20 bg-[linear-gradient(120deg,rgba(199,242,58,0.08),rgba(199,242,58,0.015)_48%,rgba(255,255,255,0.02))] p-6 sm:p-9 lg:flex-row lg:items-end">
        <div><p className="eyebrow"><Crown className="size-3.5" aria-hidden="true" /> Our own range</p><h2 id="ppn-heading" className="section-title">Phoenix Power Nutrition range</h2><p className="mt-5 max-w-xl text-sm leading-6 text-[color:var(--brand-text-muted)]">Explore products from the Phoenix Power Nutrition range. Contact us for current price and availability.</p></div>
        <a className="button button-secondary shrink-0" href={createWhatsAppUrl("Hi Phoenix Power Nutrition, I would like to know more about your own product range.")} target="_blank" rel="noreferrer"><MessageCircle className="size-4" aria-hidden="true" /> Ask about the range</a>
      </div>
      <div className="grid gap-5 md:grid-cols-3">{ppnProducts.map((product) => <ProductCard key={product.id} product={product} context="ppn-range" />)}</div>
    </section>
  );
}
