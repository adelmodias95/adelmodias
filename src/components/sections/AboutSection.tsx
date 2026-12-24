"use client";

import {
  Code2,
  Database,
  Gauge,
  GraduationCap,
  Layers,
  LayoutTemplate,
  Server,
} from "lucide-react";
import { profile } from "@/data/profile";
import { education } from "@/data/experience";
import { SectionHeader } from "@/components/SectionHeader";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/MotionPrimitives";

const pillarIcons = [Code2, Layers, Gauge];

const categoryIconMap: Record<string, typeof LayoutTemplate> = {
  frontend: LayoutTemplate,
  backend: Server,
  database: Database,
};

export function AboutSection() {
  return (
    <section id="sobre" className="border-b border-border py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <FadeIn className="lg:col-span-5">
            <SectionHeader
              eyebrow="Sobre"
              title="Experiência prática em todo o ciclo de desenvolvimento"
              description={profile.about.lead}
            />
          </FadeIn>

          <FadeIn delay={0.08} className="space-y-5 lg:col-span-7">
            {profile.about.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-fg-secondary"
              >
                {paragraph}
              </p>
            ))}
          </FadeIn>
        </div>

        <StaggerContainer className="mt-14 grid gap-4 md:grid-cols-3">
          {profile.about.pillars.map((pillar, index) => {
            const Icon = pillarIcons[index] ?? Code2;
            return (
              <StaggerItem key={pillar.title}>
                <div className="h-full rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-border-strong">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface-muted text-accent">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-base font-semibold text-fg">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
                    {pillar.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Formação Acadêmica integrada ao Sobre */}
        {education.length > 0 && (
          <div className="mt-16 border-t border-border pt-14">
            <FadeIn className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
                  Formação Acadêmica
                </p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-fg sm:text-2xl">
                  Base acadêmica em tecnologia e design
                </h3>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-fg-secondary">
                Combinação de engenharia para web e design gráfico aplicada no
                dia a dia de produto.
              </p>
            </FadeIn>

            <StaggerContainer className="mt-8 grid gap-4 md:grid-cols-2">
              {education.map((item) => (
                <StaggerItem key={item.institution}>
                  <div className="flex h-full items-start justify-between gap-4 rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-border-strong">
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-surface-muted text-accent">
                        <GraduationCap className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <h4 className="text-base font-semibold text-fg">
                          {item.degree}
                        </h4>
                        <p className="mt-1 text-sm text-fg-secondary">
                          {item.institution}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full border border-border bg-bg px-2.5 py-0.5 font-mono text-[11px] text-fg-muted">
                      {item.period}
                    </span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        )}

        {/* Stack Principal integrada ao Sobre */}
        <div id="skills" className="mt-16 border-t border-border pt-14">
          <FadeIn className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
                Stack Principal
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-fg sm:text-2xl">
                Tecnologias e ferramentas do dia a dia
              </h3>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-fg-secondary">
              Competências organizadas por camada — foco em tecnologias
              consolidadas, tipadas e prontas para produção.
            </p>
          </FadeIn>

          <StaggerContainer className="mt-8 grid gap-5 md:grid-cols-3">
            {profile.skills.map((category) => {
              const Icon = categoryIconMap[category.id] ?? LayoutTemplate;
              return (
                <StaggerItem key={category.id}>
                  <div className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-border-strong">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface-muted text-fg">
                          <Icon
                            className="h-4 w-4 text-accent"
                            aria-hidden="true"
                          />
                        </span>
                        <h4 className="text-base font-semibold text-fg">
                          {category.title}
                        </h4>
                      </div>
                      <span className="font-mono text-[11px] text-fg-muted">
                        {String(category.skills.length).padStart(2, "0")}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-fg-secondary">
                      {category.description}
                    </p>

                    <ul
                      className="mt-6 flex flex-wrap gap-2"
                      aria-label={`Tecnologias de ${category.title}`}
                    >
                      {category.skills.map((skill) => (
                        <li
                          key={skill}
                          className="rounded-lg border border-border bg-bg px-3 py-1.5 font-mono text-xs font-medium text-fg transition-colors hover:border-accent/40 hover:text-accent"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
