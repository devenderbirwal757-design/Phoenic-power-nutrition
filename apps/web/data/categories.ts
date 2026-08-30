import type { Category } from "@/types/product";

export const categories: Category[] = [
  { id: "weight-gain", slug: "weight-gain", name: "Weight Gain", description: "Nutrition products for weight-gain goals.", icon: "weight-gain", featured: true },
  { id: "weight-loss", slug: "weight-loss", name: "Weight Loss", description: "Explore weight-management product options.", icon: "weight-loss", featured: true },
  { id: "whey-protein", slug: "whey-protein", name: "Whey Protein", description: "Whey and protein supplement options.", icon: "protein", featured: true },
  { id: "vitamins", slug: "vitamins", name: "Vitamins", description: "Vitamins and general nutrition products.", icon: "vitamins", featured: true },
  { id: "fitness-supplements", slug: "fitness-supplements", name: "Fitness Supplements", description: "Pre-workout, post-workout and other fitness nutrition.", icon: "fitness", featured: true },
  { id: "ppn-products", slug: "ppn-products", name: "PPN Products", description: "Explore the Phoenix Power Nutrition range.", icon: "ppn", featured: true },
];
