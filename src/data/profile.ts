export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export interface SocialLinks {
  email: string;
  github: string;
  githubHandle: string;
  linkedin: string;
  linkedinHandle: string;
}

export interface HighlightMetric {
  value: string;
  label: string;
}

export interface Profile {
  name: string;
  shortName: string;
  role: string;
  sinceYear: number;
  experienceBadge: string;
  availability: {
    available: boolean;
    label: string;
  };
  headline: string;
  subheadline: string;
  location: string;
  about: {
    lead: string;
    paragraphs: string[];
    pillars: {
      title: string;
      description: string;
    }[];
  };
  metrics: HighlightMetric[];
  resumeUrl: string;
  siteUrl: string;
  skills: SkillCategory[];
  socials: SocialLinks;
}

export const profile: Profile = {
  name: "Adelmo",
  shortName: "adelmo",
  role: "Desenvolvedor Full Stack",
  sinceYear: 2010,
  experienceBadge: "Desenvolvedor desde 2010",
  availability: {
    available: true,
    label: "Disponível para novos projetos",
  },
  headline: "Construindo software rápido, legível e feito para resolver problemas reais.",
  subheadline:
    "Atuação completa do banco de dados à interface — projetando sistemas web robustos, APIs bem estruturadas e experiências de uso diretas e confiáveis.",
  location: "Brasil",
  about: {
    lead: "Mais de 15 anos transformando necessidades de negócio em aplicações web completas, estáveis e fáceis de manter.",
    paragraphs: [
      "Comecei a desenvolver em 2010 e, desde então, acompanhei a evolução da web de perto. Essa trajetória me deu repertório prático para escolher a tecnologia certa para cada problema — sem excesso de complexidade e com foco no que realmente gera valor para quem usa o sistema.",
      "Atuo de ponta a ponta: modelagem de bancos de dados relacionais e não relacionais, construção de APIs e regras de negócio no back-end, até interfaces responsivas e acessíveis no front-end. Prezo por código limpo, performance previsível e arquitetura que permite o produto crescer com segurança.",
    ],
    pillars: [
      {
        title: "Código limpo e sustentável",
        description:
          "Estruturas modulares, tipagem forte e convenções claras que facilitam manutenção e evolução contínua.",
      },
      {
        title: "Visão de produto ponta a ponta",
        description:
          "Decisões técnicas conectadas ao objetivo real do usuário — da modelagem de dados ao feedback visual.",
      },
      {
        title: "Performance e confiabilidade",
        description:
          "Consultas enxutas, carregamento rápido e interfaces responsivas preparadas para uso diário.",
      },
    ],
  },
  metrics: [
    { value: "2010", label: "Início da trajetória" },
    { value: "Full Stack", label: "Front, Back e Dados" },
    { value: "End-to-End", label: "Da ideia à produção" },
  ],
  resumeUrl: "/cv-adelmo.pdf",
  siteUrl: "https://adelmodias.vercel.app",
  skills: [
    {
      id: "frontend",
      title: "Front-end",
      description: "Interfaces rápidas, tipadas, acessíveis e responsivas.",
      skills: ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS"],
    },
    {
      id: "backend",
      title: "Back-end",
      description: "APIs escaláveis, regras de negócio e integrações seguras.",
      skills: ["Node.js", "Python"],
    },
    {
      id: "database",
      title: "Bancos de Dados",
      description: "Modelagem consistente, consultas eficientes e persistência confiável.",
      skills: ["PostgreSQL", "MongoDB"],
    },
  ],
  socials: {
    email: "adelmodias@outlook.com",
    github: "https://github.com/adelmodias95",
    githubHandle: "github.com/adelmodias95",
    linkedin: "https://www.linkedin.com/in/adelmodias",
    linkedinHandle: "linkedin.com/in/adelmodias",
  },
};
