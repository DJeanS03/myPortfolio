import fjsDesktop from "../assets/fjs-desktop.webp";
import fjsMobile from "../assets/fjs-mobile.webp";
import marqendaDesktop from "../assets/marqenda-desktop.webp";
import marqendaMobile from "../assets/marqenda-mobile.webp";
import copartnersDesktop from "../assets/copartners-desktop.webp";
import copartnersMobile from "../assets/copartners-mobile.webp";
import verdesaberDesktop from "../assets/verdesaber-desktop.webp";
import verdesaberMobile from "../assets/verdesaber-mobile.webp";
import kubernpDesktop from "../assets/kubernp-desktop.webp";
import kubernpMobile from "../assets/kubernp-mobile.webp";

export type ProjectCopy = {
  name: string;
  eyebrow: string;
  description: string;
  role: string;
  status: string;
  /** Fatos curtos exibidos no lugar da imagem quando o projeto não tem captura. */
  highlights?: string[];
  /** Legenda curta sobre a imagem, usada para deixar claro que a tela mostrada é pública. */
  visualNote?: string;
};

export type Project = {
  id: number;
  featured: boolean;
  tags: string[];
  photo?: string;
  /** Captura em formato celular, sobreposta à captura desktop. */
  photoMobile?: string;
  link?: string;
  repository?: string;
  translations: {
    en: ProjectCopy;
    pt: ProjectCopy;
  };
};

