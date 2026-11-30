import type { Language } from '../i18n/LanguageContext';

export interface UxUiPillar {
  code: string;
  title: string;
  subtitle: string;
  summary: string;
  accent: string;
  competencies: string[];
}

export interface UxUiProcessStep {
  code: string;
  title: string;
  summary: string;
  items: string[];
  outputs: string[];
}

export interface UxUiCaseStudy {
  id: string;
  linkedProjectId: string | null;
  code: string;
  title: string;
  org: string;
  period: string;
  source: string;
  liveUrl: string | null;
  dimensions: {
    context: string;
    problem: string;
    objective: string;
    audience: string;
    process: string;
    research: string;
    insights: string;
    ideation: string;
    wireframes: string;
    prototyping: string;
    designSystem: string;
    finalInterface: string;
    validation: string;
    results: string;
    learnings: string;
  };
  visualSlots: {
    id: string;
    label: string;
    artifactType: string;
    caption: string;
  }[];
}

export function getUxUiPillars(lang: Language): UxUiPillar[] {
  if (lang === 'en') {
    return [
      {
        code: '01',
        title: 'UX | User Experience',
        subtitle: 'Research, journeys & information architecture',
        summary:
          'Understanding human behavior, service friction, and structural problems before proposing any interface.',
        accent: 'var(--p4)',
        competencies: [
          'User Research',
          'Exploratory Research',
          'User Interviews',
          'Needs Identification',
          'Personas (when pertinent)',
          'User Journeys',
          'User Journey Mapping',
          'Service Design',
          'Problem Framing',
          'Design Thinking',
          'Usability',
          'Information Architecture',
          'Prototyping',
          'Usability Testing',
          'Digital Experience',
        ],
      },
      {
        code: '02',
        title: 'UI | User Interface',
        subtitle: 'Systems, visual hierarchy & accessibility',
        summary:
          'Translating product architecture into legible, consistent, accessible, and engineering-ready digital interfaces.',
        accent: 'var(--p1)',
        competencies: [
          'Interface Design',
          'Design Systems',
          'Modular Components',
          'Design Tokens',
          'Layout Architecture',
          'Grid Systems',
          'Typography',
          'Visual Hierarchy',
          'Color Systems',
          'Responsive Design',
          'Interactions',
          'Micro-interactions',
          'Interactive Prototyping',
          'Figma',
          'Digital Accessibility (WCAG)',
        ],
      },
      {
        code: '03',
        title: 'Product & Strategic Design',
        subtitle: 'Discovery, validation & business alignment',
        summary:
          'Connecting user experience directly to strategic goals, technical feasibility, and measurable organizational value.',
        accent: 'var(--p2)',
        competencies: [
          'Product Discovery',
          'Problem Solving',
          'Design Strategy',
          'Product Thinking',
          'Solution Prototyping',
          'MVP Scoping',
          'Hypothesis Validation',
          'Design Sprint',
          'Lean Startup',
          'Experimentation',
          'Design, Business & Tech Integration',
        ],
      },
    ];
  }

  return [
    {
      code: '01',
      title: 'UX | User Experience',
      subtitle: 'Pesquisa, jornadas e arquitetura de informação',
      summary:
        'Compreensão profunda do usuário, fricções de serviço e enquadramento real do problema antes de desenhar qualquer tela.',
      accent: 'var(--p4)',
      competencies: [
        'User Research',
        'Pesquisa exploratória',
        'Entrevistas',
        'Identificação de necessidades',
        'Personas (quando pertinentes)',
        'Jornada do usuário',
        'User Journey Mapping',
        'Service Design',
        'Problem Framing',
        'Design Thinking',
        'Usabilidade',
        'Arquitetura de informação',
        'Prototipagem',
        'Testes de usabilidade',
        'Experiência digital',
      ],
    },
    {
      code: '02',
      title: 'UI | User Interface',
      subtitle: 'Design systems, hierarquia visual e acessibilidade',
      summary:
        'Tradução da arquitetura do produto em interfaces legíveis, responsivas, acessíveis e viáveis para desenvolvimento front-end.',
      accent: 'var(--p1)',
      competencies: [
        'Interface Design',
        'Design Systems',
        'Componentes',
        'Design Tokens',
        'Layout',
        'Grid',
        'Tipografia',
        'Hierarquia visual',
        'Cores',
        'Responsive Design',
        'Interações',
        'Microinterações',
        'Prototipagem',
        'Figma',
        'Acessibilidade digital',
      ],
    },
    {
      code: '03',
      title: 'Product & Strategic Design',
      subtitle: 'Descoberta, validação e alinhamento ao negócio',
      summary:
        'Conexão direta entre experiência do usuário, estratégia organizacional, viabilidade tecnológica e geração de valor.',
      accent: 'var(--p2)',
      competencies: [
        'Product Discovery',
        'Problem Solving',
        'Design Strategy',
        'Product Thinking',
        'Prototipagem de soluções',
        'MVP',
        'Validação de hipóteses',
        'Design Sprint',
        'Lean Startup',
        'Experimentação',
        'Integração entre design, negócios e tecnologia',
      ],
    },
  ];
}

