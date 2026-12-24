"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Briefcase,
  ChevronDown,
  ChevronUp,
  Expand,
  ExternalLink,
  Globe,
  ImageIcon,
  MapPin,
  X,
} from "lucide-react";
import type {
  ResolvedPublishedWorkProject,
  ResolvedWorkExperience,
} from "@/data/experience";
import { SectionHeader } from "@/components/SectionHeader";
import { FadeIn } from "@/components/MotionPrimitives";

interface ExperienceSectionProps {
  experiences: ResolvedWorkExperience[];
}

const INITIAL_VISIBLE_PROJECTS = 6;

function getFileName(path: string): string {
  const parts = path.split("/");
  return parts[parts.length - 1] || "projeto.png";
}

function PublishedProjectsShowcase({
  company,
  highlightMetric,
  note,
  projects,
  onPreview,
}: {
  company: string;
  highlightMetric?: string;
  note?: string;
  projects: ResolvedPublishedWorkProject[];
  onPreview: (project: ResolvedPublishedWorkProject) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  const hasMore = projects.length > INITIAL_VISIBLE_PROJECTS;
  const visibleProjects = expanded
    ? projects
    : projects.slice(0, INITIAL_VISIBLE_PROJECTS);

  return (
    <div className="mt-7 border-t border-border pt-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Globe className="h-4 w-4 text-accent" aria-hidden="true" />
            <h4 className="text-sm font-semibold tracking-tight text-fg">
              Projetos Publicados na {company}
            </h4>
          </div>
          {note && (
            <p className="mt-1.5 text-xs leading-relaxed text-fg-secondary">
              {note}
            </p>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {highlightMetric && (
            <span className="rounded-full border border-accent/30 bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
              {highlightMetric}
            </span>
          )}
          <span className="rounded-full border border-border bg-bg px-2.5 py-0.5 font-mono text-[11px] text-fg-muted">
            {projects.length}{" "}
            {projects.length === 1 ? "exemplo" : "exemplos"}
          </span>
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project) => {
          const showImage = project.imageExists && !failedIds[project.id];
          const hasUrl = Boolean(project.url?.trim());

          return (
            <div
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-border bg-bg transition-colors hover:border-border-strong"
            >
              <div className="relative aspect-video w-full overflow-hidden border-b border-border bg-surface-muted/70">
                {showImage ? (
                  <button
                    type="button"
                    onClick={() => onPreview(project)}
                    aria-label={`Ampliar print da home de ${project.name}`}
                    className="relative block h-full w-full cursor-pointer text-left focus-visible:outline-none"
                  >
                    <img
                      src={project.image}
                      alt={`Home page do projeto ${project.name}`}
                      loading="lazy"
                      onError={() =>
                        setFailedIds((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-md border border-border/80 bg-bg/85 px-2 py-1 font-mono text-[10px] text-fg opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                      <Expand className="h-3 w-3" aria-hidden="true" />
                      Ampliar
                    </span>
                  </button>
                ) : (
                  <div
                    title={`Envie o print em public${project.image}`}
                    className="flex h-full w-full flex-col items-center justify-center gap-1.5 px-4 text-center text-fg-muted"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-dashed border-border-strong bg-surface">
                      <ImageIcon
                        className="h-4 w-4 opacity-70"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="font-mono text-[11px] text-fg-secondary">
                      {getFileName(project.image)}
                    </span>
                    <span className="text-[11px] text-fg-muted">
                      Print da home (16:9)
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-1 items-center justify-between gap-3 px-3.5 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-fg">
                    {project.name}
                  </p>
                  {project.segment && (
                    <p className="truncate font-mono text-[11px] text-fg-muted">
                      {project.segment}
                    </p>
                  )}
                </div>

                {hasUrl ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Acessar site ${project.name}`}
                    title={`Abrir ${project.name}`}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-xs font-medium text-fg transition-colors hover:border-accent/50 hover:bg-accent-soft/40 hover:text-accent"
                  >
                    <span>Acessar</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="shrink-0 rounded-lg border border-dashed border-border-strong px-2 py-1 font-mono text-[10px] text-fg-muted">
                    Link em breve
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {hasMore && (
        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-border bg-bg px-4 py-2 text-xs font-medium text-fg-secondary transition-colors hover:border-border-strong hover:text-fg"
          >
            {expanded ? (
              <>
                Mostrar menos
                <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              </>
            ) : (
              <>
                Ver todos os {projects.length} projetos
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}

export function ExperienceSection({
  experiences,
}: ExperienceSectionProps) {
  const [activePreview, setActivePreview] =
    useState<ResolvedPublishedWorkProject | null>(null);

  useEffect(() => {
    if (!activePreview) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActivePreview(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePreview]);

  return (
    <section
      id="experiencia"
      className="border-b border-border py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <FadeIn>
          <SectionHeader
            eyebrow="Histórico Profissional"
            title="Trajetória construída em projetos reais"
            description="Experiência consolidada em desenvolvimento Front-end e Full Stack, com passagem por projetos de alta visibilidade, performance e SEO."
          />
        </FadeIn>

        {/* Timeline vertical */}
        <div className="relative mt-14 space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[15px] before:hidden before:w-px before:bg-border md:pl-10 md:before:block">
          {experiences.map((exp, index) => (
            <FadeIn key={exp.id} delay={index * 0.06}>
              <article className="relative rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-border-strong sm:p-8">
                {/* Timeline dot (desktop) */}
                <span
                  aria-hidden="true"
                  className={`absolute top-8 -left-[33px] hidden h-3.5 w-3.5 rounded-full border-2 md:block ${
                    exp.highlight
                      ? "border-accent bg-accent shadow-[0_0_0_4px_var(--accent-soft)]"
                      : "border-border-strong bg-bg"
                  }`}
                />

                {/* Cabeçalho da empresa */}
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div className="flex items-start gap-3.5">
                    {exp.logo && exp.logoExists ? (
                      <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-surface-muted">
                        <img
                          src={exp.logo}
                          alt={`Logo ${exp.company}`}
                          className="h-full w-full object-cover"
                        />
                      </span>
                    ) : (
                      <span
                        className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                          exp.highlight
                            ? "border-accent/30 bg-accent-soft text-accent"
                            : "border-border bg-surface-muted text-fg-secondary"
                        }`}
                      >
                        <Briefcase className="h-4 w-4" aria-hidden="true" />
                      </span>
                    )}
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-xl font-semibold tracking-tight text-fg">
                          {exp.company}
                        </h3>
                        <span className="rounded-full border border-border bg-surface-muted px-2.5 py-0.5 font-mono text-[11px] text-fg-secondary">
                          {exp.totalDuration}
                        </span>
                        {exp.highlightMetric && (
                          <span className="rounded-full border border-accent/30 bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
                            {exp.highlightMetric}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-fg-muted">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {exp.location}
                      </p>
                    </div>
                  </div>

                  <span className="font-mono text-xs text-fg-muted sm:text-right">
                    {exp.period}
                  </span>
                </div>

                {/* Cargos (suporta progressão dentro da mesma empresa) */}
                {exp.roles.length > 1 ? (
                  <ol className="relative mt-5 space-y-3 border-l border-border pl-4">
                    {exp.roles.map((role, rIdx) => (
                      <li key={role.title} className="relative">
                        <span
                          aria-hidden="true"
                          className={`absolute top-1.5 -left-[21px] h-2 w-2 rounded-full ${
                            rIdx === 0 ? "bg-accent" : "bg-border-strong"
                          }`}
                        />
                        <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                          <p className="text-sm font-semibold text-fg">
                            {role.title}
                          </p>
                          <p className="font-mono text-xs text-fg-muted">
                            {role.period} · {role.duration}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p className="mt-4 text-sm font-semibold text-fg">
                    {exp.roles[0]?.title}
                  </p>
                )}

                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-fg-secondary">
                  {exp.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-border bg-surface-muted/80 px-2.5 py-1 font-mono text-[11px] text-fg-secondary"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Vitrine exclusiva para experiências com projetos publicados (ex: MZ Group) */}
                {exp.publishedProjects && exp.publishedProjects.length > 0 && (
                  <PublishedProjectsShowcase
                    company={exp.company}
                    highlightMetric={exp.highlightMetric}
                    note={exp.publishedProjectsNote}
                    projects={exp.publishedProjects}
                    onPreview={setActivePreview}
                  />
                )}
              </article>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* Lightbox para visualização ampliada dos prints */}
      <AnimatePresence>
        {activePreview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePreview(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-bg/90 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-3.5">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-fg">
                    {activePreview.name}
                  </p>
                  {activePreview.segment && (
                    <p className="truncate font-mono text-xs text-fg-muted">
                      {activePreview.segment}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {activePreview.url?.trim() && (
                    <a
                      href={activePreview.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-fg px-3 py-1.5 text-xs font-medium text-bg transition-opacity hover:opacity-90"
                    >
                      Acessar site
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setActivePreview(null)}
                    aria-label="Fechar visualização"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-bg text-fg-secondary transition-colors hover:border-border-strong hover:text-fg"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="max-h-[78vh] overflow-auto bg-surface-muted">
                <img
                  src={activePreview.image}
                  alt={`Home page do projeto ${activePreview.name}`}
                  className="h-auto w-full object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
