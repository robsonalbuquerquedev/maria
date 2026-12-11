
"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { SupabaseProduct } from "@/types/supabase-product";
import { ProductGrid } from "./product-grid";

interface ProductFiltersProps {
  products: SupabaseProduct[];
}

export function ProductFilters({ products }: ProductFiltersProps) {
  const [search, setSearch] = useState("");

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    if (!normalizedSearch) {
      return products;
    }

    return products.filter((product) => {
      const matchesName = product.name
        .toLowerCase()
        .includes(normalizedSearch);

      const matchesColor = product.colors.some((color) =>
        color.name.toLowerCase().includes(normalizedSearch),
      );

      return matchesName || matchesColor;
    });
  }, [products, search]);

  return (
    <section className="catalog">
      <div className="catalog-controls">
        <label className="search-field">
          <Search size={19} />

          <input
            type="search"
            placeholder="O que você está procurando?"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
      </div>

      <p className="catalog-count">
        {filteredProducts.length} produtos encontrados
      </p>

      <ProductGrid products={filteredProducts} />
    </section>
  );
}
