import { ArrowUpRight, Clock3, MapPin, MessageCircle, PackageCheck, PhoneCall, Sparkles } from "lucide-react";

const reasons = [
  { icon: PackageCheck, title: "A wide selection", text: "Explore categories across protein, vitamins, weight goals and fitness nutrition." },
  { icon: MapPin, title: "Local and convenient", text: "Find Phoenix Power Nutrition on Bhapra Road, Samalkha, Panipat." },
  { icon: Sparkles, title: "Our own range", text: "Discover the Phoenix Power Nutrition products in one dedicated range." },
  { icon: MessageCircle, title: "Easy to ask", text: "Message us directly to ask about current price and availability." },
  { icon: PhoneCall, title: "Direct support", text: "Prefer a conversation? Call the store and speak with the team." },
  { icon: Clock3, title: "Open 24/7", text: "Reach out whenever it suits your routine." },
];

export function WhyChooseUs() {
  return <section id="why-us" className="border-y border-white/8 bg-white/[0.018] py-24 sm:py-32" aria-labelledby="why-heading"><div className="site-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20"><div><p className="eyebrow">Why Phoenix</p><h2 id="why-heading" className="section-title">A better way to begin the conversation</h2><p className="mt-6 text-base leading-7 text-[color:var(--brand-text-muted)]">The right product starts with the right questions. Browse the range, then connect with a local team for current information.</p><a className="button button-text mt-7 justify-start px-0" href="#contact">Visit the store <ArrowUpRight className="size-4" aria-hidden="true" /></a></div><div className="grid gap-3 sm:grid-cols-2">{reasons.map(({ icon: Icon, title, text }) => <div key={title} className="rounded-2xl border border-white/10 bg-[color:var(--brand-surface)] p-5"><Icon className="size-5 text-[color:var(--brand-accent)]" aria-hidden="true" /><h3 className="mt-7 font-display text-xl font-bold uppercase text-white">{title}</h3><p className="mt-2 text-sm leading-6 text-[color:var(--brand-text-muted)]">{text}</p></div>)}</div></div></section>;
}
