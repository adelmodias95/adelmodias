import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-6 py-24 text-center">
      <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
        Erro 404
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
        Página não encontrada
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-fg-secondary sm:text-base">
        O endereço que você procurou não existe ou foi movido.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-fg px-5 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-90"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Voltar para o início
      </Link>
    </div>
  );
}
