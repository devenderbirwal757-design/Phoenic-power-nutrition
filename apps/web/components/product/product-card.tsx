import { MessageCircle, Phone } from "lucide-react";

import { categories } from "@/data/categories";
import { business } from "@/data/business";
import type { Product } from "@/types/product";
import { createProductWhatsAppUrl } from "@/lib/whatsapp";
import { ProductPlaceholder } from "@/components/ui/product-placeholder";

type ProductCardProps = { product: Product; context?: string };

export function ProductCard({ product, context = "product-card" }: ProductCardProps) {
  const category = categories.find((item) => item.id === product.categoryId);
  const image = product.image;

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-white/10 bg-[color:var(--brand-surface)] p-3 transition duration-200 hover:-translate-y-1 hover:border-[color:var(--brand-accent)]/40 hover:shadow-xl hover:shadow-black/20">
      {image ? (
        // Approved product images can replace this placeholder through the data module.
        <div className="aspect-[3/4] overflow-hidden rounded-xl bg-white/5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="size-full object-contain object-center p-2" src={image.src} alt={image.alt} loading="lazy" />
        </div>
      ) : (
        <ProductPlaceholder name={product.name} />
      )}
      <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[color:var(--brand-accent)]">{category?.name ?? "Nutrition"}</span>
          {product.isPpnProduct && <span className="rounded-full border border-[color:var(--brand-accent)]/30 bg-[color:var(--brand-accent)]/10 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-[color:var(--brand-accent)]">PPN</span>}
        </div>
        <h3 className="mt-3 font-display text-2xl font-bold uppercase leading-none tracking-tight text-white">{product.name}</h3>
        {product.brand && <p className="mt-2 text-xs font-semibold text-[color:var(--brand-text-muted)]">{product.brand}</p>}
        <p className="mt-3 text-sm leading-6 text-[color:var(--brand-text-muted)]">{product.description ?? "Ask us about this product and current availability."}</p>
        <div className="mt-5 flex items-center justify-between border-t border-white/8 pt-4">
          <span className="text-sm font-bold text-white">{product.priceLabel ?? "Ask for price"}</span>
          {product.availabilityLabel && <span className="text-xs text-[color:var(--brand-text-muted)]">{product.availabilityLabel}</span>}
        </div>
        <div className="mt-4 grid grid-cols-[1fr_auto] gap-2">
          <a className="button button-primary min-h-11 px-3 text-xs" href={createProductWhatsAppUrl(product.name)} target="_blank" rel="noreferrer" data-analytics-event="product_enquiry_click" data-analytics-context={context}>
            <MessageCircle className="size-4" aria-hidden="true" />
            Enquire
          </a>
          <a className="grid min-h-11 min-w-11 place-items-center rounded-xl border border-white/12 text-white transition hover:border-[color:var(--brand-accent)] hover:text-[color:var(--brand-accent)]" href={`tel:${business.phoneInternational}`} aria-label={`Call about ${product.name}`} data-analytics-event="call_click" data-analytics-context={context}>
            <Phone className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
