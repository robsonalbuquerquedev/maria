
import type { Metadata } from "next";
import { ProductFilters } from "@/components/products/product-filters";
import { getSupabaseProducts } from "@/data/supabase-products";

export const metadata: Metadata = {
  title: "Nossos produtos",
  description: "Explore a coleção de moda feminina Mariá.",
};

export default async function ProductsPage() {
  const products = await getSupabaseProducts();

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

        <ProductFilters products={products} />
      </div>
    </main>
  );
}
