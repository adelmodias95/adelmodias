import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getAllProjectTechnologies, projects } from "@/data/projects";
import { resolveProjectAssets } from "@/lib/assets";
import { SectionHeader } from "@/components/SectionHeader";
import { ProjectsCatalog } from "@/components/ProjectsCatalog";

export const metadata: Metadata = {
  title: "Projetos",
  description:
    "Catálogo completo de sistemas e aplicações desenvolvidos por Adelmo.",
};

export default function ProjectsPage() {
  const resolvedProjects = projects.map(resolveProjectAssets);
  const technologies = getAllProjectTechnologies();

  return (
    <div className="mx-auto max-w-6xl px-6 pt-28 pb-24 sm:pt-36">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-fg-secondary transition-colors hover:text-fg"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Voltar para o início
      </Link>

      <div className="mt-8">
        <SectionHeader
          eyebrow="Portfólio"
          title="Todos os Projetos"
          description="Sistemas web construídos de ponta a ponta. Filtre por tecnologia para explorar a stack aplicada em cada solução."
        />
      </div>

      <div className="mt-10">
        <ProjectsCatalog
          projects={resolvedProjects}
          technologies={technologies}
        />
      </div>
    </div>
  );
}
