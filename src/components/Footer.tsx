import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-bg">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <p className="text-sm font-medium text-fg">
            {profile.name}
            <span className="ml-2 font-mono text-xs font-normal text-fg-muted">
              · {profile.role}
            </span>
          </p>
          <p className="text-xs text-fg-muted">
            © {currentYear} {profile.name}. Desenvolvendo para a web desde{" "}
            {profile.sinceYear}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-fg-secondary">
          <Link href="/#sobre" className="transition-colors hover:text-fg">
            Sobre
          </Link>
          <Link href="/projetos" className="transition-colors hover:text-fg">
            Projetos
          </Link>
          <Link href="/#experiencia" className="transition-colors hover:text-fg">
            Experiência
          </Link>
          <Link href="/#contato" className="transition-colors hover:text-fg">
            Contato
          </Link>
          <a
            href="#top"
            className="inline-flex items-center gap-1 rounded-md border border-border px-2.5 py-1.5 text-xs text-fg-secondary transition-colors hover:border-border-strong hover:text-fg"
          >
            <ArrowUp className="h-3 w-3" aria-hidden="true" />
            Topo
          </a>
        </div>
      </div>
    </footer>
  );
}
