
import { requireAdmin } from "@/lib/supabase/admin";
import { signOut } from "../actions";

export default async function StockPage() {
  await requireAdmin();

  return (
    <main className="min-h-screen bg-[#fff8fa] px-4 py-10">
      <section className="mx-auto max-w-5xl">
        <header className="flex items-center justify-between gap-4">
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
              className="rounded-lg border border-gray-200 px-4 py-2 text-sm text-[#684a50] hover:bg-white"
            >
              Sair
            </button>
          </form>
        </header>

        <section className="mt-10 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-[#684a50]">
            Controle de estoque
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Acesso autorizado. Em breve, você poderá
            consultar e atualizar as quantidades de cada cor.
          </p>
        </section>
      </section>
    </main>
  );
}
