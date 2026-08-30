import type { Metadata } from "next";

import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Phoenix Power Nutrition | Supplements, Protein & Vitamins in Samalkha",
  description:
    "Explore protein, weight gain, weight management, vitamins and fitness nutrition at Phoenix Power Nutrition in Samalkha, Panipat. Contact us on WhatsApp or call for price and availability.",
  openGraph: {
    title: "Phoenix Power Nutrition — Supplements & Fitness Nutrition in Samalkha",
    description: "Explore nutrition categories and the Phoenix Power Nutrition range. Contact us for current price and availability.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Phoenix Power Nutrition — Supplements & Fitness Nutrition in Samalkha",
    description: "Explore nutrition categories and the Phoenix Power Nutrition range. Contact us for current price and availability.",
  },
};

const themeInit = `(function(){try{var t=localStorage.getItem("phoenix-theme");if(!t){t=window.matchMedia&&window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";}document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme="dark";}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
