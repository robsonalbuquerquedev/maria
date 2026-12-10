
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import type { Product } from "@/types/product";
import {
  getProductAvailability,
} from "@/data/products";

interface ProductCardProps {
  product: Product;
}

const availabilityLabels = {
  available: "Disponível",
  "low-stock": "Últimas unidades",
  "out-of-stock": "Esgotado",
};

export function ProductCard({ product }: ProductCardProps) {
  const availability = getProductAvailability(product);

  const formattedPrice = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(product.price);

  return (
    <article className="product-card">
      <Link
        href={`/produtos/${product.slug}`}
        className="product-image-link"
      >
        <div className="product-image">
          {product.images[0] ? (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover"
            />
          ) : (
            <span>Foto em breve</span>
          )}
        </div>
      </Link>

      <div className="product-card-content">
        <span className={`stock-status ${availability}`}>
          {availabilityLabels[availability]}
        </span>

        <p className="product-category">
          {product.category}
        </p>

        <h3>{product.name}</h3>

        <strong>{formattedPrice}</strong>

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
