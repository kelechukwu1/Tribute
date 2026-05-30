export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  interval: "month" | "year" | "lifetime";
  description: string;
  features: string[];
  recommended?: boolean;
}
