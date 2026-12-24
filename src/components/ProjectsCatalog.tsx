"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import type { ResolvedProject } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";

interface ProjectsCatalogProps {
  projects: ResolvedProject[];
  technologies: string[];
}

export function ProjectsCatalog({
  projects,
  technologies,
}: ProjectsCatalogProps) {
  const [selectedTech, setSelectedTech] = useState<string>("Todos");

  const filterOptions = useMemo(
    () => ["Todos", ...technologies],
    [technologies]
  );

  const filteredProjects = useMemo(() => {
    if (selectedTech === "Todos") return projects;
    return projects.filter((project) => project.stack.includes(selectedTech));
  }, [projects, selectedTech]);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filtrar projetos por tecnologia"
        className="flex flex-wrap items-center gap-2"
      >
        {filterOptions.map((tech) => {
          const active = selectedTech === tech;
          return (
            <button
              key={tech}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedTech(tech)}
              className={`relative cursor-pointer rounded-full px-4 py-2 font-mono text-xs font-medium transition-colors ${
                active
                  ? "text-bg"
                  : "border border-border bg-surface text-fg-secondary hover:border-border-strong hover:text-fg"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="projectFilterPill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-fg"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{tech}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-between border-b border-border pb-4">
        <p className="font-mono text-xs text-fg-muted">
          {filteredProjects.length}{" "}
          {filteredProjects.length === 1
            ? "projeto encontrado"
            : "projetos encontrados"}
          {selectedTech !== "Todos" ? ` com ${selectedTech}` : ""}
        </p>
        {selectedTech !== "Todos" && (
          <button
            type="button"
            onClick={() => setSelectedTech("Todos")}
            className="cursor-pointer font-mono text-xs text-accent transition-opacity hover:opacity-80"
          >
            Limpar filtro
          </button>
        )}
      </div>

      {filteredProjects.length > 0 ? (
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border border-dashed border-border-strong bg-surface-muted/40 px-6 py-14 text-center">
          <p className="text-sm font-medium text-fg">
            Nenhum projeto encontrado para esta tecnologia.
          </p>
          <button
            type="button"
            onClick={() => setSelectedTech("Todos")}
            className="mt-4 cursor-pointer rounded-lg border border-border bg-surface px-4 py-2 text-xs font-medium text-fg hover:border-border-strong"
          >
            Mostrar todos os projetos
          </button>
        </div>
      )}
    </div>
  );
}
