
import type { SupabaseProduct } from "@/types/supabase-product";
import { ProductCard } from "./product-card";

interface ProductGridProps {
  products: SupabaseProduct[];
}

export function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="empty-products">
        <h3>Nenhum produto encontrado.</h3>
        <p>Tente pesquisar por outro nome ou cor.</p>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
