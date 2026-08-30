import { business } from "@/data/business";

export function createWhatsAppUrl(message = business.messages.generalEnquiry): string {
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function createProductWhatsAppUrl(productName: string): string {
  return createWhatsAppUrl(business.messages.productEnquiry(productName));
}
