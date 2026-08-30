import { Quote } from "lucide-react";

import { reviews } from "@/data/reviews";

export function Reviews() {
  const approvedReviews = reviews.filter((review) => review.status === "approved");
  return <section id="reviews" className="site-container py-24 sm:py-32" aria-labelledby="reviews-heading"><div className="mb-10"><p className="eyebrow">Customer reviews</p><h2 id="reviews-heading" className="section-title">What customers say</h2></div>{approvedReviews.length ? <div className="grid gap-5 md:grid-cols-3">{approvedReviews.map((review) => <figure key={review.id} className="rounded-2xl border border-white/10 bg-[color:var(--brand-surface)] p-6"><Quote className="size-6 text-[color:var(--brand-accent)]" aria-hidden="true" /><blockquote className="mt-6 text-base leading-7 text-white">“{review.text}”</blockquote><figcaption className="mt-6 text-sm font-bold text-[color:var(--brand-text-muted)]">{review.customerName}</figcaption></figure>)}</div> : <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-6 py-14 text-center"><Quote className="mx-auto size-8 text-white/30" aria-hidden="true" /><p className="mt-5 font-display text-2xl font-bold uppercase text-white">Real stories will be added here</p><p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-[color:var(--brand-text-muted)]">Customer reviews will be added as they are approved for publication.</p></div>}</section>;
}
