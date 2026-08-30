"use client";

import { Moon, Sun } from "lucide-react";
import { useState } from "react";

function initialTheme(): "dark" | "light" {
  if (typeof document !== "undefined") {
    return document.documentElement.dataset.theme === "light" ? "light" : "dark";
  }
  return "dark";
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">(initialTheme);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem("phoenix-theme", next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="grid size-11 place-items-center rounded-xl border border-white/12 text-white transition hover:border-[color:var(--brand-accent)] hover:text-[color:var(--brand-accent)] lg:size-10"
      aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={theme === "dark" ? false : true}
    >
      {theme === "dark" ? <Moon className="size-5" aria-hidden="true" /> : <Sun className="size-5" aria-hidden="true" />}
    </button>
  );
}
