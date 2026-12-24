"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { profile } from "@/data/profile";
import { ThemeToggle } from "@/components/ThemeToggle";

const navItems = [
  { label: "Sobre", href: "/#sobre", match: "sobre" },
  { label: "Projetos", href: "/#projetos", altPath: "/projetos" },
  { label: "Experiência", href: "/#experiencia", match: "experiencia" },
  { label: "Contato", href: "/#contato", match: "contato" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isProjectsRoute = pathname.startsWith("/projetos");

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${
        scrolled || mobileOpen
          ? "border-b border-border bg-bg/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-fg"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface p-1.5 transition-colors group-hover:border-accent/50">
            <img
              src="/images/brand/logo-light.png"
              alt={`Logo ${profile.name}`}
              width={24}
              height={24}
              className="h-full w-full object-contain dark:hidden"
            />
            <img
              src="/images/brand/logo-dark.png"
              alt={`Logo ${profile.name}`}
              width={24}
              height={24}
              className="hidden h-full w-full object-contain dark:block"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span>{profile.name}</span>
            <span className="mt-0.5 hidden font-mono text-[10px] font-normal text-fg-muted sm:inline">
              full-stack.dev
            </span>
          </span>
        </Link>

        <nav aria-label="Navegação principal" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const href =
              item.altPath && isProjectsRoute ? item.altPath : item.href;
            const active = item.altPath && isProjectsRoute;
            return (
              <Link
                key={item.label}
                href={href}
                className={`rounded-lg px-3.5 py-2 text-sm transition-colors ${
                  active
                    ? "bg-surface-muted font-medium text-fg"
                    : "text-fg-secondary hover:bg-surface-muted/70 hover:text-fg"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="ml-3 pl-3 border-l border-border">
            <ThemeToggle />
          </div>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-fg-secondary transition-colors hover:border-border-strong hover:text-fg"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="overflow-hidden border-b border-border bg-bg md:hidden"
          >
            <nav
              aria-label="Navegação mobile"
              className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-4"
            >
              {navItems.map((item) => {
                const href =
                  item.altPath && isProjectsRoute ? item.altPath : item.href;
                const active = item.altPath && isProjectsRoute;
                return (
                  <Link
                    key={item.label}
                    href={href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-lg px-3 py-2.5 text-sm transition-colors ${
                      active
                        ? "bg-surface-muted font-medium text-fg"
                        : "text-fg-secondary hover:bg-surface-muted/70 hover:text-fg"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
