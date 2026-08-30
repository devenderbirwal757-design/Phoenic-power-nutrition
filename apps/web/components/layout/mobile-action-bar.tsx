import { MessageCircle, Phone } from "lucide-react";

import { business } from "@/data/business";
import { createWhatsAppUrl } from "@/lib/whatsapp";

export function MobileActionBar() {
  return (
    <aside className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[color:var(--brand-background)]/95 px-4 py-3 backdrop-blur-xl md:hidden" aria-label="Quick contact actions">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
        <a className="button button-primary" href={createWhatsAppUrl()} target="_blank" rel="noreferrer" data-analytics-event="whatsapp_click" data-analytics-context="mobile_action_bar">
          <MessageCircle className="size-4" aria-hidden="true" />
          WhatsApp
        </a>
        <a className="button button-secondary" href={`tel:${business.phoneInternational}`} data-analytics-event="call_click" data-analytics-context="mobile_action_bar">
          <Phone className="size-4" aria-hidden="true" />
          Call
        </a>
      </div>
    </aside>
  );
}
