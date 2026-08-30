export type Product = {
  id: string;
  slug: string;
  name: string;
  brand?: string;
  categoryId: string;
  description?: string;
  image?: { src: string; alt: string };
  priceLabel?: string;
  availabilityLabel?: string;
  isFeatured?: boolean;
  isPpnProduct?: boolean;
  status: "active" | "draft";
};

export type Category = {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: "weight-gain" | "weight-loss" | "protein" | "vitamins" | "fitness" | "ppn";
  featured?: boolean;
};
