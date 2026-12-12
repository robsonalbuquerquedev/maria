
"use client";

import { useState } from "react";
import { StockColorRow } from "@/components/admin/stock-color-row";
import type { AdminStockProduct } from "@/types/supabase-product";

type StockFilter = "all" | "out" | "low" | "available";

interface StockProductListProps {
  products: AdminStockProduct[];
}

export function StockProductList({
  products,
}: StockProductListProps) {
  const [activeFilter, setActiveFilter] =
    useState<StockFilter>("all");

  const filterCounts = {
    all: products.length,

    out: products.filter((product) =>
      product.colors.some(
        (color) => color.stockQuantity === 0,
      ),
    ).length,

    low: products.filter((product) =>
      product.colors.some(
        (color) => color.stockQuantity === 1,
      ),
    ).length,

    available: products.filter(
      (product) =>
        product.colors.length > 0 &&
        product.colors.every(
          (color) => color.stockQuantity >= 2,
        ),
    ).length,
  };

  const filters: {
    value: StockFilter;
    label: string;
  }[] = [
    { value: "all", label: "Todos" },
    { value: "out", label: "Esgotados" },
    { value: "low", label: "Últimas unidades" },
    { value: "available", label: "Disponíveis" },
  ];

  const filteredProducts = products.filter((product) => {
    if (activeFilter === "all") {
      return true;
    }

    if (activeFilter === "out") {
      return product.colors.some(
        (color) => color.stockQuantity === 0,
      );
    }

    if (activeFilter === "low") {
      return product.colors.some(
        (color) => color.stockQuantity === 1,
      );
    }

    return (
      product.colors.length > 0 &&
      product.colors.every(
        (color) => color.stockQuantity >= 2,
      )
    );
  });

  return (
    <section className="mt-8 space-y-5">
      <div>
        <h2 className="text-xl font-semibold text-[#684a50]">
          Produtos
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Filtre os produtos de acordo com a situação do estoque.
        </p>
      </div>

      <div
        className="flex flex-wrap gap-2"
        aria-label="Filtros de estoque"
      >
        {filters.map((filter) => {
          const isActive = activeFilter === filter.value;

          return (
            <button
              key={filter.value}
              type="button"
              onClick={() => setActiveFilter(filter.value)}
              aria-pressed={isActive}
              className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
                isActive
                  ? "border-[#d986a1] bg-[#d986a1] text-white"
                  : "border-gray-200 bg-white text-[#684a50] hover:border-[#d986a1]"
              }`}
            >
              {filter.label}

              <span
                className={`rounded-full px-2 py-0.5 text-xs ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {filterCounts[filter.value]}
              </span>
            </button>
          );
        })}
      </div>

      <p className="text-sm text-gray-500">
        {filteredProducts.length}{" "}
        {filteredProducts.length === 1
          ? "produto encontrado"
          : "produtos encontrados"}
      </p>

      {filteredProducts.length === 0 ? (
        <div className="rounded-xl bg-white p-8 text-center shadow-sm">
          <p className="text-sm text-gray-500">
            Nenhum produto encontrado nesta situação de estoque.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="rounded-xl bg-white p-5 shadow-sm sm:p-6"
            >
              <header className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <h3 className="text-lg font-semibold text-[#684a50]">
                  {product.name}
                </h3>

                <span
                  className={`w-fit rounded-full px-3 py-1 text-xs font-medium ${
                    product.isActive
                      ? "bg-green-50 text-green-700"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {product.isActive ? "Ativo" : "Inativo"}
                </span>
              </header>

              <div className="mt-5">
                {product.colors.length === 0 ? (
                  <p className="text-sm text-gray-500">
                    Nenhuma cor cadastrada para este produto.
                  </p>
                ) : (
                  <div className="divide-y divide-gray-100">
                    {product.colors.map((color) => (
                      <StockColorRow
                        key={color.id}
                        colorId={color.id}
                        colorName={color.name}
                        stockQuantity={color.stockQuantity}
                      />
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
