
import { Suspense } from "react";
import type { Metadata } from "next";

import { ProductFilters } from "@/components/products/product-filters";
import { getSupabaseProducts } from "@/data/supabase-products";

export const metadata: Metadata = {
  title: "Nossos produtos",
  description: "Explore a coleção de moda feminina Mariá.",
};

async function ProductCatalog() {
  const products = await getSupabaseProducts();

  return <ProductFilters products={products} />;
}

export default function ProductsPage() {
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

        <Suspense
          fallback={
            <p className="catalog-count">
              Carregando produtos...
            </p>
          }
        >
          <ProductCatalog />
        </Suspense>
      </div>
    </main>
  );
}
