export interface ExperienceRole {
  title: string;
  period: string;
  duration: string;
}

export interface PublishedWorkProject {
  id: string;
  name: string;
  segment?: string;
  url: string;
  image: string;
}

export interface ResolvedPublishedWorkProject extends PublishedWorkProject {
  imageExists: boolean;
}

export interface WorkExperience {
  id: string;
  company: string;
  logo?: string;
  location: string;
  totalDuration: string;
  period: string;
  highlight?: boolean;
  highlightMetric?: string;
  roles: ExperienceRole[];
  summary: string;
  stack: string[];
  publishedProjectsNote?: string;
  publishedProjects?: PublishedWorkProject[];
}

export interface ResolvedWorkExperience
  extends Omit<WorkExperience, "publishedProjects"> {
  logoExists?: boolean;
  publishedProjects?: ResolvedPublishedWorkProject[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
}

export const experiences: WorkExperience[] = [
  {
    id: "mz-group",
    company: "MZ Group",
    logo: "/images/experience/mz-group/logo.png",
    location: "São Paulo, SP",
    totalDuration: "7 anos e 8 meses",
    period: "Jan 2019 — Ago 2026",
    highlight: true,
    highlightMetric: "150+ sites desenvolvidos",
    roles: [
      {
        title: "Desenvolvedor Front End Sênior",
        period: "Jan 2022 — Ago 2026",
        duration: "4 anos e 8 meses",
      },
      {
        title: "Desenvolvedor Front End Pleno",
        period: "Jan 2019 — Jan 2022",
        duration: "3 anos e 1 mês",
      },
    ],
    summary:
      "Mais de 150 sites e portais web de alta visibilidade desenvolvidos ao longo da atuação na empresa, com foco em performance, Core Web Vitals, SEO técnico, arquitetura Front-end moderna e integração com Headless CMS.",
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Performance & SEO",
      "Core Web Vitals",
      "Headless CMS",
    ],
    publishedProjectsNote:
      "Mais de 150 sites desenvolvidos durante minha atuação na empresa — abaixo, apenas alguns exemplos publicados.",
    publishedProjects: [
      {
        id: "bradesco-asset",
        name: "Bradesco Asset",
        segment: "Gestão de Recursos",
        url: "https://bradescoasset.com.br/",
        image: "/images/experience/mz-group/bradesco-asset.jpg",
      },
      {
        id: "gerdau-ri",
        name: "Gerdau RI",
        segment: "Relações com Investidores",
        url: "https://ri.gerdau.com/",
        image: "/images/experience/mz-group/gerdau-ri.jpg",
      },
      {
        id: "natura-ri",
        name: "Natura RI",
        segment: "Relações com Investidores",
        url: "https://ri.natura.com.br/",
        image: "/images/experience/mz-group/natura-ri.jpg",
      },
      {
        id: "hire-capital",
        name: "Hire Capital",
        segment: "Mercado Financeiro · HIRE11",
        url: "https://www.hire11.com.br/",
        image: "/images/experience/mz-group/hire-capital.jpg",
      },
      {
        id: "iochpe",
        name: "IOCHPE",
        segment: "Indústria Automotiva",
        url: "https://www.iochpe.com.br/",
        image: "/images/experience/mz-group/iochpe.jpg",
      },
      {
        id: "slc-agricola",
        name: "SLC Agrícola",
        segment: "Relações com Investidores",
        url: "https://ri.slcagricola.com.br/",
        image: "/images/experience/mz-group/slc-agricola.jpg",
      },
      {
        id: "itau-ri",
        name: "Itaú — Relações com Investidores",
        segment: "Relações com Investidores",
        url: "https://www.itau.com.br/relacoes-com-investidores/",
        image: "/images/experience/mz-group/itau-ri.jpg",
      },
    ],
  },
  {
    id: "target-mais",
    company: "Target Mais Publicidade",
    location: "São Paulo e Região",
    totalDuration: "2 anos e 8 meses",
    period: "Jun 2016 — Jan 2019",
    roles: [
      {
        title: "Desenvolvedor Front End | WordPress",
        period: "Jun 2016 — Jan 2019",
        duration: "2 anos e 8 meses",
      },
    ],
    summary:
      "Criação de sites institucionais, landing pages e temas sob medida em WordPress e PHP, garantindo fidelidade visual, responsividade e bom desempenho em campanhas digitais.",
    stack: ["WordPress", "PHP", "JavaScript", "HTML", "CSS"],
  },
  {
    id: "sphair-cosmetics",
    company: "SPHAIR Cosmetics",
    location: "São Paulo e Região",
    totalDuration: "1 ano e 4 meses",
    period: "Jan 2015 — Abr 2016",
    roles: [
      {
        title: "Desenvolvedor Front End",
        period: "Jan 2015 — Abr 2016",
        duration: "1 ano e 4 meses",
      },
    ],
    summary:
      "Desenvolvimento e manutenção das interfaces web da marca, estruturando páginas de produtos, campanhas promocionais e melhorias contínuas de usabilidade.",
    stack: ["JavaScript", "HTML", "CSS", "Front-end"],
  },
];

export const education: EducationItem[] = [
  {
    institution: "Faculdades Metropolitanas Unidas (FMU)",
    degree: "Graduação em Sistemas para Internet",
    period: "2018 — 2021",
  },
  {
    institution: "UNINASSAU",
    degree: "Tecnólogo em Design Gráfico",
    period: "2014 — 2016",
  },
];