export function getUxUiProcess(lang: Language): UxUiProcessStep[] {
  if (lang === 'en') {
    return [
      {
        code: '01',
        title: 'Discovery & Research',
        summary: 'Investigate real usage contexts, constraints, stakeholder goals, and core user pains.',
        items: [
          'Exploratory interviews & alignment',
          'Heuristic audit of existing flows',
          'User Journey & Service Mapping',
          'Evidence synthesis & problem framing',
        ],
        outputs: ['Problem Statement', 'Journey Map', 'Research Insights'],
      },
      {
        code: '02',
        title: 'Information Architecture',
        summary: 'Organize navigation, content hierarchy, and mental models so complexity feels effortless.',
        items: [
          'Sitemap & navigation taxonomy',
          'User flows & edge-case mapping',
          'Content prioritization per viewport',
          'Accessibility & keyboard pathways',
        ],
        outputs: ['Navigation Blueprint', 'Task Flows', 'IA Matrix'],
      },
      {
        code: '03',
        title: 'Ideation & Wireframes',
        summary: 'Explore structural alternatives rapidly with low-fidelity layouts before committing to visual polish.',
        items: [
          'Divergent layout sketches & grids',
          'Low-fidelity structural wireframes',
          'Design Sprint / Lean hypothesis review',
          'Technical feasibility check with engineering',
        ],
        outputs: ['Low-Fi Wireframes', 'Flow Alternatives', 'MVP Scope'],
      },
      {
        code: '04',
        title: 'UI & Design System',
        summary: 'Establish tokens, typographic rhythm, modular components, and clear interactive states.',
        items: [
          'Color, spacing & typography tokens',
          'Reusable component specs in Figma',
          'Responsive grid & state matrices',
          'WCAG AA contrast & focus audit',
        ],
        outputs: ['Design Tokens', 'Component Library', 'High-Fi Screens'],
      },
      {
        code: '05',
        title: 'Prototyping & Validation',
        summary: 'Test interactive prototypes with real users and stakeholders to catch friction early.',
        items: [
          'Navigable prototypes (Figma / React)',
          'Moderated usability test scripts',
          'Friction log & rapid iteration cycle',
          'Hypothesis validation scorecard',
        ],
        outputs: ['Interactive Prototype', 'Usability Findings', 'Validated Spec'],
      },
      {
        code: '06',
        title: 'Handoff & Evolution',
        summary: 'Deliver clean specs—or front-end code—with metrics and documentation for continuous improvement.',
        items: [
          'Front-end parity (HTML/CSS/React)',
          'Responsive QA & accessibility review',
          'Usage feedback & iteration backlog',
          'Living Design System documentation',
        ],
        outputs: ['Engineering Handoff', 'QA Checklist', 'Iteration Roadmap'],
      },
    ];
  }

  return [
    {
      code: '01',
      title: 'Pesquisa & Descoberta',
      summary: 'Investigar o contexto real de uso, restrições técnicas, metas de negócio e dores dos usuários.',
      items: [
        'Entrevistas exploratórias e alinhamento',
        'Avaliação heurística de fluxos atuais',
        'User Journey Mapping e Service Design',
        'Síntese de evidências e Problem Framing',
      ],
      outputs: ['Declaração do problema', 'Mapa de jornada', 'Síntese de insights'],
    },
    {
      code: '02',
      title: 'Arquitetura de Informação',
      summary: 'Organizar navegação, hierarquia de conteúdo e modelos mentais para reduzir carga cognitiva.',
      items: [
        'Taxonomia e estrutura de navegação',
        'Fluxos principais e estados de exceção',
        'Priorização de conteúdo por dobra',
        'Fluxo de leitura e navegação por teclado',
      ],
      outputs: ['Mapa de navegação', 'Fluxos de tarefa', 'Matriz de IA'],
    },
    {
      code: '03',
      title: 'Ideação & Wireframes',
      summary: 'Explorar alternativas estruturais com agilidade antes de investir em refinamento visual.',
      items: [
        'Rascunhos de layout e estudo de grid',
        'Wireframes estruturais de baixa fidelidade',
        'Dinâmicas de Design Sprint e MVP',
        'Checagem de viabilidade com tecnologia',
      ],
      outputs: ['Wireframes', 'Alternativas de fluxo', 'Escopo de MVP'],
    },
    {
      code: '04',
      title: 'UI & Design System',
      summary: 'Definir tokens, escala tipográfica, componentes reutilizáveis e estados acessíveis de interface.',
      items: [
        'Tokens de cor, espaçamento e tipografia',
        'Biblioteca modular de componentes no Figma',
        'Responsividade e microinterações',
        'Auditoria de contraste e foco WCAG AA',
      ],
      outputs: ['Design Tokens', 'Componentes', 'Telas em alta fidelidade'],
    },
    {
      code: '05',
      title: 'Prototipagem & Validação',
      summary: 'Validar protótipos navegáveis com usuários e stakeholders para corrigir atritos cedo.',
      items: [
        'Protótipos clicáveis (Figma ou código)',
        'Roteiros de teste de usabilidade',
        'Registro de fricções e ajustes rápidos',
        'Validação de hipóteses do MVP',
      ],
      outputs: ['Protótipo navegável', 'Achados de usabilidade', 'Escopo validado'],
    },
    {
      code: '06',
      title: 'Handoff & Evolução',
      summary: 'Acompanhar a implementação front-end com fidelidade, acessibilidade e plano de evolução contínua.',
      items: [
        'Alinhamento com desenvolvimento (React/CSS)',
        'Revisão visual, responsiva e de acessibilidade',
        'Documentação viva de componentes',
        'Backlog de evolução pós-lançamento',
      ],
      outputs: ['Handoff técnico', 'Checklist de QA visual', 'Roadmap de evolução'],
    },
  ];
}

