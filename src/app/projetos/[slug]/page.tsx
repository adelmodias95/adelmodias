import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  Layers,
  Target,
} from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";
import { resolveProjectAssets } from "@/lib/assets";
import { ProjectLogo } from "@/components/ProjectLogo";
import { ScreenshotGallery } from "@/components/ScreenshotGallery";
import { FadeIn } from "@/components/MotionPrimitives";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Projeto não encontrado" };
  }
  return {
    title: project.name,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const rawProject = getProjectBySlug(slug);

  if (!rawProject) {
    notFound();
  }

  const project = resolveProjectAssets(rawProject);
  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const nextProject =
    projects.length > 1 ? projects[(currentIndex + 1) % projects.length] : null;

  const hasRepo = Boolean(project.links.repo?.trim());
  const hasDemo = Boolean(project.links.demo?.trim());

  return (
    <article className="mx-auto max-w-6xl px-6 pt-28 pb-24 sm:pt-36">
      <div className="no-print flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/projetos"
          className="inline-flex items-center gap-2 text-sm text-fg-secondary transition-colors hover:text-fg"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Voltar para projetos
        </Link>

        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-mono text-[11px] text-fg-secondary">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          {project.status} · {project.year}
        </span>
      </div>

      {/* Cabeçalho do Projeto */}
      <FadeIn className="mt-8 rounded-3xl border border-border bg-surface p-7 sm:p-10">
        <div className="flex flex-col gap-7 md:flex-row md:items-start md:justify-between">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <ProjectLogo
              src={project.logo}
              alt={`Logo do projeto ${project.name}`}
              projectName={project.name}
              exists={project.logoExists}
              size="lg"
            />
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                {project.category}
              </p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
                {project.name}
              </h1>
              <p className="mt-2 max-w-xl text-base leading-relaxed text-fg-secondary">
                {project.tagline}
              </p>
              <p className="mt-3 font-mono text-xs text-fg-muted">
                Papel: {project.role}
              </p>
            </div>
          </div>

          <div className="no-print flex shrink-0 flex-wrap gap-2.5 md:flex-col md:items-stretch">
            {hasDemo ? (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-fg px-4 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-90"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                Acessar Projeto
              </a>
            ) : (
              <span
                title="Configure links.demo em src/data/projects.ts quando disponível"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-dashed border-border-strong bg-surface-muted/50 px-4 py-2.5 text-sm text-fg-muted"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                Demo em breve
              </span>
            )}

            {hasRepo ? (
              <a
                href={project.links.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-bg px-4 py-2.5 text-sm font-medium text-fg transition-colors hover:border-border-strong hover:bg-surface-muted"
              >
                <Code2 className="h-4 w-4 text-fg-secondary" aria-hidden="true" />
                Ver Repositório
              </a>
            ) : (
              <span
                title="Repositório privado ou link ainda não configurado em src/data/projects.ts"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-dashed border-border-strong bg-surface-muted/50 px-4 py-2.5 text-sm text-fg-muted"
              >
                <Code2 className="h-4 w-4" aria-hidden="true" />
                Repositório privado
              </span>
            )}
          </div>
        </div>
      </FadeIn>

      {/* Objetivo do Sistema + Stack */}
      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        <FadeIn className="rounded-2xl border border-border bg-surface p-7 lg:col-span-8">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-muted text-accent">
              <Target className="h-4 w-4" aria-hidden="true" />
            </span>
            <h2 className="text-lg font-semibold tracking-tight text-fg">
              Objetivo do Sistema
            </h2>
          </div>
          <p className="mt-4 text-base leading-relaxed text-fg">
            {project.objective}
          </p>
          {project.context && (
            <p className="mt-4 text-sm leading-relaxed text-fg-secondary">
              {project.context}
            </p>
          )}
        </FadeIn>

        <FadeIn
          delay={0.08}
          className="rounded-2xl border border-border bg-surface p-7 lg:col-span-4"
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-muted text-accent">
              <Layers className="h-4 w-4" aria-hidden="true" />
            </span>
            <h2 className="text-lg font-semibold tracking-tight text-fg">
              Tecnologias
            </h2>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-fg-muted">
            Stack principal utilizada na construção e manutenção do projeto.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-lg border border-border bg-bg px-3 py-1.5 font-mono text-xs font-medium text-fg"
              >
                {tech}
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>

      {/* Principais Funcionalidades */}
      <FadeIn className="mt-14">
        <div className="mb-6">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
            Entregas Técnicas
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-fg">
            Principais Funcionalidades
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {project.features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-border-strong"
            >
              <CheckCircle2
                className="h-5 w-5 text-accent"
                aria-hidden="true"
              />
              <h3 className="mt-4 text-sm font-semibold text-fg">
                {feature.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-fg-secondary">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </FadeIn>

      {/* Galeria de Prints */}
      <FadeIn className="mt-16">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
              Interface & Fluxos
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-fg">
              Galeria de Prints
            </h2>
          </div>
          <p className="font-mono text-xs text-fg-muted">
            Proporção 16:9 · Clique para abrir em tela cheia
          </p>
        </div>

        <ScreenshotGallery
          projectName={project.name}
          screenshots={project.screenshots}
        />
      </FadeIn>

      {/* Navegação para próximo projeto */}
      {nextProject && (
        <div className="no-print mt-16 border-t border-border pt-10">
          <Link
            href={`/projetos/${nextProject.slug}`}
            className="group flex flex-col justify-between gap-4 rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-border-strong sm:flex-row sm:items-center sm:p-7"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-fg-muted">
                Próximo projeto
              </p>
              <p className="mt-1 text-xl font-semibold tracking-tight text-fg">
                {nextProject.name}
              </p>
              <p className="mt-1 text-sm text-fg-secondary">
                {nextProject.tagline}
              </p>
            </div>
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-bg text-fg transition-colors group-hover:border-accent/50 group-hover:text-accent">
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </span>
          </Link>
        </div>
      )}
    </article>
  );
}
