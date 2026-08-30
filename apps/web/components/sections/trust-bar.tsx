import { Clock3, MapPin, MessageCircle, PackageOpen, Sparkles, Store } from "lucide-react";

const trustItems = [
  { label: "Local Supplement Store", icon: Store },
  { label: "Nutrition Categories", icon: PackageOpen },
  { label: "PPN Own Products", icon: Sparkles },
  { label: "WhatsApp Enquiries", icon: MessageCircle },
  { label: "24/7 Open", icon: Clock3 },
  { label: "Samalkha, Panipat", icon: MapPin },
];

export function TrustBar() {
  return (
    <section className="border-y border-white/8 bg-white/[0.025] py-5" aria-label="Store information">
      <div className="site-container grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-3 lg:grid-cols-6">
        {trustItems.map(({ label, icon: Icon }) => (
          <div key={label} className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[color:var(--brand-text-muted)]">
            <Icon className="size-4 shrink-0 text-[color:var(--brand-accent)]" aria-hidden="true" />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
