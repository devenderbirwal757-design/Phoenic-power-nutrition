import type { MetadataRoute } from "next";

import { business } from "@/data/business";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: business.name,
    short_name: "Phoenix",
    description: business.description,
    start_url: "/",
    display: "standalone",
    background_color: "#07131c",
    theme_color: "#07131c",
    icons: [
      { src: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
