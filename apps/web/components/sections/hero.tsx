import { ArrowDownRight, MapPin, MessageCircle, Phone } from "lucide-react";

import { business } from "@/data/business";
import { createWhatsAppUrl } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden pt-28" aria-labelledby="hero-heading">
      <div className="hero-orb hero-orb-left" aria-hidden="true" />
      <div className="hero-orb hero-orb-right" aria-hidden="true" />
      <div className="site-container relative grid min-h-[680px] items-center gap-14 py-16 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:py-28">
        <div className="max-w-3xl">
          <p className="eyebrow mb-6">
            <MapPin className="size-3.5" aria-hidden="true" />
            Phoenix Power Nutrition · Samalkha
          </p>
          <h1 id="hero-heading" className="hero-quote relative max-w-3xl font-quote text-5xl font-medium italic leading-[1.02] tracking-[-0.04em] text-white sm:text-6xl lg:text-8xl">
            Fuel your strength.
            <span className="block text-[color:var(--brand-cyan)]">Make you fit.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-[color:var(--brand-text-muted)] sm:text-lg">
            Protein, supplements, vitamins and fitness nutrition—easy to explore, easy to ask about at Phoenix Power Nutrition.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a className="button button-primary" href="#products">
              Explore Products
              <ArrowDownRight className="size-4" aria-hidden="true" />
            </a>
            <a className="button button-secondary" href={createWhatsAppUrl()} target="_blank" rel="noreferrer" data-analytics-event="whatsapp_click" data-analytics-context="hero">
              <MessageCircle className="size-4" aria-hidden="true" />
              WhatsApp Us
            </a>
            <a className="button button-text" href={`tel:${business.phoneInternational}`} data-analytics-event="call_click" data-analytics-context="hero">
              <Phone className="size-4" aria-hidden="true" />
              Call Now
            </a>
          </div>
          <p className="mt-9 text-sm font-medium text-[color:var(--brand-text-muted)]">
            {business.address} <span className="mx-2 text-white/25">•</span> {business.hours}
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none" aria-label="Phoenix Power Nutrition product showcase placeholder">
          <div className="absolute -inset-6 rounded-[2.5rem] bg-[radial-gradient(circle_at_50%_45%,rgba(199,242,58,0.14),transparent_65%)] blur-2xl" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(145deg,var(--brand-surface)_0%,var(--brand-surface-muted)_70%)] p-5 shadow-2xl shadow-black/35 sm:p-8">
            <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent_0%,rgba(255,255,255,0.04)_45%,transparent_70%)]" aria-hidden="true" />
            <div className="relative flex aspect-[4/5] items-end justify-between overflow-hidden rounded-[1.25rem] border border-white/10 bg-[linear-gradient(145deg,var(--brand-surface-muted)_0%,var(--brand-surface)_58%)] p-6 sm:p-8">
              <span className="absolute left-1/2 top-10 h-44 w-44 -translate-x-1/2 rounded-full border border-[color:var(--brand-accent)]/20 bg-[color:var(--brand-accent)]/10 blur-sm" aria-hidden="true" />
              <span className="relative z-10 font-display text-4xl font-bold uppercase leading-none tracking-tight text-white sm:text-5xl">PPN</span>
              <span className="relative z-10 max-w-[8rem] text-right text-xs font-bold uppercase leading-5 tracking-[0.16em] text-[color:var(--brand-accent)]">Your routine starts here</span>
              <span className="absolute bottom-0 right-0 h-48 w-48 rounded-tl-full border-l border-t border-white/10" aria-hidden="true" />
            </div>
            <p className="relative mt-5 text-xs font-semibold uppercase tracking-[0.15em] text-[color:var(--brand-text-muted)]">Product imagery will be updated with approved PPN pack shots.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
