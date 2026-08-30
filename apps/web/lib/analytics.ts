export type AnalyticsEvent =
  | "whatsapp_click"
  | "call_click"
  | "directions_click"
  | "product_enquiry_click"
  | "category_filter_click"
  | "product_card_view"
  | "instagram_click"
  | "facebook_click"
  | "mobile_action_bar_click";

export type AnalyticsContext = string;

export function parseEvent(name: string | null): AnalyticsEvent | null {
  if (!name) return null;
  switch (name) {
    case "whatsapp_click":
    case "call_click":
    case "directions_click":
    case "product_enquiry_click":
    case "category_filter_click":
    case "product_card_view":
    case "instagram_click":
    case "facebook_click":
    case "mobile_action_bar_click":
      return name;
    default:
      return null;
  }
}
