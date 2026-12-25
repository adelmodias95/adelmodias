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
      "Sistema de gestão financeira e operacional para motoristas e entregadores acompanharem diárias, repasses por aplicativo, abastecimentos, manutenções e lucro líquido real.",
    objective:
      "Permitir que trabalhadores de aplicativo tomem decisões baseadas em dados reais, acompanhando diárias, repasses por plataforma, consumo de combustível, custos fixos rateados, custo por km, rendimento por hora e metas líquidas.",
    context:
      "Olhar apenas para o faturamento bruto dos aplicativos esconde custos invisíveis como combustível, aluguel do veículo, manutenção preventiva e km rodado em pausas. O Lucro na Rua transforma registros rápidos da rotina em relatórios claros de rentabilidade líquida.",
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
        title: "Diárias e controle de jornadas",
        description:
          "Início de jornada com registro de horário e odômetro, calendário mensal com status de meta, folgas e visualização em calendário ou lista.",
      },
      {
        title: "Relatórios e lucro líquido real",
        description:
          "Abatimento de gastos nas diárias, combustível, manutenção e custos fixos rateados, separando km trabalhado do deslocamento em pausas para calcular R$/km, R$/hora e custo/km consolidado.",
      },
      {
        title: "Repasses por aplicativo",
        description:
          "Gestão de valores pagos, pendentes e cancelados por plataforma (iFood, Uber, 99 e Lalamove), vinculados às diárias e exibindo o líquido real após despesas.",
      },
      {
        title: "Abastecimentos e consumo real",
        description:
          "Histórico por veículo e posto com cálculo automático de consumo médio (km/L), preço médio pago por litro e custo medido por quilômetro rodado.",
      },
      {
        title: "Metas líquidas inteligentes",
        description:
          "Acompanhamento de metas mensais líquidas com barra de progresso, ritmo em tempo real e cálculo automático de quanto precisa faturar por dia útil restante.",
      },
      {
        title: "Alertas de manutenção preventiva",
        description:
          "Monitoramento de revisões e itens do veículo (óleo, pastilha de freio, kit relação) por quilometragem e data, destacando prazos próximos ou atrasados.",
      },
    ],
    screenshots: [
      {
        src: "/images/projects/lucro-na-rua/print-1.png",
        alt: "Dashboard principal do Lucro na Rua",
        caption:
          "Visão geral com início rápido de jornada, comparativo mensal (bruto, líquido, km rodado e R$/km), meta ativa, repasses e alertas de manutenção.",
      },
      {
        src: "/images/projects/lucro-na-rua/print-2.png",
        alt: "Calendário mensal de diárias no Lucro na Rua",
        caption:
          "Calendário interativo de diárias com status de meta atingida, parcial ou folga e resumo consolidado do mês.",
      },
      {
        src: "/images/projects/lucro-na-rua/print-3.png",
        alt: "Gestão de metas mensais no Lucro na Rua",
        caption:
          "Metas mensais líquidas com percentual atingido, ritmo de evolução e cálculo automático do valor necessário por dia restante.",
      },
      {
        src: "/images/projects/lucro-na-rua/print-4.png",
        alt: "Relatórios de faturamento e custos no Lucro na Rua",
        caption:
          "Análise detalhada por período com bruto, custos fixos e variáveis, R$/km, R$/hora, custo/km consolidado e gráficos de evolução.",
      },
      {
        src: "/images/projects/lucro-na-rua/print-5.png",
        alt: "Controle de repasses por aplicativo no Lucro na Rua",
        caption:
          "Acompanhamento de repasses de iFood, Uber, 99 e Lalamove com status, diárias vinculadas e líquido descontando despesas do período.",
      },
      {
        src: "/images/projects/lucro-na-rua/print-6.png",
        alt: "Histórico de abastecimentos e consumo no Lucro na Rua",
        caption:
          "Controle de abastecimentos por veículo e posto com consumo médio (km/L), preço médio por litro e custo real por km.",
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
