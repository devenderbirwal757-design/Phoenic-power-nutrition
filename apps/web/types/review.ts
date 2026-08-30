export type Review = {
  id: string;
  customerName: string;
  text: string;
  rating?: number;
  image?: { src: string; alt: string };
  status: "approved" | "draft";
};