export function getUxUiCaseStudies(lang: Language): UxUiCaseStudy[] {
  if (lang === 'en') {
    return [
      {
        id: 'ux-interfaces-ead',
        linkedProjectId: 'interfaces-ead',
        code: 'UX-01',
        title: 'UX/UI Interfaces for Online Education & Internal Systems',
        org: 'SENAI-SP',
        period: '2021 – 2024',
        source: 'CV · SENAI-SP (Web Design & Front-End / PM)',
        liveUrl: null,
        dimensions: {
          context:
            'Continuous production of online courses and internal operational systems at SENAI-SP required consistent, clear, and responsive web interfaces.',
          problem:
            'How to deliver accessible digital learning experiences and internal tools with consistent interface quality at continuous production speed?',
          objective:
            'Design and implement cohesive web experiences for e-learning courses and internal applications while improving front-end delivery rhythm.',
          audience: 'Online vocational students, pedagogical design teams, and internal SENAI-SP staff.',
          process:
            'Iterative cycle integrating instructional requirements, UI layout architecture, component coding (HTML/CSS/Bootstrap to React.js), and Kanban/Asana tracking.',
          research:
            'Direct alignment with pedagogical teams and internal users to map navigation bottlenecks and content comprehension needs.',
          insights:
            'Standardizing repeatable UI patterns and clear typographic hierarchy reduced rework across concurrent course productions.',
          ideation:
            'Structured modular content blocks and interactive course templates adaptable to different technical subjects.',
          wireframes:
            'Structural page grids balancing instructional reading flow, multimedia elements, and mobile responsiveness.',
          prototyping:
            'Interactive web prototypes built directly in HTML/CSS/JS and later React.js to validate responsiveness early.',
          designSystem:
            'Reusable visual components, spacing rules, and consistent color/contrast patterns spanning Bootstrap and React views.',
          finalInterface:
            'Responsive e-learning interfaces and internal web dashboards delivered across multiple cohorts (visual documentation archived internally).',
          validation:
            'Continuous review with instructional designers, technical reviewers, and internal stakeholders during Kanban delivery cycles.',
          results:
            'Career progression from Web Designer to Front-End Developer & Project Manager; sustained delivery of online course experiences and internal interfaces.',
          learnings:
            'Bridging UX/UI decisions directly with front-end implementation and Kanban governance dramatically speeds up quality delivery.',
        },
        visualSlots: [
          {
            id: 'ead-ia',
            label: 'Information Architecture & Course Flow',
            artifactType: 'Flow diagram / IA',
            caption: 'Slot reserved for anonymized flow diagram of the e-learning navigation structure.',
          },
          {
            id: 'ead-ui',
            label: 'Component & Responsive Screen Showcase',
            artifactType: 'UI / Design System',
            caption: 'Slot reserved for approved interface captures or sanitized wireframe recreations.',
          },
          {
            id: 'ead-handoff',
            label: 'Front-End Structure & Delivery Board',
            artifactType: 'Handoff / Kanban',
            caption: 'Slot reserved for component documentation and production workflow artifact.',
          },
        ],
      },
      {
        id: 'ux-centro-cultural-veras',
        linkedProjectId: 'centro-cultural-veras',
        code: 'UX-02',
        title: 'Centro Cultural Veras — End-to-End Institutional Website',
        org: 'Freelance Digital Project',
        period: '2021',
        source: 'Previous portfolio record · Live website',
        liveUrl: 'https://centroculturalveras.org/',
        dimensions: {
          context:
            'A cultural center needed a dedicated institutional web presence to communicate its identity, programming, and community initiatives.',
          problem:
            'How to translate the cultural center identity and program catalog into a clean, accessible, self-standing website from scratch?',
          objective:
            'Lead the complete web design lifecycle—from ideation and prototyping to front-end coding and live deployment.',
          audience: 'Local community visitors, cultural partners, artists, and institutional supporters.',
          process:
            'End-to-end independent cycle: discovery with client, content structuring, prototyping, responsive front-end build, and launch.',
          research:
            'Discovery conversations with Centro Cultural Veras organizers to map primary visitor intents and essential institutional content.',
          insights:
            'Visitors needed quick clarity on mission, events, and contact points without heavy visual clutter.',
          ideation:
            'Clean editorial structure highlighting cultural identity, clear section rhythm, and direct navigation.',
          wireframes:
            'Low-fidelity structural sketches mapping home sections, institutional pages, and mobile stacking order.',
          prototyping:
            'Visual prototypes refined iteratively with the client prior to full front-end implementation.',
          designSystem:
            'Cohesive palette, readable typographic scale, and reusable section templates built for straightforward maintenance.',
          finalInterface:
            'Published institutional website accessible at centroculturalveras.org.',
          validation:
            'Client walkthroughs across desktop and mobile devices before production launch.',
          results:
            'Website designed, developed, and deployed live from ideation to production.',
          learnings:
            'End-to-end ownership sharpens practical judgment between visual ambition, scope clarity, and maintainable code.',
        },
        visualSlots: [
          {
            id: 'veras-wire',
            label: 'Wireframe & Sitemap Exploration',
            artifactType: 'Wireframe',
            caption: 'Slot prepared for original layout sketches and structural navigation map.',
          },
          {
            id: 'veras-ui',
            label: 'Published Desktop & Mobile Screens',
            artifactType: 'Final UI',
            caption: 'Slot prepared for real captures of centroculturalveras.org across breakpoints.',
          },
          {
            id: 'veras-tokens',
            label: 'Visual Identity & Typography Guide',
            artifactType: 'Style Guide',
            caption: 'Slot prepared for color tokens and typographic rules applied on the project.',
          },
        ],
      },
      {
        id: 'ux-portfolio-architecture',
        linkedProjectId: null,
        code: 'UX-03',
        title: 'Executive Consulting & Innovation Platform (This Portfolio)',
        org: 'Personal Product & Design System Lab',
        period: '2026',
        source: 'Live interactive architecture',
        liveUrl: null,
        dimensions: {
          context:
            'Positioning a multidisciplinary profile spanning UX/UI Design, innovation consulting, PMO, R&D funding (FINEP/Lei do Bem), and public innovation (CPSI) without overwhelming visitors.',
          problem:
            'How to organize 14+ legacy static pages, 12 case studies, 12 consulting practices, and interactive tools into a calm, bilingual, high-craft static platform?',
          objective:
            'Consolidate navigation, elevate editorial visual craft, introduce bilingual PT-BR/EN parity, and preserve 100% static GitHub Pages compatibility.',
          audience:
            'Innovation executives, product leaders, public managers, R&D partners, and international recruiters.',
          process:
            'Information architecture consolidation -> editorial design system (Fraunces + Plus Jakarta Sans + JetBrains Mono) -> modular React components -> interactive tools.',
          research:
            'Audit of the prior 14-page static portfolio identifying navigation fragmentation, service wall-of-text fatigue, and missing UX/UI positioning.',
          insights:
            'Progressive disclosure (executive grids + on-demand scope modals) keeps scanning effortless while preserving deep consulting rigor.',
          ideation:
            'Unified top bar (5 concise destinations + PT/EN switcher + Contact CTA) with hash routing and scannable monograph sections.',
          wireframes:
            'Responsive 12-column editorial grid with clear hero splits, adjacent claim-to-proof metric strips, and interactive workspaces.',
          prototyping:
            'Built directly in React + TypeScript + Tailwind v4 with live interactive radar, funding pipeline, PMO dashboard, and EmailJS contact machine.',
          designSystem:
            'Semantic CSS tokens for Light, Dark, and High Contrast modes, 3 text scales, zero-pill metadata discipline, and WCAG AA focus states.',
          finalInterface:
            'The live bilingual static application you are interacting with right now.',
          validation:
            'Continuous accessibility audit (keyboard navigation, ARIA roles, contrast modes, prefers-reduced-motion) and responsive testing.',
          results:
            'Consolidated 14 fragmented HTML pages into a single cohesive bilingual static platform ready for GitHub Pages.',
          learnings:
            'Restraint in typography, progressive disclosure, and transparent demonstration notices build stronger executive trust than decorative clutter.',
        },
        visualSlots: [
          {
            id: 'port-ia',
            label: 'Before vs. After Information Architecture',
            artifactType: 'IA Consolidation',
            caption: 'From 14 fragmented static HTML pages to 6 unified workspaces with hash routing.',
          },
          {
            id: 'port-tokens',
            label: 'Light / Dark / High-Contrast Token Matrix',
            artifactType: 'Design System',
            caption: 'Live semantic tokens inspectable in the interactive Design System specimen above.',
          },
          {
            id: 'port-flows',
            label: 'Interactive Tools & Progressive Disclosure',
            artifactType: 'UX Flows',
            caption: 'Executive 12-service grid with scope modal, 11D maturity radar, and EmailJS state flow.',
          },
        ],
      },
    ];
  }

  return [
    {
      id: 'ux-interfaces-ead',
      linkedProjectId: 'interfaces-ead',
      code: 'UX-01',
      title: 'Interfaces UX/UI para Educação Online e Sistemas Internos',
      org: 'SENAI-SP',
      period: '2021 – 2024',
      source: 'CV · SENAI-SP (Web Design & Front-End / Gestão de Projetos)',
      liveUrl: null,
      dimensions: {
        context:
          'A produção contínua de cursos EAD e sistemas internos no SENAI-SP exigia interfaces web consistentes, claras e responsivas em ritmo acelerado.',
        problem:
          'Como entregar experiências digitais de aprendizagem e ferramentas internas com qualidade de usabilidade, padrão visual e previsibilidade de prazo?',
        objective:
          'Desenhar e desenvolver experiências web para cursos EAD e interfaces de sistemas internos, elevando consistência visual e fluxo de entrega.',
        audience: 'Alunos da educação profissional online, equipes pedagógicas e usuários internos do SENAI-SP.',
        process:
          'Ciclo contínuo integrando requisitos pedagógicos, desenho de interface, codificação front-end (HTML/CSS/Bootstrap a React.js) e gestão em Kanban e Asana.',
        research:
          'Alinhamento contínuo com designers instrucionais e usuários internos para mapear atritos de navegação e legibilidade dos conteúdos.',
        insights:
          'Padronizar blocos reutilizáveis de interface e hierarquia tipográfica reduziu retrabalho entre múltiplos cursos simultâneos.',
        ideation:
          'Criação de estruturas modulares adaptáveis a diferentes temáticas técnicas e formatos multimídia.',
        wireframes:
          'Grids estruturais equilibrando leitura instrucional, mídia audiovisual e adaptação para telas menores.',
        prototyping:
          'Protótipos navegáveis construídos diretamente em HTML/CSS/JS e posteriormente React.js para validação rápida.',
        designSystem:
          'Componentes visuais reutilizáveis, regras de espaçamento e padrões consistentes de contraste entre Bootstrap e React.',
        finalInterface:
          'Experiências web de cursos EAD e telas de sistemas internos entregues ao longo de três anos (acervo visual sob restrição institucional).',
        validation:
          'Revisões iterativas com equipes pedagógicas, revisores técnicos e stakeholders internos dentro do fluxo Kanban.',
        results:
          'Evolução profissional de Web Designer para Desenvolvedor Front-End com gestão de projetos, sustentando entregas contínuas de EAD e sistemas.',
        learnings:
          'Integrar decisões de UX/UI diretamente com front-end e gestão Kanban reduz ruído de handoff e acelera entregas consistentes.',
      },
      visualSlots: [
        {
          id: 'ead-ia',
          label: 'Arquitetura de Informação & Fluxo de Curso',
          artifactType: 'Diagrama / IA',
          caption: 'Espaço reservado para diagrama anonimizado da jornada e navegação EAD.',
        },
        {
          id: 'ead-ui',
          label: 'Componentes & Telas Responsivas',
          artifactType: 'UI / Design System',
          caption: 'Espaço reservado para capturas autorizadas ou recriações limpas de wireframes.',
        },
        {
          id: 'ead-handoff',
          label: 'Estrutura Front-End & Fluxo de Entrega',
          artifactType: 'Handoff / Kanban',
          caption: 'Espaço reservado para documentação de componentes e cadência produtiva.',
        },
      ],
    },
    {
      id: 'ux-centro-cultural-veras',
      linkedProjectId: 'centro-cultural-veras',
      code: 'UX-02',
      title: 'Website do Centro Cultural Veras — Da Ideação à Publicação',
      org: 'Projeto freelance',
      period: '2021',
      source: 'Portfólio anterior · Site publicado',
      liveUrl: 'https://centroculturalveras.org/',
      dimensions: {
        context:
          'O centro cultural precisava de presença digital própria para comunicar sua identidade, programação e ações comunitárias.',
        problem:
          'Como traduzir a identidade e a programação do centro cultural em um site próprio, claro e acessível do zero à publicação?',
        objective:
          'Conduzir o ciclo completo de design e front-end — da ideação e prototipagem até a implantação em produção.',
        audience: 'Visitantes, comunidade local, artistas, parceiros culturais e apoiadores.',
        process:
          'Fluxo ponta a ponta: descoberta com a equipe, estruturação de conteúdo, prototipagem visual, código responsivo e publicação.',
        research:
          'Conversas de alinhamento com os responsáveis pelo espaço para mapear informações essenciais e dúvidas frequentes do público.',
        insights:
          'Visitantes buscavam acesso rápido à identidade do espaço, agenda e canais de contato sem excesso de ruído visual.',
        ideation:
          'Estrutura editorial limpa com destaque para a identidade cultural, ritmo claro de seções e navegação direta.',
        wireframes:
          'Esboços estruturais organizando blocos da página inicial, seções institucionais e hierarquia mobile.',
        prototyping:
          'Protótipos visuais refinados em conjunto com o cliente antes da codificação final.',
        designSystem:
          'Paleta coesa, escala tipográfica legível e padrões de seção pensados para facilitar manutenção futura.',
        finalInterface:
          'Website institucional publicado e acessível em centroculturalveras.org.',
        validation:
          'Validação direta com o cliente em desktop e dispositivos móveis antes da entrada no ar.',
        results:
          'Website concebido, prototipado, desenvolvido e publicado em produção.',
        learnings:
          'Conduzir um projeto de ponta a ponta fortalece o equilíbrio prático entre direção visual, clareza de escopo e código sustentável.',
      },
      visualSlots: [
        {
          id: 'veras-wire',
          label: 'Wireframes & Mapa de Navegação',
          artifactType: 'Wireframe',
          caption: 'Espaço preparado para anexar os estudos iniciais de estrutura e sitemap.',
        },
        {
          id: 'veras-ui',
          label: 'Telas Publicadas (Desktop e Mobile)',
          artifactType: 'Interface final',
          caption: 'Espaço preparado para capturas reais de centroculturalveras.org.',
        },
        {
          id: 'veras-tokens',
          label: 'Guia Visual & Tipografia',
          artifactType: 'Style Guide',
          caption: 'Espaço preparado para registrar paleta, tipografia e padrões de componente.',
        },
      ],
    },
    {
      id: 'ux-portfolio-architecture',
      linkedProjectId: null,
      code: 'UX-03',
      title: 'Plataforma Executiva de Portfólio & Consultoria (Este Projeto)',
      org: 'Laboratório Pessoal de Produto & Design System',
      period: '2026',
      source: 'Arquitetura interativa em produção',
      liveUrl: null,
      dimensions: {
        context:
          'Posicionar uma atuação multidisciplinar entre UX/UI Design, consultoria de inovação, PMO, fomento (FINEP/Lei do Bem) e CPSI sem sobrecarregar o visitante.',
        problem:
          'Como unificar mais de 14 páginas estáticas fragmentadas, 12 cases, 12 serviços e ferramentas interativas em uma plataforma bilíngue coesa e leve?',
        objective:
          'Consolidar a arquitetura de informação, elevar a qualidade visual editorial, oferecer versão PT-BR/EN e manter compatibilidade total com GitHub Pages.',
        audience:
          'Decisores de inovação e produto, lideranças industriais, gestores públicos, parceiros e recrutadores internacionais.',
        process:
          'Auditoria de IA → Design System editorial (Fraunces + Plus Jakarta Sans + JetBrains Mono) → componentes modulares em React → ferramentas interativas.',
        research:
          'Análise completa da versão anterior identificando fragmentação de navegação, cansaço visual em listas extensas de serviços e baixa visibilidade para UX/UI.',
        insights:
          'Divulgação progressiva (grade executiva + modal sob demanda) reduz fadiga de leitura preservando toda a profundidade técnica.',
        ideation:
          'Barra superior limpa (5 destinos concisos + seletor PT | EN + Contato) com navegação por hash e seções em ritmo editorial.',
        wireframes:
          'Grid responsivo de 12 colunas com hero em split, métricas de prova adjacentes e módulos interativos claros.',
        prototyping:
          'Prototipagem direta em React + TypeScript + Tailwind v4 com radar 11D, pipeline de funding, painel PMO e máquina de estados do formulário.',
        designSystem:
          'Tokens semânticos para tema claro, escuro e alto contraste, 3 escalas tipográficas, disciplina sem pílulas decorativas e foco acessível WCAG AA.',
        finalInterface:
          'A própria aplicação bilíngue estática que você está navegando neste momento.',
        validation:
          'Verificação contínua de acessibilidade (teclado, ARIA, contraste, prefers-reduced-motion) e responsividade em múltiplos viewports.',
        results:
          'Consolidação de 14 páginas estáticas em uma plataforma bilíngue única, modular e pronta para publicação no GitHub Pages.',
        learnings:
          'Contenção visual, hierarquia tipográfica clara e transparência sobre dados demonstrativos geram muito mais credibilidade do que ornamentos excessivos.',
      },
      visualSlots: [
        {
          id: 'port-ia',
          label: 'Antes vs. Depois da Arquitetura de Informação',
          artifactType: 'Consolidação de IA',
          caption: 'De 14 arquivos HTML dispersos para 6 módulos integrados com roteamento via hash.',
        },
        {
          id: 'port-tokens',
          label: 'Matriz de Tokens (Claro / Escuro / Alto Contraste)',
          artifactType: 'Design System',
          caption: 'Tokens vivos inspecionáveis na amostra interativa de Design System acima.',
        },
        {
          id: 'port-flows',
          label: 'Fluxos Interativos & Divulgação Progressiva',
          artifactType: 'Fluxos UX',
          caption: 'Grade de 12 serviços com modal sob demanda, radar 11D e formulário com estados claros.',
        },
      ],
    },
  ];
}
