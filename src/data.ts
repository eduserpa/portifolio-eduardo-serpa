export const stackGroups = [
  {
    title: "E-commerce & Front",
    items: [
      "Shopify / Liquid",
      "Shopify Admin API",
      "Storefront API",
      "React",
      "Vite",
      "App Bridge",
      "Polaris",
      "HTML5",
      "CSS3",
      "JavaScript",
    ],
  },
  {
    title: "Backend & Infra",
    items: [
      "Node.js 20",
      "TypeScript",
      "Fastify 5",
      "Arquitetura Hexagonal",
      "PostgreSQL",
      "Docker",
      "VPS Linux",
      "Coolify",
      "Deploy via webhook",
    ],
  },
  {
    title: "IA & Automação",
    items: [
      "Python",
      "Blender / Cycles",
      "FreeCAD",
      "SDXL",
      "FLUX.1",
      "ControlNet",
      "Quantização 4-bit",
      "ChatGPT",
      "ElevenLabs",
      "HeyGen",
    ],
  },
  {
    title: "Marketing & Suporte",
    items: ["ActiveCampaign", "Zendesk", "SEO on-page", "Google Analytics", "Search Console", "WordPress / Elementor"],
  },
];

export const timeline = [
  {
    when: "jan 2026 a hoje",
    title: "Projetos Próprios: E-commerce, IA Aplicada & Automação",
    body: "Arquitetura hexagonal em Node.js/TypeScript/Fastify; motor de sincronização Shopify ↔ ERP ↔ CRM com proteção anti-loop em 3 camadas; cotação B2B assíncrona via Storefront API; app embutido no Shopify Admin; pipeline de IA & 3D (Python/Blender) para converter CAD em render de catálogo.",
  },
  {
    when: "ago 2024 a hoje",
    title: "Blog Guia LMS: Administrador de Site WordPress",
    body: "Criação, manutenção e SEO on-page do site institucional; personalização de temas com Elementor; integrações com automação de marketing e CRM.",
  },
  {
    when: "mai 2024 a hoje",
    title: "Torqx Testing Equipment: Desenvolvedor Shopify",
    body: "Interfaces personalizadas em Liquid, HTML, CSS e JavaScript; gestão de catálogo, pagamentos, fretes e integrações com apps da Shopify; SEO on-page.",
  },
  {
    when: "mai 2021 a mai 2026",
    title: "Werkey: Especialista Técnico",
    body: "Desenvolvimento web com HTML5/CSS3/JS; Shopify e ActiveCampaign para e-commerce e automação de marketing; suporte omnicanal com Zendesk; conteúdo com IA (ChatGPT, ElevenLabs, HeyGen).",
  },
  {
    when: "jul 2015 a set 2020",
    title: "ArtPell Papelaria e Informática: Auxiliar do Comércio",
    body: "Início de trajetória, atendimento e comércio.",
  },
];

// Fontes: cases em lucerpy.com.br/projetos, estudos em /case-studies e o README do repositório do atendimento.
type Project = {
  title: string;
  tag: string;
  image: string;
  description: string;
  href?: string;
  done?: string[];
  stack?: string;
  studies?: { label: string; href: string }[];
  wide?: boolean;
};

