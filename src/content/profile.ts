export type LinkItem = {
  label: string;
  href: string;
  external?: boolean;
};

export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
};

export type Project = {
  title: string;
  description: string;
  links: LinkItem[];
};

export type SkillGroup = {
  label: string;
  items: string[];
};

export type Education = {
  title: string;
  institution: string;
  period: string;
  description?: string;
};

export type Highlight = {
  value: string;
  label: string;
};

export const profile = {
  fullName: "Gabriel Henrique Hobold Cardoso",
  displayName: "Gabriel Hobold",
  role: "Desenvolvedor Full Stack e Especialista em Integrações",
  location: "Joinville, SC",
  email: "gh.hobold@gmail.com",
  summary:
    "Transformo processos manuais em integrações confiáveis e aplicações web sob medida. São mais de 6 anos de experiência e mais de 90 projetos entregues em produção, conectando CRMs, ERPs e plataformas financeiras e operacionais.",
  highlights: [
    { value: "6+", label: "anos de experiência" },
    { value: "90+", label: "projetos entregues em produção" },
  ] satisfies Highlight[],
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/hoboldinho",
      external: true,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/hobold",
      external: true,
    },
    {
      label: "E-mail",
      href: "mailto:gh.hobold@gmail.com",
    },
  ] satisfies LinkItem[],
  about: [
    "Sou desenvolvedor Full Stack com atuação ponta a ponta (end-to-end ownership): do levantamento de requisitos e definição de arquitetura ao desenvolvimento, testes automatizados, deploy e sustentação em produção.",
    "Integro CRMs como Bitrix24, Pipedrive, Salesforce e RD Station a ERPs como SAP, Protheus, Sankhya, Omie e Bling, além de plataformas financeiras e operacionais como Asaas, Conta Azul, Mercado Livre e Shopify.",
    "Trabalho principalmente com JavaScript, TypeScript, Node.js, Next.js, React e PostgreSQL, aplicando TDD, CI/CD, containers e boas práticas de segurança para elevar a estabilidade e a escalabilidade do que entrego.",
  ],
  experiences: [
    {
      role: "Desenvolvedor Full Stack",
      company: "Autônomo e Projetos Próprios",
      location: "Joinville, SC",
      period: "11/2026 – Presente",
      highlights: [
        "Desenvolvimento de aplicações web sob medida e produtos próprios com JavaScript, TypeScript, Node.js, Next.js, React e PostgreSQL.",
        "APIs REST, webhooks e automações que conectam CRMs a plataformas financeiras e operacionais.",
        "Testes automatizados com TDD, segurança (autenticação, autorização e criptografia), Git e GitHub, migrations, CI/CD, Docker, Linux e sustentação em produção.",
      ],
    },
    {
      role: "Desenvolvedor Full Stack",
      company: "ZOPU (Gold Partner Bitrix24)",
      location: "Joinville, SC",
      period: "11/2022 – 07/2026",
      highlights: [
        "Atuação autônoma ponta a ponta em integrações e aplicações web: requisitos, arquitetura, desenvolvimento, testes e deploy em produção.",
        "Mais de 90 projetos de integração e soluções web com Node.js, JavaScript, TypeScript e bancos relacionais, com testes automatizados e foco em estabilidade e escalabilidade.",
        "Integração de CRMs (com foco em Bitrix24) a ERPs e plataformas operacionais e financeiras, automatizando rotinas e reduzindo gargalos manuais.",
        "Administração de servidores Linux, DNS, redes e pipelines de CI/CD, com monitoramento contínuo de APIs e serviços em produção.",
      ],
    },
    {
      role: "Analista de Suporte Computacional",
      company: "CRMThink (Parceiro Gold Bitrix24)",
      location: "Joinville, SC",
      period: "02/2020 – 11/2022",
      highlights: [
        "Automações avançadas, fluxos de processos de negócio (BPM) e customizações no Bitrix24 para demandas operacionais de clientes.",
        "Integrações, APIs REST e webhooks entre o Bitrix24 e sistemas externos usando Make, n8n e Prismatic.",
        "Suporte técnico especializado (Níveis 2 e 3), diagnóstico de falhas e levantamento de requisitos diretamente com clientes.",
      ],
    },
  ] satisfies Experience[],
  projects: [
    {
      title: "Clone TabNews",
      description:
        "Aplicação web full stack em produção com Next.js, Node.js e PostgreSQL, organizada em camadas (infra, models e interface), com testes automatizados em Jest, migrations e CI/CD via GitHub Actions.",
      links: [
        {
          label: "Código no GitHub",
          href: "https://github.com/hoboldinho/clone-tabnews",
          external: true,
        },
      ],
    },
    {
      title: "Integrações CRM e ERP",
      description:
        "Soluções ponta a ponta conectando o Bitrix24 a sistemas corporativos e financeiros por meio de APIs REST, webhooks e automações, com tratamento de erros, filas e consistência de dados.",
      links: [],
    },
  ] satisfies Project[],
  skillGroups: [
    {
      label: "Linguagens e frameworks",
      items: ["JavaScript", "TypeScript", "Node.js", "Next.js", "React"],
    },
    {
      label: "Integrações e automação",
      items: [
        "Bitrix24",
        "Pipedrive",
        "Salesforce",
        "RD Station",
        "SAP",
        "Protheus",
        "Sankhya",
        "Omie",
        "Bling",
        "Asaas",
        "Conta Azul",
        "Mercado Livre",
        "Shopify",
        "APIs REST",
        "Webhooks",
        "n8n",
        "Make",
        "Prismatic",
      ],
    },
    {
      label: "Banco de dados",
      items: ["PostgreSQL", "MySQL", "SQL", "Migrations"],
    },
    {
      label: "Infra e DevOps",
      items: [
        "Git",
        "GitHub",
        "GitHub Actions",
        "CI/CD",
        "Docker",
        "Linux",
        "Redes",
        "DNS",
      ],
    },
    {
      label: "Qualidade e segurança",
      items: [
        "Testes automatizados",
        "TDD",
        "DDD",
        "Jest",
        "Autenticação",
        "Autorização",
        "Criptografia de senhas",
        "Scrum",
        "Levantamento de requisitos",
      ],
    },
  ] satisfies SkillGroup[],
  education: [
    {
      title: "Técnico em Mecânica Industrial",
      institution: "Instituto Federal de Santa Catarina (IFSC)",
      period: "02/2016 – 12/2019",
    },
    {
      title: "Desenvolvimento Web Full Stack",
      institution: "curso.dev (Filipe Deschamps)",
      period: "11/2026",
      description:
        "Curso livre com mais de 81 horas, focado em testes automatizados e TDD, arquitetura web, APIs REST, PostgreSQL, Docker, CI/CD, autenticação, criptografia, Node.js e Next.js.",
    },
  ] satisfies Education[],
  languages: [
    { name: "Português", level: "Nativo" },
    { name: "Inglês", level: "Intermediário" },
  ],
} as const;
