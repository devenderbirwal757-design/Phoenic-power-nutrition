"use client";

import { useEffect } from "react";

import type { AnalyticsContext, AnalyticsEvent } from "@/lib/analytics";
import { parseEvent } from "@/lib/analytics";

const EVENT_ATTR = "data-analytics-event";
const CONTEXT_ATTR = "data-analytics-context";

function track(event: AnalyticsEvent, context: AnalyticsContext) {
  // No-op by default. Connect to an approved provider (Vercel Web Analytics,
  // Plausible, GA) by calling the provider inside this function.
  if (process.env.NODE_ENV === "development") {
    console.info("[analytics]", event, context);
  }
}

export function AnalyticsProvider() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      const el = target?.closest<HTMLElement>(`[${EVENT_ATTR}]`);
      if (!el) return;

      const name = parseEvent(el.getAttribute(EVENT_ATTR));
      if (!name) return;

      const context = el.getAttribute(CONTEXT_ATTR) ?? "global";
      track(name, context);
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
