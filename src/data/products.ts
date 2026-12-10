
import type {
  Product,
  ProductAvailability,
} from "@/types/product";

export const products: Product[] = [
  {
    id: "1",
    name: "Body Feminino Básico",
    slug: "body-feminino-basico",
    description:
      "Body básico de poliamida, com modelagem confortável e versátil para diferentes ocasiões.",
    price: 59.90,
    category: "Bodies",
    images: ["/images/products/body-basico.jpg"],
    variants: [
      { id: "1-p", size: "P", color: "Rosa", stock: 5 },
      { id: "1-m", size: "M", color: "Rosa", stock: 3 },
      { id: "1-g", size: "G", color: "Rosa", stock: 0 },
    ],
    featured: true,
    active: true,
  },
  {
    id: "2",
    name: "Cropped Feminino",
    slug: "cropped-feminino",
    description:
      "Cropped moderno e confortável, ideal para composições casuais.",
    price: 49.90,
    category: "Croppeds",
    images: ["/images/products/cropped.jpg"],
    variants: [
      { id: "2-p", size: "P", color: "Preto", stock: 2 },
      { id: "2-m", size: "M", color: "Preto", stock: 4 },
      { id: "2-g", size: "G", color: "Preto", stock: 1 },
    ],
    featured: true,
    active: true,
  },
  {
    id: "3",
    name: "Regata Feminina",
    slug: "regata-feminina",
    description:
      "Regata versátil para acompanhar sua rotina com leveza e praticidade.",
    price: 39.90,
    category: "Regatas",
    images: ["/images/products/regata.jpg"],
    variants: [
      { id: "3-p", size: "P", color: "Branco", stock: 0 },
      { id: "3-m", size: "M", color: "Branco", stock: 0 },
      { id: "3-g", size: "G", color: "Branco", stock: 0 },
    ],
    featured: false,
    active: true,
  },
];

export function getProductAvailability(
  product: Product,
): ProductAvailability {
  const totalStock = product.variants.reduce(
    (total, variant) => total + variant.stock,
    0,
  );

  if (totalStock === 0) {
    return "out-of-stock";
  }

  if (totalStock <= 3) {
    return "low-stock";
  }

  return "available";
}

export function getProductBySlug(slug: string) {
  return products.find(
    (product) => product.slug === slug && product.active,
  );
}

export function getProductTotalStock(product: Product) {
  return product.variants.reduce(
    (total, variant) => total + variant.stock,
    0,
  );
}
