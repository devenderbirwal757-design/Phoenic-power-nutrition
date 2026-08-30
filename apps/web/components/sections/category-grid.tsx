"use client";

import { Dumbbell, Flame, Leaf, Pill, Sparkles, TrendingUp } from "lucide-react";

import { categories } from "@/data/categories";
import type { Category } from "@/types/product";

const icons = { "weight-gain": TrendingUp, "weight-loss": Flame, protein: Dumbbell, vitamins: Pill, fitness: Sparkles, ppn: Leaf } as const;

function CategoryCard({ category }: { category: Category }) {
  const Icon = icons[category.icon];
  return (
    <a className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[color:var(--brand-surface)] p-5 transition duration-200 hover:-translate-y-1 hover:border-[color:var(--brand-accent)]/45" href="#products" onClick={() => window.dispatchEvent(new CustomEvent("select-product-category", { detail: category.id }))}>
      <div className="mb-10 flex items-start justify-between"><span className="grid size-11 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-[color:var(--brand-accent)] transition group-hover:bg-[color:var(--brand-accent)] group-hover:text-[color:var(--brand-background)]"><Icon className="size-5" aria-hidden="true" /></span><span className="font-display text-5xl font-bold text-white/8">0{categories.indexOf(category) + 1}</span></div>
      <h3 className="font-display text-2xl font-bold uppercase text-white">{category.name}</h3>
      <p className="mt-2 max-w-[18rem] text-sm leading-6 text-[color:var(--brand-text-muted)]">{category.description}</p>
      <span className="mt-5 inline-flex text-xs font-bold uppercase tracking-[0.12em] text-[color:var(--brand-accent)]">View Products <span className="ml-2 transition group-hover:translate-x-1" aria-hidden="true">→</span></span>
    </a>
  );
}

export function CategoryGrid() {
  return <section id="categories" className="site-container py-24 sm:py-32" aria-labelledby="categories-heading"><div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="eyebrow">Find your focus</p><h2 id="categories-heading" className="section-title">Explore nutrition categories</h2></div><p className="max-w-sm text-sm leading-6 text-[color:var(--brand-text-muted)]">Start with a category, then message us for current price and availability.</p></div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{categories.map((category) => <CategoryCard key={category.id} category={category} />)}</div></section>;
}