// Ordem dos destaques: VerdeSaber, Marqenda, Copartners, FJS Saúde, KubeRNP.
// VerdeSaber e Copartners mostram apenas a landing page pública. Os sistemas internos não são exibidos.
export const myProjects: Project[] = [
  {
    id: 7,
    featured: true,
    tags: ["PHP/Laravel", "React/Inertia", "SQL", "Jobs / workers"],
    photo: verdesaberDesktop,
    photoMobile: verdesaberMobile,
    link: "https://verdesaber.com.br",
    translations: {
      en: {
        name: "VerdeSaber",
        eyebrow: "Eligibility and compliance platform",
        description:
          "I built the platform as its sole developer, from company lookup and validation flows to interfaces, external integrations, asynchronous processing and reports. The work brought together PHP/Laravel, React/Inertia, SQL, queues and workers, including failure handling for external services.",
        role: "End-to-end development · sole developer",
        status: "Used by customers",
        visualNote: "Public landing page · the platform itself is restricted",
        highlights: ["Sole developer", "Used by customers", "External integrations", "Async processing & reports"],
      },
      pt: {
        name: "VerdeSaber",
        eyebrow: "Plataforma de elegibilidade e compliance",
        description:
          "Desenvolvi a plataforma como único desenvolvedor, do fluxo de consulta e validação de empresas até as interfaces, integrações externas, processamento assíncrono e geração de relatórios. O trabalho reuniu PHP/Laravel, React/Inertia, SQL, filas e workers, com tratamento de falhas em serviços externos.",
        role: "Desenvolvimento ponta a ponta · único desenvolvedor",
        status: "Usado por clientes",
        visualNote: "Landing page pública · a plataforma é de acesso restrito",
        highlights: ["Único desenvolvedor", "Usado por clientes", "Integrações externas", "Processamento assíncrono e relatórios"],
      },
    },
  },
  {
    id: 1,
    featured: true,
    tags: ["NestJS", "Next.js", "Prisma", "PostgreSQL"],
    photo: marqendaDesktop,
    photoMobile: marqendaMobile,
    link: "https://marqenda.vercel.app",
    translations: {
      en: {
        name: "Marqenda",
        eyebrow: "Dental SaaS product",
        description:
          "I built the complete product to organize dental clinic operations. Its closed beta brings scheduling, staff, services, availability, blocked time slots and public booking into one workflow.",
        role: "Product ownership and end-to-end development",
        status: "Closed beta",
        visualNote: "Public page · the dashboard is invite-only",
      },
      pt: {
        name: "Marqenda",
        eyebrow: "SaaS odontológico",
        description:
          "Construí o produto completo para organizar a operação de clínicas odontológicas. O beta fechado reúne agenda, equipe, serviços, disponibilidade, bloqueios e agendamento público em um só fluxo.",
        role: "Produto e desenvolvimento integral",
        status: "Beta fechado",
        visualNote: "Página pública · o painel é por convite",
      },
    },
  },
  {
    id: 8,
    featured: true,
    tags: ["NestJS", "Next.js", "Prisma", "PostgreSQL"],
    photo: copartnersDesktop,
    photoMobile: copartnersMobile,
    link: "https://www.copartners.com.br",
    translations: {
      en: {
        name: "Copartners",
        eyebrow: "Fintech operations platform",
        description:
          "I was the fintech\'s first developer. I built an internal dashboard that organizes customer payment status and applies a credit score, restricted to the operations team, along with data collection flows and integrations that supported credit analysis. I also built the public landing page. As the team grew, I took on technical leadership while continuing to implement features.",
        role: "Full-stack development and technical leadership",
        status: "Used in the company's operations",
        visualNote: "Public landing page · the credit dashboard is internal",
        highlights: ["First developer", "Payment-status & credit-score dashboard", "Data collection & integrations", "Technical leadership"],
      },
      pt: {
        name: "Copartners",
        eyebrow: "Plataforma de operação de uma fintech",
        description:
          "Fui o primeiro desenvolvedor da fintech. Construí o painel interno que organiza a adimplência dos clientes e aplica um score de crédito, de uso restrito à operação, além de fluxos de captação de dados e integrações que apoiavam a análise de crédito. Também desenvolvi a landing page pública. Com a expansão do time, assumi a liderança técnica e continuei participando da implementação.",
        role: "Desenvolvimento full-stack e liderança técnica",
        status: "Utilizado na operação da empresa",
        visualNote: "Landing page pública · o painel de crédito é interno",
        highlights: ["Primeiro desenvolvedor", "Painel de adimplência e score de crédito", "Captação de dados e integrações", "Liderança técnica"],
      },
    },
  },
  {
    id: 2,
    featured: true,
    tags: ["Next.js", "React", "Tailwind", "TypeScript"],
    photo: fjsDesktop,
    photoMobile: fjsMobile,
    link: "https://fjsaude.fjs.org.br",
    translations: {
      en: {
        name: "FJS Saúde",
        eyebrow: "Public page for a healthcare service",
        description:
          "I developed most of the page from a supplied design, including the home sections, the About page, the step-by-step sign-up and the responsive layout, and I reviewed and merged team pull requests. I later improved home performance by converting images from 82.6 MB to 833 KB (WebP), loading carousel slides on demand and lazy-loading the newsletter.",
        role: "Front-end development and performance",
        status: "Published page",
        visualNote: "Public page · live site",
      },
      pt: {
        name: "FJS Saúde",
        eyebrow: "Página pública para serviço de saúde",
        description:
          "Desenvolvi grande parte da página a partir de um design fornecido, incluindo as seções da home, a página Sobre nós, o cadastro em etapas e a responsividade, além de revisar e integrar pull requests da equipe. Depois, melhorei o desempenho da home convertendo imagens de 82,6 MB para 833 KB (WebP), carregando os slides do carrossel sob demanda e adiando a newsletter.",
        role: "Desenvolvimento front-end e desempenho",
        status: "Página publicada",
        visualNote: "Página pública · site no ar",
      },
    },
  },
  {
    id: 3,
    featured: true,
    tags: ["Python/Flask", "Kubernetes", "ContainerLab"],
    photo: kubernpDesktop,
    photoMobile: kubernpMobile,
    link: "https://hackinsdn.ufba.br",
    translations: {
      en: {
        name: "KubeRNP",
        eyebrow: "UFBA / RNP research project",
        description:
          "Modules and libraries designed to reduce the complexity of using an RNP Kubernetes cluster, including a Digital Twin proof of concept with ContainerLab. I contributed to the ContainerLab module of the dashboard, with YAML validation, database persistence and role-based APIs.",
        role: "Research & software development",
        status: "Research project",
        visualNote: "Dashboard from the project's public docs · mobile: public site",
      },
      pt: {
        name: "KubeRNP",
        eyebrow: "Projeto de pesquisa UFBA / RNP",
        description:
          "Módulos e bibliotecas para reduzir a complexidade de uso de um cluster Kubernetes da RNP, incluindo prova de conceito de Digital Twin com ContainerLab. Contribuí com o módulo de ContainerLab do dashboard, com validação de YAML, persistência em banco e APIs com controle de acesso por perfil.",
        role: "Pesquisa & desenvolvimento de software",
        status: "Projeto de pesquisa",
        visualNote: "Dashboard da documentação pública · celular: site público",
      },
    },
  },
  {
    id: 4,
    featured: false,
    tags: ["React", "TypeScript"],
    photo:
      "https://github.com/DJeanS03/ToDo_app/assets/109162543/cbb902b2-f526-47f9-b0fb-82f368504a1c",
    link: "https://coffee-delivery-ignite-chi.vercel.app",
    translations: {
      en: {
        name: "Coffee Delivery",
        eyebrow: "Frontend lab",
        description: "A product-style interface focused on component architecture and state management.",
        role: "Front-End development",
        status: "Completed",
      },
      pt: {
        name: "Coffee Delivery",
        eyebrow: "Laboratório Front-End",
        description: "Interface com foco em componentização, fluxo de produto e gerenciamento de estado.",
        role: "Desenvolvimento Front-End",
        status: "Concluído",
      },
    },
  },
  {
    id: 5,
    featured: false,
    tags: ["React", "TypeScript"],
    photo:
      "https://github.com/DJeanS03/DJeanS03/assets/109162543/b0bd2663-63f6-4023-aa6b-5e81a60eb4a1",
    link: "https://pomodoro-timer-pearl-eta.vercel.app",
    translations: {
      en: {
        name: "Pomodoro Timer",
        eyebrow: "Frontend lab",
        description: "A focused productivity experience built around timers, cycles and application state.",
        role: "Front-End development",
        status: "Completed",
      },
      pt: {
        name: "Pomodoro Timer",
        eyebrow: "Laboratório Front-End",
        description: "Experiência de produtividade construída em torno de timers, ciclos e estado da aplicação.",
        role: "Desenvolvimento Front-End",
        status: "Concluído",
      },
    },
  },
  {
    id: 6,
    featured: false,
    tags: ["React", "TypeScript"],
    photo:
      "https://github.com/DJeanS03/ToDo_app/assets/109162543/d37059c6-3ae9-4915-9a6e-2f2e18e0a7b5",
    link: "https://todo-app-xi-ruby.vercel.app",
    translations: {
      en: {
        name: "ToDo App",
        eyebrow: "Frontend lab",
        description: "A compact task-management project used to practice interface and state fundamentals.",
        role: "Front-End development",
        status: "Completed",
      },
      pt: {
        name: "ToDo App",
        eyebrow: "Laboratório Front-End",
        description: "Projeto compacto de tarefas usado para praticar fundamentos de interface e estado.",
        role: "Desenvolvimento Front-End",
        status: "Concluído",
      },
    },
  },
];
