
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import type { SupabaseProduct } from "@/types/supabase-product";

interface ProductCardProps {
  product: SupabaseProduct;
}

export function ProductCard({ product }: ProductCardProps) {
  const formattedPrice = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(product.price);

  return (
    <article className="product-card">
      <Link
        href={`/produtos/${product.slug}`}
        className="product-image-link"
        aria-label={`Ver detalhes de ${product.name}`}
      >
        <div className="product-image">
          {product.images[0] ? (
            <div
              className="product-image-preview"
              style={{
                backgroundImage: `url("${product.images[0].url}")`,
              }}
              role="img"
              aria-label={product.images[0].altText ?? product.name}
            />
          ) : (
            <span>Foto em breve</span>
          )}
        </div>
      </Link>

      <div className="product-card-content">
        <p className="product-category">
          {product.sizeLabel ?? "Consulte tamanhos"}
        </p>

        <h3>{product.name}</h3>

        <strong>{formattedPrice}</strong>

        {product.colors.length > 0 && (
          <p className="product-category">
            Cores: {product.colors.map((color) => color.name).join(", ")}
          </p>
        )}

        <Link
          href={`/produtos/${product.slug}`}
          className="product-card-link"
        >
          <ShoppingBag size={16} />
          Ver produto
        </Link>
      </div>
    </article>
  );
}
