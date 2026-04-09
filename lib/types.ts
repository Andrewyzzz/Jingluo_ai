export type Subcategory = "独享账号" | "代订阅";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: "Claude";
  subcategory: Subcategory;
  price: number;
  specBadge: string;
  tagline: string;
  description: string;
  highlights: string[];
}
