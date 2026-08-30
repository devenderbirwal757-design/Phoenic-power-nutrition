import type { Product } from "@/types/product";

// Add only client-approved details. Missing price and imagery intentionally use safe fallbacks.
export const products: Product[] = [
  { id: "ppn-super-weight-gain", slug: "ppn-super-weight-gain", name: "PPN Super Weight Gain", brand: "Phoenix Power Nutrition", categoryId: "weight-gain", description: "Product details and approved description will be added here.", isFeatured: true, isPpnProduct: true, status: "active" },
  { id: "ppn-whey-protein", slug: "ppn-whey-protein", name: "PPN Whey Protein", brand: "Phoenix Power Nutrition", categoryId: "whey-protein", description: "Product details and approved description will be added here.", isFeatured: true, isPpnProduct: true, status: "active" },
  { id: "ppn-liver-detox", slug: "ppn-liver-detox", name: "PPN Liver Detox", brand: "Phoenix Power Nutrition", categoryId: "vitamins", description: "Product details and approved description will be added here.", isFeatured: true, isPpnProduct: true, status: "active" },
];
