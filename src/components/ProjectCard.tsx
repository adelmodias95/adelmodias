"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ResolvedProject } from "@/data/projects";
import { ProjectLogo } from "@/components/ProjectLogo";

interface ProjectCardProps {
  project: ResolvedProject;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-all duration-200 hover:border-border-strong hover:bg-surface sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <ProjectLogo
            src={project.logo}
            alt={`Logo do projeto ${project.name}`}
            projectName={project.name}
            exists={project.logoExists}
            size="md"
          />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
                {project.category}
              </span>
              <span className="text-border-strong" aria-hidden="true">
                /
              </span>
              <span className="font-mono text-[11px] text-fg-muted">
                {project.year}
              </span>
            </div>
            <h3 className="mt-1 text-xl font-semibold tracking-tight text-fg">
              {project.name}
            </h3>
          </div>
        </div>
      </div>

      <p className="mt-5 text-sm leading-relaxed text-fg-secondary">
        {project.summary}
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-border bg-surface-muted/80 px-2.5 py-1 font-mono text-[11px] text-fg-secondary"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-auto pt-7">
        <Link
          href={`/projetos/${project.slug}`}
          className="inline-flex w-full items-center justify-between rounded-xl border border-border bg-bg px-4 py-2.5 text-sm font-medium text-fg transition-colors hover:border-accent/50 hover:bg-accent-soft/40 hover:text-accent"
        >
          <span>Ver detalhes do projeto</span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