export const projects: Project[] = [
  {
    title: "Conceito Metais",
    image: "/projetos/conceito-metais.webp",
    tag: "E-commerce",
    description:
      "Loja de acessibilidade, torneiras e itens hospitalares. Saiu do WordPress para a Shopify com nova identidade visual.",
    done: [
      "Catálogo migrado pela Admin GraphQL API",
      "Páginas redesenhadas, com a linha NBR 9050 em destaque",
      "Pedido de cotação na página de produto e obras entregues com filtro por segmento",
      "Endereços antigos mapeados para os novos",
    ],
    stack: "Shopify, tema Horizon, Shopify CLI, Admin GraphQL API",
    href: "https://lucerpy.com.br/projetos/conceito-metais",
    studies: [
      { label: "Migração do catálogo", href: "/case-studies/migracao-catalogo-shopify-api.html" },
      { label: "Migração do tema", href: "/case-studies/migracao-tema-shopify-ia.html" },
      { label: "Monitor de concorrentes", href: "/case-studies/scraper-mercado-livre-ia.html" },
    ],
  },
  {
    title: "Loren Metais",
    image: "/projetos/loren-metais.webp",
    tag: "E-commerce",
    description:
      "Fabricante de torneiras, barras de apoio e itens hospitalares. Tema refeito sem trocar de plataforma e sem mudar nenhum endereço.",
    done: [
      "Do cabeçalho à página de erro, no computador e no celular",
      "Categorias com os produtos antes do texto de SEO",
      "Produto com compra, parcelamento e frete na mesma página",
      "Busca que separa o que se compra no site do que é sob cotação",
    ],
    stack: "Loja Integrada",
    href: "https://lucerpy.com.br/projetos/loren-metais",
    studies: [{ label: "Monitor de concorrentes", href: "/case-studies/scraper-mercado-livre-ia.html" }],
  },
  {
    title: "Atendimento por WhatsApp com IA",
    image: "/projetos/atendimento-whatsapp.webp",
    tag: "Conceito Metais · distribuidora de metais",
    description:
      "Sistema de atendimento com painel ao vivo para a equipe de vendas. Em fase de testes, ainda sem o número oficial da loja. A imagem é do modo demonstração, com dados fictícios.",
    done: [
      "Mensagens pela API oficial da Meta",
      "IA responde com o catálogo e as políticas da loja, envia foto e ficha técnica e monta a cotação",
      "Preço, prazo, estoque e reclamação vão para um vendedor",
      "Painel com conversas ao vivo, assumir e devolver, notas, cotações e custo da IA",
    ],
    stack: "Cloudflare Workers, D1, Durable Objects, Vectorize, Claude Haiku, Meta Graph API, React",
    wide: true,
  },
  {
    title: "Torqx",
    image: "/projetos/torqx.webp",
    tag: "E-commerce",
    description:
      "Loja Shopify internacional para a Torqx Testing Equipment, distribuidora exclusiva da AW Dynamometer na América Latina.",
    href: "https://lucerpy.com.br/projetos/torqx",
  },
  {
    title: "GuiaLMS",
    image: "/projetos/guialms.webp",
    tag: "Institucional",
    description:
      "Portal de conteúdo sobre plataformas de treinamento corporativo: editorial estruturado, categorias temáticas e captura de newsletter.",
    href: "https://lucerpy.com.br/projetos/guialms",
  },
  {
    title: "Cavent Engenharia",
    image: "/projetos/cavent.webp",
    tag: "Institucional",
    description: "Redesign completo do site institucional focado em conversão de leads B2B.",
    href: "https://lucerpy.com.br/projetos/cavent-engenharia",
  },
  {
    title: "NK3IT",
    image: "/projetos/nk3it.webp",
    tag: "Institucional",
    description: "Site institucional para empresa de infraestrutura e suporte de TI, com foco em geração de leads corporativos.",
    href: "https://lucerpy.com.br/projetos/nk3it",
  },
  {
    title: "Weaver",
    image: "/projetos/weaver.webp",
    tag: "E-commerce",
    description: "E-commerce de streetwear e cultura skate: shapes, apparel e sneakers com identidade forte de marca.",
    href: "https://lucerpy.com.br/projetos/weaver",
  },
  {
    title: "Inventário de TI",
    image: "/projetos/inventario.webp",
    tag: "App",
    description:
      "Feito em dupla com Lucas Pereira: dashboard para controle de ativos de TI em tempo real, com gestão de colaboradores, kits de boas-vindas e devoluções.",
    href: "https://lucerpy.com.br/projetos/inventario-ti",
  },
];

