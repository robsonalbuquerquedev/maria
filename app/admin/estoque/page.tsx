
import { getAdminStockProducts } from "@/data/supabase-products";
import { requireAdmin } from "@/lib/supabase/admin";
import { signOut } from "../actions";

export default async function StockPage() {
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

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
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
          </div>
        </section>

        <section className="mt-8 space-y-4">
          {products.length === 0 ? (
            <div className="rounded-xl bg-white p-8 text-center shadow-sm">
              <p className="text-sm text-gray-500">
                Nenhum produto cadastrado.
              </p>
            </div>
          ) : (
            products.map((product) => (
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
                        <div
                          key={color.id}
                          className="flex items-center justify-between gap-4 py-3"
                        >
                          <span className="text-sm text-[#684a50]">
                            {color.name}
                          </span>

                          <span className="text-sm font-medium text-[#684a50]">
                            {color.stockQuantity}{" "}
                            {color.stockQuantity === 1
                              ? "unidade"
                              : "unidades"}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))
          )}
        </section>
      </section>
    </main>
  );
}
