"use client";

import { Search, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product/product-card";

export function ProductFilters() {
  const [categoryId, setCategoryId] = useState("all");
  const [ppnOnly, setPpnOnly] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleCategorySelection = (event: Event) => {
      const selectedCategory = (event as CustomEvent<string>).detail;
      setCategoryId(selectedCategory);
    };
    window.addEventListener("select-product-category", handleCategorySelection);
    return () => window.removeEventListener("select-product-category", handleCategorySelection);
  }, []);

  const filteredProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory = categoryId === "all" || product.categoryId === categoryId;
      const matchesPpn = !ppnOnly || product.isPpnProduct;
      const matchesQuery = !normalized || `${product.name} ${product.brand ?? ""} ${product.description ?? ""}`.toLowerCase().includes(normalized);
      return product.status === "active" && matchesCategory && matchesPpn && matchesQuery;
    });
  }, [categoryId, ppnOnly, query]);

  const reset = () => { setCategoryId("all"); setPpnOnly(false); setQuery(""); };

  return (
    <div>
      <div className="mb-8 rounded-2xl border border-white/10 bg-[color:var(--brand-surface)]/70 p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[color:var(--brand-text-muted)]" aria-hidden="true" />
            <label className="sr-only" htmlFor="product-search">Search supplements</label>
            <input id="product-search" className="h-12 w-full rounded-xl border border-white/10 bg-white/[0.04] pl-10 pr-4 text-sm text-white placeholder:text-[color:var(--brand-text-muted)] focus:border-[color:var(--brand-accent)] focus:outline-none" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search supplements..." />
          </div>
          <div className="flex flex-wrap items-center gap-2" aria-label="Product filters">
            <span className="mr-1 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[color:var(--brand-text-muted)]"><SlidersHorizontal className="size-3.5" aria-hidden="true" /> Filter</span>
            <button type="button" className={`filter-chip ${categoryId === "all" ? "filter-chip-active" : ""}`} onClick={() => setCategoryId("all")} aria-pressed={categoryId === "all"} data-analytics-event="category_filter_click" data-analytics-context="all">All</button>
            {categories.filter((category) => category.id !== "ppn-products").map((category) => <button key={category.id} type="button" className={`filter-chip ${categoryId === category.id ? "filter-chip-active" : ""}`} onClick={() => setCategoryId(category.id)} aria-pressed={categoryId === category.id} data-analytics-event="category_filter_click" data-analytics-context={category.id}>{category.name}</button>)}
            <button type="button" className={`filter-chip ${ppnOnly ? "filter-chip-active" : ""}`} onClick={() => setPpnOnly((active) => !active)} aria-pressed={ppnOnly} data-analytics-event="category_filter_click" data-analytics-context="ppn-only">PPN Products</button>
          </div>
        </div>
        {(categoryId !== "all" || ppnOnly || query) && <button type="button" className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[color:var(--brand-accent)] hover:underline" onClick={reset}><X className="size-3.5" aria-hidden="true" /> Clear filters</button>}
      </div>
      {filteredProducts.length > 0 ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{filteredProducts.map((product) => <ProductCard key={product.id} product={product} context="product-grid" />)}</div> : <div className="rounded-2xl border border-dashed border-white/15 px-6 py-16 text-center"><p className="font-display text-2xl font-bold uppercase text-white">No matching products are currently shown.</p><p className="mt-2 text-sm text-[color:var(--brand-text-muted)]">Contact us for availability and product guidance.</p></div>}
    </div>
  );
}
