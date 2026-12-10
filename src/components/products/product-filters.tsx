
"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import type { Product } from "@/types/product";
import { ProductGrid } from "./product-grid";
import { getProductAvailability } from "@/data/products";

interface ProductFiltersProps {
  products: Product[];
}

export function ProductFilters({
  products,
}: ProductFiltersProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Todas");
  const [availability, setAvailability] = useState("all");

  const categories = [
    "Todas",
    ...new Set(products.map((product) => product.category)),
  ];

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "Todas" ||
        product.category === category;

      const status = getProductAvailability(product);

      const matchesAvailability =
        availability === "all" ||
        (availability === "available" && status !== "out-of-stock") ||
        (availability === "out-of-stock" && status === "out-of-stock");

      return (
        matchesSearch &&
        matchesCategory &&
        matchesAvailability
      );
    });
  }, [products, search, category, availability]);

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

        <label className="filter-field">
          <SlidersHorizontal size={17} />

          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            aria-label="Filtrar por categoria"
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <select
          className="filter-select"
          value={availability}
          onChange={(event) => setAvailability(event.target.value)}
          aria-label="Filtrar por disponibilidade"
        >
          <option value="all">Todos os produtos</option>
          <option value="available">Disponíveis</option>
          <option value="out-of-stock">Esgotados</option>
        </select>
      </div>

      <p className="catalog-count">
        {filteredProducts.length} produtos encontrados
      </p>

      <ProductGrid products={filteredProducts} />
    </section>
  );
}
