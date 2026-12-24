"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ResolvedProject } from "@/data/projects";
import { SectionHeader } from "@/components/SectionHeader";
import { ProjectCard } from "@/components/ProjectCard";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/MotionPrimitives";

interface FeaturedProjectsSectionProps {
  projects: ResolvedProject[];
}

export function FeaturedProjectsSection({
  projects,
}: FeaturedProjectsSectionProps) {
  return (
    <section id="projetos" className="border-b border-border bg-surface-muted/30 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <FadeIn className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow="Projetos em Destaque"
            title="Sistemas reais construídos de ponta a ponta"
            description="Uma seleção de produtos desenvolvidos com foco em clareza de negócio, boa arquitetura e experiência fluida."
          />

          <Link
            href="/projetos"
            className="no-print inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-medium text-fg transition-colors hover:border-border-strong hover:bg-surface-muted sm:self-auto"
          >
            Ver todos os projetos
            <ArrowRight className="h-4 w-4 text-fg-secondary" aria-hidden="true" />
          </Link>
        </FadeIn>

        <StaggerContainer className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <StaggerItem key={project.slug} className="h-full">
              <ProjectCard project={project} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
