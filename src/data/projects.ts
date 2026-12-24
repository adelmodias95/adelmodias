export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  objective: string;
  context?: string;
  category: string;
  status: string;
  year: string;
  featured: boolean;
  role: string;
  logo: string;
  accentColor: string;
  stack: string[];
  features: ProjectFeature[];
  highlights?: string[];
  screenshots: ProjectScreenshot[];
  links: {
    repo?: string;
    demo?: string;
  };
}

export interface ResolvedProjectScreenshot extends ProjectScreenshot {
  exists: boolean;
}

export interface ResolvedProject extends Omit<Project, "screenshots"> {
  logoExists: boolean;
  screenshots: ResolvedProjectScreenshot[];
}

export const projects: Project[] = [
  {
    slug: "minha-gestao",
    name: "Minha Gestão",
    tagline: "Controle financeiro pessoal claro, rápido e previsível.",
    summary:
      "Sistema de gestão financeira pessoal para controle de transações, despesas recorrentes e filtragem inteligente por contas.",
    objective:
      "Oferecer clareza total sobre a saúde financeira, centralizando entradas, saídas e previsibilidade de gastos mensais em uma interface rápida e intuitiva.",
    context:
      "Planilhas complexas e aplicativos cheios de atrito acabam afastando o usuário do hábito de registrar gastos. O Minha Gestão foi projetado para tornar o acompanhamento financeiro objetivo, com visão mensal consolidada e organização por contas sem poluição visual.",
    category: "Finanças Pessoais",
    status: "Em produção",
    year: "2024",
    featured: true,
    role: "Arquitetura & Desenvolvimento Full Stack",
    logo: "/images/projects/minha-gestao/logo.png",
    accentColor: "#3b5bdb",
    stack: ["React", "Node.js", "TypeScript", "PostgreSQL"],
    features: [
      {
        title: "Controle de transações",
        description:
          "Cadastro ágil de receitas e despesas com categorização, status de pagamento e atualização imediata dos saldos.",
      },
      {
        title: "Despesas recorrentes",
        description:
          "Automação e previsão de contas fixas mensais, evitando esquecimentos e antecipando o impacto no orçamento.",
      },
      {
        title: "Filtragem inteligente por contas",
        description:
          "Alternância fluida entre carteiras, bancos e cartões com filtros combinados por período, categoria e tipo de lançamento.",
      },
      {
        title: "Resumo mensal consolidado",
        description:
          "Indicadores claros de entradas, saídas, saldo projetado e visão rápida do comprometimento do mês.",
      },
      {
        title: "Persistência relacional segura",
        description:
          "Modelagem em PostgreSQL garantindo integridade referencial entre usuários, contas, categorias e lançamentos.",
      },
      {
        title: "Interface responsiva e leve",
        description:
          "Experiência otimizada tanto para desktop quanto para uso rápido no celular no dia a dia.",
      },
    ],
    screenshots: [
      {
        src: "/images/projects/minha-gestao/print-1.png",
        alt: "Dashboard principal do Minha Gestão",
        caption:
          "Visão geral financeira com saldo geral, receitas, despesas, próximos vencimentos, cartões e cofrinhos.",
      },
      {
        src: "/images/projects/minha-gestao/print-2.png",
        alt: "Listagem e filtros de transações do Minha Gestão",
        caption:
          "Controle de entradas, saídas, transferências, lançamentos fixos e parcelados com busca e filtros por conta e status.",
      },
      {
        src: "/images/projects/minha-gestao/print-3.png",
        alt: "Gestão de cartões de crédito e faturas no Minha Gestão",
        caption:
          "Acompanhamento de limites disponíveis, faturas mensais e compras parceladas por cartão.",
      },
      {
        src: "/images/projects/minha-gestao/print-4.png",
        alt: "Cofrinhos e metas financeiras no Minha Gestão",
        caption:
          "Organização de objetivos financeiros com barra de progresso, acompanhamento de metas, aportes e resgates.",
      },
      {
        src: "/images/projects/minha-gestao/print-5.png",
        alt: "Relatórios e gráficos financeiros no Minha Gestão",
        caption:
          "Análise visual por período e conta com distribuição por categoria, método de pagamento e comparativo mensal.",
      },
    ],
    links: {
      repo: "",
      demo: "https://www.minhagestao.app/",
    },
  },
  {
    slug: "lucro-na-rua",
    name: "Lucro na Rua",
    tagline: "Inteligência operacional e rentabilidade real para quem vive no trânsito.",
    summary:
      "Sistema de gestão desenvolvido para motoristas e entregadores acompanharem turnos, ganhos, manutenções e métricas reais de rentabilidade.",
    objective:
      "Permitir que trabalhadores de aplicativo tomem decisões baseadas em dados reais, calculando lucro líquido, custo por km rodado, rendimento por hora e acompanhamento de metas.",
    context:
      "Olhar apenas para o faturamento bruto dos aplicativos esconde custos invisíveis como combustível, depreciação, troca de óleo e tempo parado. O Lucro na Rua transforma registros simples do turno em métricas confiáveis de lucro líquido.",
    category: "Mobilidade & Gestão",
    status: "Em produção",
    year: "2025",
    featured: true,
    role: "Arquitetura & Desenvolvimento Full Stack",
    logo: "/images/projects/lucro-na-rua/logo.png",
    accentColor: "#e34d06",
    stack: ["React", "Next.js", "Node.js", "TypeScript", "PostgreSQL"],
    features: [
      {
        title: "Registro de turnos e jornadas",
        description:
          "Acompanhamento de início e fim do expediente, quilometragem percorrida, horas online e faturamento consolidado por turno.",
      },
      {
        title: "Cálculo de lucro líquido real",
        description:
          "Abatimento automático de despesas operacionais (combustível, alimentação, taxas e manutenções) para revelar o ganho efetivo.",
      },
      {
        title: "Custo por km e ganho por hora",
        description:
          "Indicadores objetivos para avaliar quais horários, regiões e plataformas realmente compensam rodar.",
      },
      {
        title: "Controle de manutenções",
        description:
          "Histórico de serviços e revisões do veículo vinculado ao uso real, ajudando a planejar gastos preventivos.",
      },
      {
        title: "Acompanhamento de metas",
        description:
          "Definição de metas diárias, semanais ou mensais com visualização clara do progresso em tempo real.",
      },
      {
        title: "Experiência mobile-first",
        description:
          "Fluxos curtos e legíveis para preenchimento rápido entre corridas e entregas, sem distrações.",
      },
    ],
    screenshots: [
      {
        src: "/images/projects/lucro-na-rua/print-1.png",
        alt: "Painel de rentabilidade do Lucro na Rua",
        caption: "Painel consolidado com lucro líquido, rendimento por hora e custo por km.",
      },
      {
        src: "/images/projects/lucro-na-rua/print-2.png",
        alt: "Registro de turnos e ganhos no Lucro na Rua",
        caption: "Fluxo de registro de turnos, quilometragem e ganhos por plataforma.",
      },
      {
        src: "/images/projects/lucro-na-rua/print-3.png",
        alt: "Controle de manutenções e metas no Lucro na Rua",
        caption: "Histórico de manutenções preventivas e evolução das metas financeiras.",
      },
    ],
    links: {
      repo: "",
      demo: "https://lucronarua.com.br/",
    },
  },
];

export function getAllProjectTechnologies(): string[] {
  const techSet = new Set<string>();
  for (const project of projects) {
    for (const tech of project.stack) {
      techSet.add(tech);
    }
  }
  return Array.from(techSet);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}
