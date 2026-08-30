export type SocialLink = {
  label: string;
  handle: string;
  href?: string;
};

export type Business = {
  name: string;
  description: string;
  siteUrl: string;
  address: string;
  phoneInternational: string;
  phoneDisplay: string;
  whatsappNumber: string;
  hours: string;
  instagram: SocialLink;
  facebook: SocialLink;
  directionsUrl?: string;
  messages: {
    generalEnquiry: string;
    productEnquiry: (productName: string) => string;
  };
};
