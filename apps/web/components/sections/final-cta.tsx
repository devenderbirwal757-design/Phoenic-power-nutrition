import { ArrowUpRight, MessageCircle } from "lucide-react";

import { createWhatsAppUrl } from "@/lib/whatsapp";

export function FinalCta() {
  return <section className="site-container pb-24 sm:pb-32" aria-labelledby="final-cta-heading"><div className="relative overflow-hidden rounded-3xl bg-[color:var(--brand-accent)] px-6 py-12 text-[color:var(--brand-background)] sm:px-12 sm:py-16"><div className="absolute -right-16 -top-24 size-72 rounded-full border-[32px] border-black/5" aria-hidden="true" /><div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-end"><div><p className="text-xs font-black uppercase tracking-[0.18em] text-black/65">Have a question?</p><h2 id="final-cta-heading" className="mt-3 max-w-2xl font-display text-4xl font-bold uppercase leading-none tracking-tight sm:text-6xl">Find what fits your routine.</h2></div><div className="flex shrink-0 flex-col gap-3 sm:flex-row"><a className="button bg-[color:var(--brand-background)] text-white hover:bg-[#18201d]" href={createWhatsAppUrl()} target="_blank" rel="noreferrer"><MessageCircle className="size-4" aria-hidden="true" /> WhatsApp Us</a><a className="button border border-black/20 text-[color:var(--brand-background)] hover:border-black/50" href="#contact">Contact details <ArrowUpRight className="size-4" aria-hidden="true" /></a></div></div></div></section>;
}
