// Shared by the projects grid and by the skills section, which uses the tags to
// show where each technology was actually used.
// `description` is an { en, pt } pair, read through useLanguage().t.
// `featured: true` gives a project a wide hero tile at the top of the grid.
export const projects = [
  {
    id: 7,
    title: "38a0",
    description: {
      en: "Personal football game project. Check it out at 38a0.com.br.",
      pt: "Projeto pessoal de um jogo de futebol. Confira em 38a0.com.br.",
    },
    image: "/images/projects/project7.png",
    tags: ["React", "Next.Js"],
    link: "https://38a0.com.br",
    featured: true,
  },
  {
    id: 8,
    title: "FPStats",
    description: {
      en: "Website that generates data and statistics on football players, teams, and championships for analysis.",
      pt: "Site que gera dados e estatísticas de jogadores, times e campeonatos de futebol para análise.",
    },
    image: "/images/projects/project8.png",
    tags: ["Angular", "Flutter", "Python"],
    featured: true,
  },
  {
    id: 1,
    title: "90 ERP Desktop",
    description: {
      en: "ERP system for construction and engineering companies. I helped develop new features and maintain the system.",
      pt: "Sistema ERP para construtoras e empresas de engenharia. Ajudei a desenvolver novas funcionalidades e a manter o sistema.",
    },
    image: "/images/projects/project1.jpg",
    tags: ["C#", "SQL Server"],
  },
  {
    id: 3,
    title: "90 ERP Web",
    description: {
      en: "ERP system for construction and engineering companies, currently under development.",
      pt: "Sistema ERP para construtoras e empresas de engenharia, atualmente em desenvolvimento.",
    },
    image: "/images/projects/project3.jpg",
    tags: ["C#", "SQL Server", "React"],
  },
  {
    id: 2,
    title: "Sextou!",
    description: {
      en: "Platform for ticket sales, resale, and event management with secure transactions and attendee tracking.",
      pt: "Plataforma de venda, revenda e gestão de ingressos para eventos, com transações seguras e controle de participantes.",
    },
    image: "/images/projects/project2.jpg",
    tags: ["HTML", "Node.js", "PostgreSQL"],
  },
  {
    id: 4,
    title: "Santo Restauro",
    description: {
      en: "System for managing restoration projects of artworks and historical buildings.",
      pt: "Sistema para gestão de projetos de restauração de obras de arte e edifícios históricos.",
    },
    image: "/images/projects/project4.jpg",
    tags: ["Python", "React", "PostgreSQL"],
  },
  {
    id: 5,
    title: "Beautyzz",
    description: {
      en: "System for managing beauty salon operations, including scheduling and customer services.",
      pt: "Sistema de gestão para salões de beleza, incluindo agendamentos e atendimento ao cliente.",
    },
    image: "/images/projects/project5.jpg",
    tags: ["Node.js", "PostgreSQL"],
  },
  {
    id: 6,
    title: "SOS Women",
    description: {
      en: "Informative system for women's safety with quick emergency contact features.",
      pt: "Sistema informativo sobre a segurança da mulher, com recursos de contato rápido em emergências.",
    },
    image: "/images/projects/project6.png",
    tags: ["HTML/Css", "JavaScript"],
  },
];
