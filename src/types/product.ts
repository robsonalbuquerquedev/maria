
export interface ProductVariant {
  id: string;
  size: string;
  color: string;
  stock: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  category: string;
  images: string[];
  variants: ProductVariant[];
  featured: boolean;
  active: boolean;
}

export type ProductAvailability =
  | "available"
  | "low-stock"
  | "out-of-stock";