export const automations = [
  {
    title: "acme-sync",
    tag: "Integração",
    description: "Serviço de integração Shopify ↔ Bling ↔ HubSpot em Node/TypeScript (amostra de portfólio, sanitizada).",
    href: "https://github.com/eduserpa/acme-sync",
    featured: true,
    colSpan: 2 as const,
  },
  {
    title: "acme-image-factory",
    tag: "IA & 3D",
    description: "Pipeline de imagens/AR para peças técnicas com Blender e FreeCAD, em Python (amostra de portfólio, sanitizada).",
    href: "https://github.com/eduserpa/acme-image-factory",
    featured: true,
  },
  {
    title: "shopify-talentlms-sso-sync",
    tag: "SSO",
    description: "SSO entre Shopify e TalentLMS: casa clientes por e-mail e gera link de auto-login via tag.",
    href: "https://github.com/eduserpa/shopify-talentlms-sso-sync",
  },
  {
    title: "talentlms-shopify-sync",
    tag: "Integração",
    description: "Sincroniza a estrutura de cursos do TalentLMS com metafields de produto no Shopify.",
    href: "https://github.com/eduserpa/talentlms-shopify-sync",
  },
  {
    title: "voucher-generator-hub",
    tag: "Automação",
    description:
      "Gera vouchers de desconto Shopify em lote, com o desconto já aplicado no link e QR opcional, para times de marketing e atendimento que antes geravam um por um, na mão. Código PHP escrito com apoio de IA; versão atual também lê catálogo do SharePoint, com trilha de auditoria.",
    href: "https://github.com/eduserpa/voucher-generator-hub",
  },
  {
    title: "talentlms-status-checker",
    tag: "Automação",
    description: "Verifica status de matrícula e conclusão no TalentLMS para um lote de e-mail + SKU.",
    href: "https://github.com/eduserpa/talentlms-status-checker",
  },
  {
    title: "shopify-active-products-export",
    tag: "Export",
    description: "Exporta produtos ativos e variantes do Shopify para CSV, pronto pro Excel.",
    href: "https://github.com/eduserpa/shopify-active-products-export",
  },
  {
    title: "activecampaign-notes-export",
    tag: "Export",
    description: "Exporta todas as notas do ActiveCampaign para CSV com nome de deal/contato resolvido.",
    href: "https://github.com/eduserpa/activecampaign-notes-export",
  },
];

export const aiCaseStudies = [
  {
    title: "421 produtos migrados via API, zero CSV",
    tag: "Migração de catálogo",
    description:
      "Conduzi com um agente de IA a migração completa de um e-commerce do WooCommerce para o Shopify direto pela Admin GraphQL API: produto, variante, imagem, metafield e SEO num único passo. Os scripts são idempotentes e retomáveis: sobreviveram a uma queda de energia real no meio do processo.",
    stats: ["421 produtos criados", "1.983 imagens", "0 erros não recuperados"],
    href: "/case-studies/migracao-catalogo-shopify-api.html",
    featured: true,
    colSpan: 2 as const,
  },
  {
    title: "Wireframe virou loja Shopify em produção",
    tag: "Migração de tema",
    description:
      "Remontei um design estático em HTML dentro de um tema Shopify real, só com seções nativas, via Shopify CLI + Admin API. No processo, o agente achou o motivo pelo qual 421 produtos ativos não apareciam para ninguém na loja.",
    stats: ["421 produtos publicados", "13 coleções", "1 bug crítico resolvido"],
    href: "/case-studies/migracao-tema-shopify-ia.html",
    featured: true,
  },
  {
    title: "Scraper que sobrevive ao anti-bot",
    tag: "Inteligência competitiva",
    description:
      "Monitoramento de concorrentes no Mercado Livre com navegação humanizada via Playwright. Rodando contra o site real, encontrei e corrigi 5 bugs de extração que nenhuma documentação revelaria.",
    stats: ["5 bugs corrigidos", "12 campos por concorrente", "0 serviço pago"],
    href: "/case-studies/scraper-mercado-livre-ia.html",
    featured: true,
  },
];

export const education = {
  academic: [
    {
      title: "Pós-graduação, Inteligência Artificial",
      sub: "Universidade Federal do Paraná, fev 2024 a mar 2026",
    },
    {
      title: "Tecnólogo, Gestão de Redes e Segurança de Sistemas",
      sub: "FATEC-SP, 2019 a dez 2022",
    },
  ],
  certifications: [
    "CCNAv7: Enterprise Networking, Security, and Automation",
    "CCNA Routing and Switching: Introduction to Networks",
    "IT Essentials: PC Hardware and Software",
    "Do Figma ao Framer com IA",
    "Introdução à Engenharia com Arduino",
  ],
};
