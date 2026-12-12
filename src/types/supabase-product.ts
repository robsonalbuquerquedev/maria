
export interface SupabaseProductColor {
  id: string;
  name: string;
  stockQuantity: number;
}

export interface SupabaseProductImage {
  id: string;
  colorId: string | null;
  url: string;
  altText: string | null;
  sortOrder: number;
}

export interface SupabaseProduct {
  id: string;
  name: string;
  slug: string;
  description: string;
  material: string | null;
  price: number;
  sizeLabel: string | null;
  colors: SupabaseProductColor[];
  images: SupabaseProductImage[];
}

export interface AdminStockColor {
  id: string;
  name: string;
  stockQuantity: number;
}

export interface AdminStockProduct {
  id: string;
  name: string;
  isActive: boolean;
  colors: AdminStockColor[];
}
