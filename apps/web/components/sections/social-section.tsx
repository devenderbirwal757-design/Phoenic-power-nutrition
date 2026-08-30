import { ArrowUpRight, Facebook, Instagram } from "lucide-react";

import { business } from "@/data/business";

export function SocialSection() {
  const links = [
    { ...business.instagram, icon: Instagram, event: "instagram_click" },
    { ...business.facebook, icon: Facebook, event: "facebook_click" },
  ];
  return <section className="border-y border-white/8 bg-white/[0.018] py-20" aria-labelledby="social-heading"><div className="site-container flex flex-col justify-between gap-8 md:flex-row md:items-end"><div><p className="eyebrow">Stay connected</p><h2 id="social-heading" className="section-title">Follow the journey</h2></div><div className="grid w-full gap-3 sm:grid-cols-2 md:max-w-xl">{links.map(({ label, handle, href, icon: Icon, event }) => <a key={label} className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[color:var(--brand-surface)] p-5 transition hover:border-[color:var(--brand-accent)]/45" href={href ?? "#"} target={href ? "_blank" : undefined} rel={href ? "noreferrer" : undefined} data-analytics-event={event} data-analytics-context="social"><span className="flex items-center gap-3"><Icon className="size-5 text-[color:var(--brand-accent)]" aria-hidden="true" /><span><span className="block text-sm font-bold text-white">{label}</span><span className="mt-1 block text-xs text-[color:var(--brand-text-muted)]">{handle}</span></span></span><ArrowUpRight className="size-4 text-white/40 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[color:var(--brand-accent)]" aria-hidden="true" /></a>)}</div></div></section>;
}
