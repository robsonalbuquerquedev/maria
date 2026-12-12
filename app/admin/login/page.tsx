
import { Suspense } from "react";
import { signIn } from "./actions";

interface LoginPageProps {
  searchParams: Promise<{
    error?: string;
  }>;
}

async function LoginContent({
  searchParams,
}: LoginPageProps) {
  const { error } = await searchParams;

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fff8fa] px-4">
      <section className="w-full max-w-md rounded-2xl bg-white p-8 shadow-sm">
        <div className="mb-8 text-center">
          <h1 className="font-serif text-4xl text-[#d986a1]">
            Mariá
          </h1>

          <h2 className="mt-4 text-xl font-semibold text-[#684a50]">
            Acesso administrativo
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Entre para gerenciar o estoque da loja.
          </p>
        </div>

        {error && (
          <p
            role="alert"
            className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700"
          >
            {error === "unauthorized"
              ? "Esta conta não possui autorização para acessar o painel."
              : "E-mail ou senha inválidos. Verifique seus dados."}
          </p>
        )}

        <form action={signIn} className="space-y-5">
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-[#684a50]"
            >
              E-mail
            </label>

            <input
              id="email"
              name="email"
              type="email"
              autoComplete="username"
              required
              className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-[#d986a1]"
              placeholder="Digite seu e-mail"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium text-[#684a50]"
            >
              Senha
            </label>

            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-[#d986a1]"
              placeholder="Digite sua senha"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-[#d986a1] px-4 py-3 font-medium text-white transition hover:bg-[#c87591]"
          >
            Entrar
          </button>
        </form>
      </section>
    </main>
  );
}

export default function LoginPage({
  searchParams,
}: LoginPageProps) {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#fff8fa] px-4">
          <p className="text-sm text-[#684a50]">
            Carregando acesso administrativo...
          </p>
        </main>
      }
    >
      <LoginContent searchParams={searchParams} />
    </Suspense>
  );
}
