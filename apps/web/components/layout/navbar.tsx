"use client";

import { Menu, MessageCircle, X } from "lucide-react";
import { useState } from "react";

import { BrandMark } from "@/components/ui/brand-mark";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { navigationItems } from "@/data/navigation";
import { createWhatsAppUrl } from "@/lib/whatsapp";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/8 bg-[color:var(--brand-background)]/85 backdrop-blur-xl">
      <div className="site-container flex h-[72px] items-center justify-between gap-4">
        <a href="#home" className="shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--brand-accent)]" onClick={closeMenu}>
          <BrandMark />
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
          {navigationItems.map((item) => (
            <a key={item.href} className="nav-link" href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a className="button button-primary hidden sm:inline-flex" href={createWhatsAppUrl()} target="_blank" rel="noreferrer" data-analytics-event="whatsapp_click" data-analytics-context="navbar">
            <MessageCircle className="size-4" aria-hidden="true" />
            WhatsApp Us
          </a>

          <button
            type="button"
            className="grid size-11 place-items-center rounded-xl border border-white/12 text-white transition hover:border-[color:var(--brand-accent)] hover:text-[color:var(--brand-accent)] lg:hidden"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <nav id="mobile-navigation" className="border-t border-white/8 bg-[color:var(--brand-surface)] px-5 py-5 lg:hidden" aria-label="Mobile navigation">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navigationItems.map((item) => (
              <a key={item.href} className="rounded-lg px-3 py-3 text-base font-semibold text-white transition hover:bg-white/5 hover:text-[color:var(--brand-accent)]" href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
            <a className="button button-primary mt-3" href={createWhatsAppUrl()} target="_blank" rel="noreferrer" onClick={closeMenu} data-analytics-event="whatsapp_click" data-analytics-context="navbar-mobile">
              <MessageCircle className="size-4" aria-hidden="true" />
              WhatsApp Us
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
