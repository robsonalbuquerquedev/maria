
import { createClient } from "@/lib/supabase/server";
import type {
  AdminStockProduct,
  SupabaseProduct,
  SupabaseProductColor,
  SupabaseProductImage,
} from "@/types/supabase-product";

type SupabaseClient = Awaited<ReturnType<typeof createClient>>;

interface RawProductColor {
  id: string;
  name: string;
  stock_quantity: number;
}

interface RawProductImage {
  id: string;
  color_id: string | null;
  storage_path: string;
  alt_text: string | null;
  sort_order: number;
}

interface RawProduct {
  id: string;
  name: string;
  slug: string;
  description: string;
  material: string | null;
  price: number | string;
  size_label: string | null;
  product_colors: RawProductColor[] | null;
  product_images: RawProductImage[] | null;
}

interface RawAdminStockProduct {
  id: string;
  name: string;
  is_active: boolean;
  product_colors: RawProductColor[] | null;
}

const productSelection = `
  id,
  name,
  slug,
  description,
  material,
  price,
  size_label,
  created_at,
  product_colors (
    id,
    name,
    stock_quantity
  ),
  product_images (
    id,
    color_id,
    storage_path,
    alt_text,
    sort_order
  )
`;

function mapProduct(
  product: RawProduct,
  supabase: SupabaseClient,
): SupabaseProduct {
  const colors: SupabaseProductColor[] =
    (product.product_colors ?? []).map((color) => ({
      id: color.id,
      name: color.name,
      stockQuantity: color.stock_quantity,
    }));

  const images: SupabaseProductImage[] =
    (product.product_images ?? [])
      .map((image) => {
        const { data } = supabase.storage
          .from("product-images")
          .getPublicUrl(image.storage_path);

        return {
          id: image.id,
          colorId: image.color_id,
          url: data.publicUrl,
          altText: image.alt_text,
          sortOrder: image.sort_order,
        };
      })
      .sort((first, second) => first.sortOrder - second.sortOrder);

  return {
    id: product.id,
    name: product.name,
    slug: product.slug,
    description: product.description,
    material: product.material,
    price: Number(product.price),
    sizeLabel: product.size_label,
    colors,
    images,
  };
}

export async function getSupabaseProducts(): Promise<SupabaseProduct[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("products")
    .select(productSelection)
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(`Unable to fetch products: ${error.message}`);
  }

  return ((data ?? []) as RawProduct[]).map((product) =>
    mapProduct(product, supabase),
  );
}

export async function getSupabaseProductBySlug(
  slug: string,
): Promise<SupabaseProduct | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("products")
    .select(productSelection)
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();

  if (error) {
    throw new Error(`Unable to fetch product: ${error.message}`);
  }

  if (!data) {
    return null;
  }

  return mapProduct(data as RawProduct, supabase);
}

export async function getAdminStockProducts(): Promise<
  AdminStockProduct[]
> {
  const supabase = await createClient();


  const { data, error } = await supabase
    .from("products")
    .select(`
      id,
      name,
      is_active,
      product_colors (
        id,
        name,
        stock_quantity
      )
    `)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(
      `Unable to fetch admin stock products: ${error.message}`,
    );
  }

  return ((data ?? []) as RawAdminStockProduct[]).map(
    (product) => ({
      id: product.id,
      name: product.name,
      isActive: product.is_active,
      colors: (product.product_colors ?? []).map((color) => ({
        id: color.id,
        name: color.name,
        stockQuantity: color.stock_quantity,
      })),
    }),
  );
}
