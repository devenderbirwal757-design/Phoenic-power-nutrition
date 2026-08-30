import type { Business } from "@/types/business";

export const business: Business = {
  name: "Phoenix Power Nutrition",
  address: "Bhapra Road, Samalkha, Panipat, Haryana, India",
  phoneInternational: "+917027102329",
  phoneDisplay: "7027102329",
  whatsappNumber: "917027102329",
  hours: "24/7 Open",
  // Add verified public profile URLs before production launch.
  instagram: {
    label: "Instagram",
    handle: "@phoenix_power_nutrition7",
  },
  facebook: {
    label: "Facebook",
    handle: "@phoenix_power_nutrition7",
  },
  // Replace with the verified Google Business Profile/place URL before launch.
  directionsUrl: undefined,
  messages: {
    generalEnquiry:
      "Hi Phoenix Power Nutrition, I would like to know more about your products.",
    productEnquiry: (productName) =>
      `Hi Phoenix Power Nutrition, I am interested in ${productName}. Please share the current price and availability.`,
  },
};
