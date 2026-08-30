import { business } from "@/data/business";

export function createDirectionsUrl(): string {
  if (business.directionsUrl) {
    return business.directionsUrl;
  }

  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.address)}`;
}
