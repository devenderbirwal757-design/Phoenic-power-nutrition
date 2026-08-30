import type { Metadata, Viewport } from "next";

import { business } from "@/data/business";
import { LocalBusinessJsonLd } from "@/components/seo/local-business";
import { AnalyticsProvider } from "@/components/analytics/analytics-provider";

import "@/styles/globals.css";

const siteTitle = "Phoenix Power Nutrition | Supplements, Protein & Vitamins in Samalkha";
const siteDescription = business.description;

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  title: {
    default: siteTitle,
    template: `${business.name} | %s`,
  },
  description: siteDescription,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "/",
    siteName: business.name,
    type: "website",
    locale: "en_IN",
    images: [{ url: "/icon.png", width: 512, height: 512, alt: business.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/icon.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#07131c" },
    { media: "(prefers-color-scheme: light)", color: "#f5f7fa" },
  ],
  width: "device-width",
  initialScale: 1,
};

const themeInit = `(function(){try{var t=localStorage.getItem("phoenix-theme");if(!t){t=window.matchMedia&&window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";}document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme="dark";}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <LocalBusinessJsonLd />
      </head>
      <body>
        <AnalyticsProvider />
        {children}
      </body>
    </html>
  );
}
