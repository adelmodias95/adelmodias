"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDownRight, Download, Mail } from "lucide-react";
import { profile } from "@/data/profile";

interface HeroSectionProps {
  resumeExists: boolean;
}

export function HeroSection({ resumeExists }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden border-b border-border pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center gap-3"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/90 px-3.5 py-1.5 font-mono text-xs text-fg-secondary">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {profile.experienceBadge}
          </span>
          {profile.availability.available && (
            <span className="font-mono text-xs text-fg-muted">
              · {profile.availability.label}
            </span>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 max-w-4xl"
        >
          <p className="text-sm font-medium text-fg-secondary sm:text-base">
            Olá, eu sou{" "}
            <span className="font-semibold text-fg">{profile.name}</span> —{" "}
            {profile.role}
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-fg sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]">
            {profile.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-fg-secondary sm:text-lg">
            {profile.subheadline}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="no-print mt-9 flex flex-wrap items-center gap-3"
        >
          <Link
            href="#projetos"
            className="inline-flex items-center gap-2 rounded-xl bg-fg px-5 py-3 text-sm font-medium text-bg transition-opacity hover:opacity-90"
          >
            Ver Projetos
            <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <Link
            href="#contato"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-medium text-fg transition-colors hover:border-border-strong hover:bg-surface-muted"
          >
            <Mail className="h-4 w-4 text-fg-secondary" aria-hidden="true" />
            Entrar em contato
          </Link>

          {resumeExists ? (
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-xl border border-transparent px-4 py-3 text-sm font-medium text-fg-secondary transition-colors hover:border-border hover:bg-surface hover:text-fg"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Baixar CV
            </a>
          ) : (
            <button
              type="button"
              onClick={() => window.print()}
              title="Salve seu PDF em public/cv-adelmo.pdf ou imprima esta página como currículo"
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-transparent px-4 py-3 text-sm font-medium text-fg-secondary transition-colors hover:border-border hover:bg-surface hover:text-fg"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Baixar CV
            </button>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 grid max-w-2xl grid-cols-3 gap-6 border-t border-border pt-7"
        >
          {profile.metrics.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <p className="font-mono text-lg font-medium text-fg sm:text-xl">
                {metric.value}
              </p>
              <p className="text-xs text-fg-muted sm:text-sm">{metric.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
