
import { Suspense } from "react";

import { getAdminStockProducts } from "@/data/supabase-products";
import { requireAdmin } from "@/lib/supabase/admin";
import { signOut } from "../actions";
import { StockProductList } from "@/components/admin/stock-product-list";

async function StockContent() {
  await requireAdmin();

  const products = await getAdminStockProducts();

  const totalColors = products.reduce(
    (total, product) => total + product.colors.length,
    0,
  );

  const totalUnits = products.reduce(
    (total, product) =>
      total +
      product.colors.reduce(
        (colorTotal, color) => colorTotal + color.stockQuantity,
        0,
      ),
    0,
  );

  const outOfStockColors = products.reduce(
    (total, product) =>
      total +
      product.colors.filter(
        (color) => color.stockQuantity === 0,
      ).length,
    0,
  );

  const lowStockColors = products.reduce(
    (total, product) =>
      total +
      product.colors.filter(
        (color) => color.stockQuantity === 1,
      ).length,
    0,
  );

  return (
    <main className="min-h-screen bg-[#fff8fa] px-4 py-10">
      <section className="mx-auto max-w-5xl">
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-serif text-4xl text-[#d986a1]">
              Mariá
            </h1>

            <p className="mt-2 text-sm text-[#684a50]">
              Administração de estoque
            </p>
          </div>

          <form action={signOut}>
            <button
              type="submit"
              className="rounded-lg border border-gray-200 px-4 py-2 text-sm text-[#684a50] transition hover:bg-white"
            >
              Sair
            </button>
          </form>
        </header>

        <section className="mt-10">
          <div>
            <h2 className="text-2xl font-semibold text-[#684a50]">
              Controle de estoque
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Consulte os produtos, suas cores e as quantidades
              disponíveis.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-xl bg-white p-5 shadow-sm">
              <p className="text-sm text-gray-500">
                Produtos cadastrados
              </p>

              <p className="mt-2 text-2xl font-semibold text-[#684a50]">
                {products.length}
              </p>
            </div>

            <div className="rounded-xl bg-white p-5 shadow-sm">
              <p className="text-sm text-gray-500">
                Variações de cores
              </p>

              <p className="mt-2 text-2xl font-semibold text-[#684a50]">
                {totalColors}
              </p>
            </div>

            <div className="rounded-xl bg-white p-5 shadow-sm">
              <p className="text-sm text-gray-500">
                Unidades em estoque
              </p>

              <p className="mt-2 text-2xl font-semibold text-[#684a50]">
                {totalUnits}
              </p>
            </div>

            <div className="rounded-xl bg-white p-5 shadow-sm">
              <p className="text-sm text-gray-500">
                Cores esgotadas
              </p>

              <p className="mt-2 text-2xl font-semibold text-red-600">
                {outOfStockColors}
              </p>
            </div>

            <div className="rounded-xl bg-white p-5 shadow-sm">
              <p className="text-sm text-gray-500">
                Últimas unidades
              </p>

              <p className="mt-2 text-2xl font-semibold text-amber-600">
                {lowStockColors}
              </p>
            </div>
          </div>
        </section>

        <StockProductList products={products} />
      </section>
    </main>
  );
}

export default function StockPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#fff8fa] px-4 py-10">
          <section className="mx-auto max-w-5xl">
            <p className="text-sm text-[#684a50]">
              Carregando administração de estoque...
            </p>
          </section>
        </main>
      }
    >
      <StockContent />
    </Suspense>
  );
}
