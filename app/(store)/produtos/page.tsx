
import type { Metadata } from "next";
import { products } from "@/data/products";
import { ProductFilters } from "@/components/products/product-filters";

export const metadata: Metadata = {
  title: "Nossos produtos",
  description: "Explore a coleção de moda feminina Mariá.",
};

export default function ProductsPage() {
  const activeProducts = products.filter(
    (product) => product.active,
  );

  return (
    <main className="section">
      <div className="container">
        <div className="section-heading">
          <span className="hero-eyebrow">
            Descubra sua próxima peça favorita
          </span>

          <h1>Nossa coleção</h1>

          <p>
            Encontre peças versáteis para combinar
            com seu estilo.
          </p>
        </div>

        <ProductFilters products={activeProducts} />
      </div>
    </main>
  );
}
