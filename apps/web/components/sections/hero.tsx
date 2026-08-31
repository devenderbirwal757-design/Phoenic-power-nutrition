import { ArrowDownRight, MapPin, MessageCircle, Phone } from "lucide-react";

import { business } from "@/data/business";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import { HeroCarousel } from "@/components/sections/hero-carousel";

const heroSlides = [
  { src: "/images/hero/hero-2.jpeg", alt: "Phoenix Power Nutrition supplement showcase" },
  { src: "/images/hero/hero-1.jpeg", alt: "Phoenix Power Nutrition storefront" },
];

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

        <div className="relative mx-auto w-full max-w-md lg:max-w-none" aria-label="Phoenix Power Nutrition storefront">
          <div className="absolute -inset-6 rounded-[2.5rem] bg-[radial-gradient(circle_at_50%_45%,rgba(199,242,58,0.14),transparent_65%)] blur-2xl" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(145deg,var(--brand-surface)_0%,var(--brand-surface-muted)_70%)] p-5 shadow-2xl shadow-black/35 sm:p-8">
            <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent_0%,rgba(255,255,255,0.04)_45%,transparent_70%)]" aria-hidden="true" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] border border-white/10">
              <HeroCarousel slides={heroSlides} interval={2000} />
            </div>
            <p className="relative mt-5 text-xs font-semibold uppercase tracking-[0.15em] text-[color:var(--brand-text-muted)]">Warmly welcome you to Phoenix Power Nutrition, Samalkha.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
