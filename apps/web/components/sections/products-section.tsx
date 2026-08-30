import { ProductFilters } from "@/components/product/product-filters";

export function ProductsSection() {
  return <section id="products" className="border-y border-white/8 bg-white/[0.018] py-24 sm:py-32" aria-labelledby="products-heading"><div className="site-container"><div className="mb-10 max-w-2xl"><p className="eyebrow">Browse the range</p><h2 id="products-heading" className="section-title">Products for your routine</h2><p className="mt-5 text-base leading-7 text-[color:var(--brand-text-muted)]">Explore the products currently showcased by Phoenix Power Nutrition. Ask us directly for current price and availability.</p></div><ProductFilters /></div></section>;
}
