import { CONTACT_CONFIG } from '../config/contactConfig';

export type RouteSection =
  | 'home'
  | 'uxui'
  | 'trajectory'
  | 'projects'
  | 'consulting'
  | 'lab'
  | 'contact';

export type ServicePillarGroup =
  | 'strategy-open'
  | 'digital-ai'
  | 'projects-business'
  | 'funding-public';

export type ConsultingTab = 'services' | 'diagnostic' | 'structuring' | 'funding';
export type LabTab = 'pmo' | 'experiments' | 'insights';

export interface NavIntent {
  section: RouteSection;
  caseId?: string | null;
  consultingTab?: ConsultingTab;
  labTab?: LabTab;
  articleId?: string | null;
  serviceId?: string | null;
  anchor?: string | null;
}

export interface ProfileMetric {
  value: string;
  label: string;
  source: string;
}

export interface PillarItem {
  code: string;
  title: string;
  color: string;
  text: string;
  target: NavIntent;
}

export interface AreaItem {
  code: string;
  title: string;
  text: string;
  target: NavIntent;
}

export interface ExperienceItem {
  id: string;
  org: string;
  role: string;
  start: string;
  end: string | null;
  period: string;
  sector: string;
  context: string;
  responsibilities: string[];
  projects: string[];
  results: string[];
  competencies: string[];
  methodologies: string[];
  technologies: string[];
}

export interface ProjectCase {
  id: string;
  code: string;
  title: string;
  categories: string[];
  featured: boolean;
  org: string;
  period: string;
  summary: string;
  context: string;
  challenge: string;
  problem: string;
  objectives: string[];
  approach: string;
  methodology: string[];
  stakeholders: string[];
  role: string;
  deliverables: string[];
  outcomes: string[];
  metrics: { value: string; label: string }[];
  lessons: string;
  related: string[];
  sources: string[];
  link: string | null;
}

export interface ServiceOffering {
  id: string;
  n: string;
  title: string;
  pillar: string;
  pillarGroup: ServicePillarGroup;
  short: string;
  problem: string;
  audience: string[];
  objective: string;
  approach: string;
  steps: string[];
  deliverables: string[];
  benefits: string[];
  methodTarget: NavIntent;
}

export interface PhaseItem {
  code?: string;
  title: string;
  summary?: string;
  items: string[];
  outputs?: string[];
  note?: string;
  color?: string;
}

export interface FundingOpportunity {
  id: string;
  program: string;
  institution: string;
  modality: string;
  type: string;
  audience: string;
  objective: string;
  eligibility: string;
  sectors: string[];
  requirements: string[];
  deadline: string;
  values: string;
  counterpart: string;
  documents: string[];
  url: string;
  status: string;
  stage: string;
  fit: number;
  relatedProjects: string[];
}

export interface LabItem {
  id: string;
  title: string;
  kind: 'realizado' | 'protótipo';
  categories: string[];
  problem: string;
  hypothesis: string;
  solution: string;
  tech: string[];
  process: string[];
  prototype: { label: string; externalUrl?: string; target?: NavIntent } | null;
  results: string;
  learnings: string;
}

export interface InsightArticle {
  id: string;
  title: string;
  category: string;
  themes: string[];
  status: 'rascunho' | 'publicado';
  date: string | null;
  readMin: number;
  excerpt: string;
  body: { h: string; p: string }[];
}

export const ASSETS = {
  profilePhoto: './assets/aistudio/profile_e1fcf0e5.jpg',
  cvPdf: './assets/aistudio/CV_Gustavo_Vilela_1b72c198.pdf',
  favicon: './assets/aistudio/favicon_2724972d.svg',
};

export const PROFILE = {
  name: 'Gustavo Vilela Santos',
  shortName: 'Gustavo Vilela',
  location: 'São Paulo, SP · Brasil',
  tagline: 'UX/UI Design, Consultoria de Inovação, Tecnologia e Gestão de Projetos',
  headline: 'Transformo desafios em produtos, projetos e oportunidades de inovação.',
  subheadline:
    'Atuo na interseção entre UX/UI Design, consultoria de inovação, gestão de projetos estratégicos e estruturação para captação de recursos. Mais de cinco anos conectando indústria, tecnologia, educação e setor público.',
  links: {
    linkedin: 'https://www.linkedin.com/in/gustavovsantos/',
    github: 'https://github.com/Guscodex',
    email: CONTACT_CONFIG.DESTINATION_EMAIL,
    cv: ASSETS.cvPdf,
  },
  metrics: [
    {
      value: '5+',
      label: 'anos em gestão de projetos estratégicos, transformação e inovação',
      source: 'CV · Resumo profissional',
    },
    {
      value: '1.229',
      label: 'competidores no Grand Prix Latam, com interlocução estadual em SP',
      source: 'CV · SENAI-SP, 2024',
    },
    {
      value: '110',
      label: 'colaboradores mobilizados no Inoovathon, 1º evento de inovação da Escola Online SENAI',
      source: 'CV · SENAI-SP',
    },
    {
      value: '3',
      label: 'esferas de governo em articulação institucional (municipal, estadual e federal)',
      source: 'CV · SENAI-RR',
    },
    {
      value: '5',
      label: 'posições progressivas desde 2021, de web design a gestão de área e negócios',
      source: 'CV · Experiência',
    },
    {
      value: '2',
      label: 'pós-graduações: Gestão Pública (IFSC) e Agilidade, Startups e Inovação (PUCPR)',
      source: 'CV · Formação',
    },
  ] as ProfileMetric[],
  pillars: [
    {
      code: '01',
      title: 'UX/UI & Design Estratégico',
      color: 'var(--p4)',
      text: 'Pesquisa com usuários, arquitetura de informação, design systems, prototipagem e validação alinhados à estratégia do produto.',
      target: { section: 'uxui' },
    },
    {
      code: '02',
      title: 'Consultoria de Inovação',
      color: 'var(--p1)',
      text: 'Diagnóstico de maturidade, estratégia, inovação aberta, transformação digital e IA aplicada com foco em viabilidade e valor.',
      target: { section: 'consulting', consultingTab: 'services' },
    },
    {
      code: '03',
      title: 'Gestão de Projetos & PMO',
      color: 'var(--p2)',
      text: 'PMO estratégico, portfólio e programas com Scrum, Kanban e PMBOK. Governança, riscos, recursos e stakeholders.',
      target: { section: 'lab', labTab: 'pmo' },
    },
    {
      code: '04',
      title: 'Estruturação, Funding & CPSI',
      color: 'var(--p3)',
      text: 'Do desafio ao projeto financiável: escopo, orçamento, FINEP, BNDES, EMBRAPII, FAPESP, Lei do Bem e compras públicas (CPSI).',
      target: { section: 'consulting', consultingTab: 'funding' },
    },
  ] as PillarItem[],
  areas: [
    {
      code: 'A1',
      title: 'Consultoria de inovação',
      text: 'Diagnóstico de maturidade em 11 dimensões, roadmap e governança.',
      target: { section: 'consulting', consultingTab: 'diagnostic' },
    },
    {
      code: 'A2',
      title: 'Gestão de projetos',
      text: 'Portfólio, PMO estratégico e metodologias híbridas.',
      target: { section: 'lab', labTab: 'pmo' },
    },
    {
      code: 'A3',
      title: 'Inovação aberta',
      text: 'Desafios, scouting, maratonas e conexão com ecossistemas.',
      target: { section: 'consulting', consultingTab: 'diagnostic', anchor: 'open-innovation' },
    },
    {
      code: 'A4',
      title: 'Desenvolvimento de negócios',
      text: 'Prospecção estratégica, posicionamento, propostas e parcerias.',
      target: { section: 'consulting', consultingTab: 'diagnostic', anchor: 'business' },
    },
    {
      code: 'A5',
      title: 'Captação de recursos',
      text: 'Mapeamento de instrumentos, análise de aderência e pipeline.',
      target: { section: 'consulting', consultingTab: 'funding' },
    },
    {
      code: 'A6',
      title: 'CPSI e inovação pública',
      text: 'Desafios públicos e contratação de soluções inovadoras.',
      target: { section: 'consulting', consultingTab: 'funding', anchor: 'cpsi-section' },
    },
    {
      code: 'A7',
      title: 'Inteligência artificial',
      text: 'Casos de uso, prototipagem rápida e governança de IA.',
      target: { section: 'consulting', consultingTab: 'diagnostic', anchor: 'digital-ai' },
    },
    {
      code: 'A8',
      title: 'Estruturação de projetos',
      text: 'Framework em 6 fases, do Discovery à avaliação de impacto.',
      target: { section: 'consulting', consultingTab: 'structuring' },
    },
  ] as AreaItem[],
  about: {
    narrative: [
      {
        phase: '2020 – 2022',
        title: 'Comunicação e produto digital',
        text: 'Comecei pela formação técnica em Multimídia (SENAI) e em Produção de Áudio e Vídeo. No SENAI-SP, como Web Designer, criei experiências web e conteúdo audiovisual para cursos de educação online.',
      },
      {
        phase: '2022 – 2024',
        title: 'Tecnologia e gestão de projetos',
        text: 'Na Escola de Educação Online do SENAI-SP, desenvolvi interfaces UX/UI em HTML, CSS, JavaScript e React.js e passei a gerir projetos com PMBOK, Agile, Scrum, Kanban e Asana. Coordenei o Inoovathon, primeiro evento de inovação da escola, com 110 colaboradores.',
      },
      {
        phase: '2024 – 2025',
        title: 'Inovação aberta e ecossistemas',
        text: 'Fui Interlocutor de Inovação Aberta do Estado de SP no Programa SAGA SENAI de Inovação, formei mentores em Design Thinking em diversas unidades e fui interlocutor responsável pelo Grand Prix Latam, com 1.229 competidores.',
      },
      {
        phase: '2025 – 2026',
        title: 'Gestão de área e articulação institucional',
        text: 'Como Gerente de Serviços em Tecnologia e Inovação no SENAI-RR, conduzi a reestruturação da área, a modernização de sistemas e a revisão de processos. Integrei o Comitê Estadual da Jornada Nacional de Inovação da Indústria (CNI), atuei como Embaixador da Lei do Bem junto à CNI e ao MCTI e me relacionei com as esferas municipal, estadual e federal.',
      },
      {
        phase: '2026 – atual',
        title: 'Negócios, mercado e funding',
        text: 'Na Baruk Tecnologia e Inovação, atuo em desenvolvimento de negócios e representação comercial de produtos e plataformas digitais, com apoio à captação de oportunidades em inovação aberta, editais e chamadas públicas (FAPESP, FINEP, PDI).',
      },
    ],
    vision:
      'Inovação só gera valor quando vira projeto bem estruturado, com problema claro, governança, recursos e indicadores. Meu trabalho é construir essa ponte entre a ideia, a organização que precisa executá-la e as fontes de recurso que podem viabilizá-la — seja em uma empresa, em uma instituição de educação e tecnologia ou no setor público.',
    interests: [
      'Financiamento à inovação',
      'Inovação pública e CPSI',
      'IA aplicada a processos',
      'Inovação aberta e ecossistemas',
      'Educação tecnológica',
      'Desenvolvimento industrial',
      'Políticas públicas de CT&I',
      'Desenvolvimento territorial',
    ],
    education: [
      { title: 'Pós-graduação em Gestão Pública', org: 'IFSC', period: '2025 – 2026' },
      {
        title: 'Pós-graduação em Metodologias Ágeis, Modelo de Startup e Gestão da Inovação',
        org: 'PUCPR',
        period: '2023 – 2024',
      },
      { title: 'Graduação em Administração', org: 'SEBRAE', period: 'Em andamento' },
      {
        title: 'Tecnólogo em Design Gráfico',
        org: 'Universidade Anhembi Morumbi (UAM)',
        period: '2022 – 2023',
      },
      { title: 'Técnico em Produção de Áudio e Vídeo', org: 'Formação Técnica', period: '2021 – 2022' },
      { title: 'Técnico em Multimídia', org: 'SENAI', period: '2020 – 2021' },
    ],
    certifications: [
      { title: 'Enterprise Design Thinking Practitioner', org: 'IBM', year: '2023' },
      { title: 'Fundamentals of Project Management', org: 'Google', year: '2023' },
      { title: 'Innovation Management', org: 'Certificação profissional', year: '2022' },
    ],
    recognitions: [
      { title: 'Prêmio de Reconhecimento Estadual', context: 'Programa Brasil Mais Produtivo', year: 'SENAI-RR' },
      { title: 'Mentor', context: 'NASA Space Apps Challenge', year: '2025' },
      { title: 'Facilitador', context: 'Climathon ADESAMPA', year: '2024' },
      { title: 'Local Winner', context: 'NASA Space Apps Challenge', year: '2023' },
      { title: '2º lugar', context: 'Hackathon ADESAMPA 50+', year: '2023' },
    ],
    competencies: [
      {
        group: 'Gestão de programas e portfólio',
        items: [
          'Múltiplos projetos simultâneos',
          'Valor de negócio',
          'Gestão de riscos',
          'Recursos e orçamentos',
          'PMO estratégico',
          'Governança',
        ],
      },
      {
        group: 'Estratégia e inovação',
        items: [
          'Planejamento estratégico e financeiro',
          'Inovação aberta',
          'Design Thinking',
          'UX/UI',
          'Facilitação',
          'Mentoria',
        ],
      },
      {
        group: 'Transformação e cultura digital',
        items: ['Gestão da mudança', 'Business agility', 'Letramento e capacitação digital'],
      },
      {
        group: 'Negócios e fomento',
        items: [
          'Desenvolvimento de negócios',
          'Planos de negócio',
          'Posicionamento',
          'Propostas comerciais',
          'Editais e chamadas públicas',
          'Lei do Bem',
        ],
      },
      {
        group: 'Articulação institucional',
        items: [
          'Alta liderança e comitês',
          'Esferas municipal, estadual e federal',
          'MDIC e MCTI',
          'Ecossistema de inovação',
          'Fornecedores e parceiros',
        ],
      },
    ],
    methodologies: [
      'Scrum',
      'Kanban',
      'SAFe',
      'PMBOK',
      'Metodologias híbridas',
      'Design Thinking',
      'Design Sprint',
    ],
    technologies: [
      'Jira',
      'MS Project',
      'Power BI',
      'Confluence',
      'Planner',
      'Asana',
      'Miro',
      'Figma',
      'Pacote Adobe',
      'Google Analytics',
      'HTML/CSS',
      'JavaScript',
      'React.js',
      'Bootstrap',
      'Claude Code',
      'Gemini',
    ],
    languages: [
      { name: 'Português', level: 'Nativo' },
      { name: 'Inglês', level: 'Avançado (leitura, escrita e conversação)' },
    ],
  },
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'baruk',
    org: 'Baruk Tecnologia e Inovação',
    role: 'Consultor de Desenvolvimento de Negócios & Representante Comercial',
    start: '2026-05',
    end: null,
    period: '05/2026 – atual',
    sector: 'Empresa de tecnologia',
    context:
      'Empresa com portfólio de produtos e plataformas digitais em fase de estruturação e expansão de mercados.',
    responsibilities: [
      'Desenvolvimento de negócios e representação comercial do portfólio de produtos e plataformas digitais.',
      'Planejamento e execução de estratégias comerciais, prospecção e desenvolvimento de oportunidades alinhadas aos objetivos da empresa.',
      'Articulação com clientes, parceiros, investidores, aceleradoras e demais agentes do ecossistema de inovação.',
      'Apoio à captação de oportunidades em programas de inovação aberta, editais, chamadas públicas e projetos cooperados (FAPESP, FINEP, PDI).',
      'Elaboração de planos de negócios, estratégias de posicionamento, propostas e materiais de apoio à comercialização.',
    ],
    projects: ['baruk-bizdev'],
    results: [],
    competencies: [
      'Desenvolvimento de negócios',
      'Prospecção estratégica',
      'Posicionamento',
      'Captação de recursos',
      'Articulação com ecossistema',
    ],
    methodologies: ['Plano de negócios', 'Planejamento comercial'],
    technologies: [],
  },
  {
    id: 'senai-rr',
    org: 'SENAI Roraima',
    role: 'Gerente de Serviços em Tecnologia e Inovação',
    start: '2025-08',
    end: '2026-04',
    period: '08/2025 – 04/2026',
    sector: 'Educação profissional, tecnologia e indústria',
    context:
      'Área de Tecnologia e Inovação com fragilidades operacionais, que exigia reorganização para estabilizar serviços.',
    responsibilities: [
      'Gestão estratégica e operacional da área de Tecnologia e Inovação: cronogramas, recursos e prioridades.',
      'Condução da reestruturação da área: reorganização de fluxos de trabalho, redefinição de processos e estabilização de serviços.',
      'Coordenação de iniciativas de modernização de sistemas e revisão de processos internos.',
      'Articulação e interlocução com as esferas municipal, estadual e federal, incluindo relacionamento institucional com MDIC e MCTI.',
    ],
    projects: ['reestruturacao-senai-rr', 'brasil-mais-produtivo', 'jni-lei-do-bem'],
    results: [
      'Área reestruturada, com fluxos reorganizados, processos redefinidos e serviços estabilizados.',
      'Reconhecimento por projetos de consultoria tecnológica no Programa Brasil Mais Produtivo.',
      'Membro do Comitê Estadual da Jornada Nacional de Inovação da Indústria (CNI).',
      'Embaixador da Lei do Bem junto à CNI e ao MCTI.',
    ],
    competencies: [
      'Gestão de área',
      'Reestruturação',
      'Governança',
      'Articulação institucional',
      'Inovação pública',
    ],
    methodologies: ['Revisão de processos', 'Gestão da mudança'],
    technologies: [],
  },
  {
    id: 'senai-sp-oi',
    org: 'SENAI São Paulo',
    role: 'Apoio Técnico Especialista em Inovação Aberta UX',
    start: '2024-08',
    end: '2025-08',
    period: '08/2024 – 08/2025',
    sector: 'Educação profissional e inovação',
    context:
      'Rede estadual de unidades do SENAI-SP no Programa SAGA SENAI de Inovação, com maratonas, hackathons e competições de inovação.',
    responsibilities: [
      'Interlocutor de Inovação Aberta do Estado de SP no Programa SAGA SENAI de Inovação.',
      'Formação de mentores em Design Thinking e Inovação em diversas unidades do estado, capacitando facilitadores para maratonas e hackathons.',
      'Mentoria técnica e estratégica em maratonas de inovação (EXPOMAFE – Desafio de Ideias).',
      'Interlocutor responsável pelo Grand Prix Latam.',
    ],
    projects: ['saga-senai', 'grand-prix-latam', 'formacao-mentores'],
    results: [
      'Grand Prix Latam com 1.229 competidores, uma das maiores edições do país em 2024.',
      'Mentores formados em Design Thinking e Inovação em diversas unidades do estado.',
    ],
    competencies: [
      'Inovação aberta',
      'Facilitação',
      'Mentoria',
      'Gestão de stakeholders',
      'Ecossistemas',
    ],
    methodologies: ['Design Thinking', 'Hackathons e maratonas de inovação'],
    technologies: [],
  },
  {
    id: 'senai-sp-online',
    org: 'SENAI São Paulo · Escola de Educação Online',
    role: 'Desenvolvedor Front-End / Gestão de Projetos',
    start: '2022-08',
    end: '2024-08',
    period: '08/2022 – 08/2024',
    sector: 'Educação a distância e tecnologia',
    context: 'Escola de educação online com sistemas internos e cursos EAD em produção contínua.',
    responsibilities: [
      'Gestão de projetos com PMBOK, Agile e Scrum no escopo diário, com Kanban e Asana.',
      'Desenvolvimento de interfaces UX/UI para sistemas internos e cursos EAD (HTML, CSS, JavaScript, React.js).',
      'Coordenação do Inoovathon, 1º evento de inovação da Escola Online SENAI.',
    ],
    projects: ['inoovathon', 'interfaces-ead'],
    results: [
      'Inoovathon com 110 colaboradores, tratando desafios de comunicação interna e otimizando fluxos.',
    ],
    competencies: [
      'Gestão de projetos',
      'Front-end',
      'UX/UI',
      'Coordenação de eventos de inovação',
    ],
    methodologies: ['PMBOK', 'Agile', 'Scrum', 'Kanban'],
    technologies: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Asana'],
  },
  {
    id: 'senai-sp-web',
    org: 'SENAI São Paulo',
    role: 'Web Designer',
    start: '2021-11',
    end: '2022-07',
    period: '11/2021 – 07/2022',
    sector: 'Educação a distância',
    context: 'Produção de cursos de educação online.',
    responsibilities: [
      'Criação de experiências web para cursos de educação online (HTML, CSS, JavaScript, Bootstrap).',
      'Produção de conteúdo audiovisual para a plataforma EAD.',
    ],
    projects: ['interfaces-ead'],
    results: [],
    competencies: ['Web design', 'Produção audiovisual', 'Design instrucional digital'],
    methodologies: [],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
  },
];

export const PROJECT_CATEGORIES = [
  'Open Innovation',
  'Project Management',
  'Innovation Ecosystems',
  'Innovation Management',
  'Digital Transformation',
  'Public Innovation',
  'Funding & Project Structuring',
  'Business Development',
  'Industrial Innovation',
  'Education & Technology',
  'AI & Technology',
  'Design & Digital Experiences',
];

export const PROJECTS: ProjectCase[] = [
  {
    id: 'saga-senai',
    code: 'C-01',
    title: 'Interlocução de Inovação Aberta no Programa SAGA SENAI',
    categories: ['Open Innovation', 'Innovation Ecosystems', 'Education & Technology'],
    featured: true,
    org: 'SENAI-SP',
    period: '2024 – 2025',
    summary:
      'Ponto focal de inovação aberta do estado de São Paulo no Programa SAGA SENAI de Inovação, conectando unidades, mentores e competições.',
    context:
      'O Programa SAGA SENAI de Inovação envolve diversas unidades do SENAI-SP e etapas de competição e maratonas que dependem de coordenação entre equipes, mentores e organizadores.',
    challenge:
      'Manter alinhamento e qualidade de execução entre muitas unidades e participantes, com um único canal de interlocução pelo estado.',
    problem:
      'Como garantir que unidades distribuídas pelo estado operem as iniciativas de inovação aberta do programa com o mesmo padrão de orientação e acompanhamento?',
    objectives: [
      'Centralizar a interlocução estadual do programa',
      'Apoiar unidades na execução de maratonas e desafios',
      'Fortalecer a rede de mentores e facilitadores',
    ],
    approach:
      'Atuação como ponto único de contato entre o programa e as unidades, combinada com a formação de mentores e a mentoria direta em maratonas.',
    methodology: ['Inovação aberta', 'Design Thinking', 'Maratonas e hackathons'],
    stakeholders: [
      'Unidades SENAI-SP',
      'Mentores e facilitadores',
      'Estudantes competidores',
      'Coordenação do programa',
    ],
    role: 'Interlocutor de Inovação Aberta do Estado de SP.',
    deliverables: ['Interlocução estadual do programa', 'Formação de mentores', 'Mentoria em maratonas'],
    outcomes: [
      'Condução do Grand Prix Latam com 1.229 competidores (ver C-02)',
      'Mentores formados em diversas unidades (ver C-08)',
    ],
    metrics: [{ value: '1.229', label: 'competidores no Grand Prix Latam' }],
    lessons: '',
    related: ['grand-prix-latam', 'formacao-mentores'],
    sources: ['CV · SENAI-SP 08/2024–08/2025'],
    link: null,
  },
  {
    id: 'grand-prix-latam',
    code: 'C-02',
    title: 'Grand Prix Latam 2024',
    categories: ['Innovation Ecosystems', 'Open Innovation', 'Project Management'],
    featured: true,
    org: 'SENAI-SP',
    period: '2024',
    summary:
      'Interlocutor responsável por uma das maiores edições do país em 2024, com 1.229 competidores.',
    context:
      'Competição de inovação de grande escala dentro do Programa SAGA SENAI, com participação de equipes de diversas unidades.',
    challenge:
      'Coordenar a participação de um grande volume de competidores e equipes, mantendo comunicação clara e cronograma.',
    problem:
      'Como operar uma competição de inovação com mais de mil participantes sem perder alinhamento entre organização, unidades e equipes?',
    objectives: [
      'Garantir a interlocução entre organização e participantes',
      'Apoiar a execução da competição no estado',
    ],
    approach:
      'Interlocução centralizada, apoio às unidades e articulação com a rede de mentores formada no programa.',
    methodology: ['Gestão de eventos de inovação', 'Gestão de stakeholders'],
    stakeholders: ['Competidores', 'Unidades SENAI', 'Mentores', 'Organização do programa'],
    role: 'Interlocutor responsável pelo Grand Prix Latam.',
    deliverables: ['Interlocução da competição', 'Apoio operacional às unidades'],
    outcomes: ['Edição com 1.229 competidores, uma das maiores do país em 2024'],
    metrics: [{ value: '1.229', label: 'competidores' }],
    lessons: '',
    related: ['saga-senai', 'formacao-mentores'],
    sources: ['CV · SENAI-SP 08/2024–08/2025'],
    link: null,
  },
  {
    id: 'inoovathon',
    code: 'C-03',
    title: 'Inoovathon · 1º evento de inovação da Escola Online SENAI',
    categories: ['Innovation Management', 'Project Management', 'Education & Technology'],
    featured: true,
    org: 'SENAI-SP · Escola de Educação Online',
    period: '2022 – 2024',
    summary:
      'Coordenação do primeiro evento interno de inovação da escola, com 110 colaboradores dedicados a desafios de comunicação interna e fluxos de trabalho.',
    context:
      'A escola não tinha um evento interno de inovação. Desafios de comunicação interna e de fluxo de trabalho afetavam o dia a dia das equipes.',
    challenge:
      'Engajar colaboradores de diferentes áreas em um formato de inovação, pela primeira vez, com foco em problemas reais da própria escola.',
    problem:
      'Como transformar dores de comunicação interna e de fluxo em soluções propostas pelos próprios colaboradores?',
    objectives: [
      'Criar o primeiro evento de inovação da escola',
      'Mobilizar colaboradores de diferentes áreas',
      'Gerar soluções para comunicação interna e fluxos',
    ],
    approach:
      'Formato de maratona de inovação com desafios definidos a partir de dores internas e trabalho em equipes multidisciplinares.',
    methodology: ['Design Sprint', 'Design Thinking', 'Gestão de projetos'],
    stakeholders: ['Colaboradores da escola', 'Lideranças', 'Equipes de comunicação e operação'],
    role: 'Coordenação do evento.',
    deliverables: [
      'Concepção e coordenação do evento',
      'Desafios de comunicação interna',
      'Soluções propostas pelas equipes',
    ],
    outcomes: [
      '110 colaboradores mobilizados',
      'Desafios de comunicação interna tratados e fluxos otimizados',
    ],
    metrics: [
      { value: '110', label: 'colaboradores' },
      { value: '1º', label: 'evento de inovação da escola' },
    ],
    lessons: '',
    related: ['interfaces-ead', 'formacao-mentores'],
    sources: ['CV · SENAI-SP 08/2022–08/2024', 'Formato Design Sprint: portfólio anterior'],
    link: null,
  },
  {
    id: 'reestruturacao-senai-rr',
    code: 'C-04',
    title: 'Reestruturação da área de Tecnologia e Inovação',
    categories: ['Project Management', 'Digital Transformation', 'Innovation Management'],
    featured: true,
    org: 'SENAI-RR',
    period: '2025 – 2026',
    summary:
      'Reorganização de uma área com fragilidades operacionais: fluxos, processos, sistemas e estabilização de serviços.',
    context:
      'A área de Tecnologia e Inovação apresentava fragilidades operacionais que afetavam cronogramas, recursos e a entrega de serviços.',
    challenge:
      'Estabilizar a operação enquanto a área seguia entregando serviços e participando de programas nacionais.',
    problem:
      'Como reorganizar fluxos e processos de uma área em operação sem interromper serviços em andamento?',
    objectives: [
      'Reorganizar fluxos de trabalho',
      'Redefinir processos',
      'Estabilizar serviços',
      'Modernizar sistemas',
    ],
    approach:
      'Gestão estratégica e operacional com revisão de processos internos, priorização e coordenação de iniciativas de modernização de sistemas.',
    methodology: ['Revisão de processos', 'Gestão da mudança', 'Gestão de portfólio'],
    stakeholders: ['Equipe da área', 'Direção regional', 'Indústrias atendidas'],
    role: 'Gerente de Serviços em Tecnologia e Inovação, responsável por cronogramas, recursos e prioridades.',
    deliverables: [
      'Novos fluxos de trabalho',
      'Processos redefinidos',
      'Iniciativas de modernização de sistemas',
    ],
    outcomes: ['Fluxos reorganizados, processos redefinidos e serviços estabilizados'],
    metrics: [],
    lessons: '',
    related: ['brasil-mais-produtivo', 'jni-lei-do-bem'],
    sources: ['CV · SENAI-RR 08/2025–04/2026'],
    link: null,
  },
  {
    id: 'brasil-mais-produtivo',
    code: 'C-05',
    title: 'Consultoria tecnológica no Programa Brasil Mais Produtivo',
    categories: ['Industrial Innovation', 'Digital Transformation', 'Public Innovation'],
    featured: true,
    org: 'SENAI-RR',
    period: '2025 – 2026',
    summary:
      'Projetos de consultoria tecnológica no âmbito do Brasil Mais Produtivo, com reconhecimento estadual.',
    context:
      'O Brasil Mais Produtivo é um programa federal voltado à produtividade e à transformação digital de empresas industriais, com execução por instituições como o SENAI.',
    challenge:
      'Entregar consultoria tecnológica com qualidade e prazo para empresas industriais dentro das regras do programa.',
    problem:
      'Como converter as diretrizes de um programa nacional em atendimentos efetivos para a indústria local?',
    objectives: [
      'Executar projetos de consultoria tecnológica do programa',
      'Apoiar empresas industriais em produtividade e digitalização',
    ],
    approach:
      'Gestão dos projetos de consultoria dentro da área de Tecnologia e Inovação, com acompanhamento de cronogramas e recursos.',
    methodology: ['Consultoria tecnológica', 'Gestão de projetos'],
    stakeholders: ['Empresas industriais', 'SENAI', 'Gestores do programa'],
    role: 'Gestão da área responsável pelos projetos.',
    deliverables: ['Projetos de consultoria tecnológica'],
    outcomes: ['Prêmio de Reconhecimento Estadual Brasil Mais Produtivo'],
    metrics: [],
    lessons: '',
    related: ['reestruturacao-senai-rr', 'jni-lei-do-bem'],
    sources: ['CV · SENAI-RR; Certificações & Conquistas'],
    link: null,
  },
  {
    id: 'jni-lei-do-bem',
    code: 'C-06',
    title: 'Jornada Nacional de Inovação da Indústria e Lei do Bem',
    categories: ['Public Innovation', 'Funding & Project Structuring', 'Industrial Innovation'],
    featured: false,
    org: 'SENAI-RR · CNI · MCTI',
    period: '2025 – 2026',
    summary:
      'Membro do Comitê Estadual da Jornada Nacional de Inovação da Indústria (CNI) e Embaixador da Lei do Bem junto à CNI e ao MCTI.',
    context:
      'Iniciativas nacionais que buscam ampliar a inovação na indústria e o uso de incentivos fiscais à pesquisa e desenvolvimento.',
    challenge: 'Levar instrumentos nacionais de inovação e incentivo para o contexto industrial do estado.',
    problem:
      'Como aproximar empresas de instrumentos como a Lei do Bem, que dependem de conhecimento técnico e de regras de elegibilidade?',
    objectives: [
      'Representar o estado no comitê da Jornada',
      'Disseminar a Lei do Bem junto ao setor produtivo',
    ],
    approach:
      'Participação em comitê, articulação institucional e interlocução com as esferas municipal, estadual e federal, incluindo MDIC e MCTI.',
    methodology: ['Articulação institucional', 'Disseminação de instrumentos de fomento'],
    stakeholders: ['CNI', 'MCTI', 'MDIC', 'Indústrias', 'Governo estadual e municipal'],
    role: 'Membro do Comitê Estadual e Embaixador da Lei do Bem.',
    deliverables: ['Participação no Comitê Estadual', 'Ações de disseminação da Lei do Bem'],
    outcomes: ['Relacionamento institucional nas três esferas de governo'],
    metrics: [{ value: '3', label: 'esferas de governo' }],
    lessons: '',
    related: ['brasil-mais-produtivo', 'baruk-bizdev'],
    sources: ['CV · SENAI-RR 08/2025–04/2026'],
    link: null,
  },
  {
    id: 'baruk-bizdev',
    code: 'C-07',
    title: 'Desenvolvimento de negócios e captação para plataformas digitais',
    categories: ['Business Development', 'Funding & Project Structuring', 'Open Innovation'],
    featured: true,
    org: 'Baruk Tecnologia e Inovação',
    period: '2026 – atual',
    summary:
      'Estruturação e expansão de mercados para produtos digitais, com apoio à captação em editais, chamadas públicas e programas de inovação aberta.',
    context: 'Empresa de tecnologia com portfólio de produtos e plataformas digitais em expansão de mercado.',
    challenge:
      'Abrir mercado e, ao mesmo tempo, identificar fontes de fomento compatíveis com o portfólio.',
    problem:
      'Como combinar prospecção comercial e captação de recursos não reembolsáveis em uma estratégia única de crescimento?',
    objectives: [
      'Estruturar estratégia comercial',
      'Desenvolver oportunidades e parcerias',
      'Mapear oportunidades em FAPESP, FINEP e PDI',
    ],
    approach:
      'Planejamento comercial, prospecção, articulação com o ecossistema e apoio à preparação de propostas para editais e chamadas.',
    methodology: ['Plano de negócios', 'Inteligência de mercado', 'Mapeamento de editais'],
    stakeholders: ['Clientes', 'Parceiros', 'Investidores', 'Aceleradoras', 'Agências de fomento'],
    role: 'Consultor de Desenvolvimento de Negócios e Representante Comercial.',
    deliverables: [
      'Planos de negócios',
      'Estratégias de posicionamento',
      'Propostas e materiais comerciais',
      'Mapeamento de oportunidades de fomento',
    ],
    outcomes: ['Experiência em andamento. Resultados serão documentados quando puderem ser divulgados.'],
    metrics: [],
    lessons: '',
    related: ['jni-lei-do-bem'],
    sources: ['CV · Baruk 05/2026–atual'],
    link: null,
  },
  {
    id: 'formacao-mentores',
    code: 'C-08',
    title: 'Formação de mentores em Design Thinking e Inovação',
    categories: ['Education & Technology', 'Innovation Management', 'Innovation Ecosystems'],
    featured: false,
    org: 'SENAI-SP',
    period: '2024 – 2025',
    summary:
      'Capacitação de facilitadores em diversas unidades do estado para conduzir maratonas e hackathons.',
    context: 'Maratonas e hackathons do programa dependem de mentores preparados em cada unidade.',
    challenge: 'Escalar a capacidade de facilitação para muitas unidades com um padrão comum.',
    problem: 'Como formar facilitadores locais capazes de conduzir desafios de inovação com autonomia?',
    objectives: [
      'Formar mentores em Design Thinking e Inovação',
      'Preparar facilitadores para maratonas e hackathons',
    ],
    approach:
      'Formação aplicada em Design Thinking seguida de atuação em maratonas, como o Desafio de Ideias da EXPOMAFE.',
    methodology: ['Design Thinking', 'Facilitação', 'Mentoria'],
    stakeholders: ['Docentes e técnicos das unidades', 'Estudantes', 'Coordenação do programa'],
    role: 'Condução da formação e mentoria técnica e estratégica.',
    deliverables: ['Formações em unidades do estado', 'Mentoria no Desafio de Ideias (EXPOMAFE)'],
    outcomes: ['Facilitadores capacitados em diversas unidades do estado'],
    metrics: [],
    lessons: '',
    related: ['saga-senai', 'grand-prix-latam'],
    sources: ['CV · SENAI-SP 08/2024–08/2025'],
    link: null,
  },
  {
    id: 'interfaces-ead',
    code: 'C-09',
    title: 'Interfaces UX/UI para educação online e sistemas internos',
    categories: ['Design & Digital Experiences', 'Education & Technology', 'AI & Technology'],
    featured: false,
    org: 'SENAI-SP',
    period: '2021 – 2024',
    summary:
      'Experiências web para cursos EAD e interfaces de sistemas internos, de HTML/CSS/Bootstrap a React.js.',
    context:
      'Cursos de educação online e sistemas internos precisavam de interfaces e conteúdos digitais em produção contínua.',
    challenge: 'Produzir interfaces consistentes e utilizáveis em ritmo de produção de cursos.',
    problem: 'Como entregar experiências digitais de aprendizagem com qualidade de interface e prazo?',
    objectives: [
      'Criar experiências web para cursos',
      'Desenvolver interfaces de sistemas internos',
      'Produzir conteúdo audiovisual para EAD',
    ],
    approach: 'Design e desenvolvimento front-end com gestão do trabalho em Kanban e Asana.',
    methodology: ['UX/UI', 'Kanban', 'Scrum'],
    stakeholders: ['Alunos EAD', 'Equipes pedagógicas', 'Usuários internos'],
    role: 'Web Designer e, depois, Desenvolvedor Front-End com gestão de projetos.',
    deliverables: [
      'Experiências web de cursos',
      'Interfaces de sistemas internos',
      'Conteúdo audiovisual',
    ],
    outcomes: ['Evolução de web design para desenvolvimento front-end e gestão de projetos'],
    metrics: [],
    lessons: '',
    related: ['inoovathon'],
    sources: ['CV · SENAI-SP 11/2021–08/2024'],
    link: null,
  },
  {
    id: 'nasa-space-apps',
    code: 'C-10',
    title: 'NASA Space Apps Challenge',
    categories: ['Innovation Ecosystems', 'AI & Technology'],
    featured: false,
    org: 'NASA Space Apps (etapa local)',
    period: '2023 e 2025',
    summary: 'Local Winner em 2023 como competidor e mentor de equipes em 2025.',
    context:
      'Hackathon internacional com etapas locais, em que equipes desenvolvem soluções para desafios propostos.',
    challenge:
      'Desenvolver e apresentar uma solução em tempo reduzido e, depois, orientar outras equipes no mesmo formato.',
    problem: 'Como transformar um desafio aberto em proposta viável em poucas horas?',
    objectives: ['Competir na etapa local (2023)', 'Mentorar equipes (2025)'],
    approach: 'Participação em equipe como competidor e, depois, mentoria.',
    methodology: ['Hackathon', 'Mentoria'],
    stakeholders: ['Equipes competidoras', 'Organização local'],
    role: 'Competidor (2023) e mentor (2025).',
    deliverables: ['Solução apresentada na etapa local', 'Mentoria de equipes'],
    outcomes: ['Local Winner 2023', 'Mentor em 2025'],
    metrics: [],
    lessons: '',
    related: ['adesampa'],
    sources: ['CV · Certificações & Conquistas'],
    link: null,
  },
  {
    id: 'adesampa',
    code: 'C-11',
    title: 'Hackathon ADESAMPA 50+ e Climathon',
    categories: ['Public Innovation', 'Innovation Ecosystems'],
    featured: false,
    org: 'ADESAMPA',
    period: '2023 – 2024',
    summary:
      '2º lugar no Hackathon ADESAMPA 50+ (2023) e facilitador do Climathon ADESAMPA (2024).',
    context:
      'Desafios de inovação promovidos pela agência de desenvolvimento da cidade de São Paulo.',
    challenge: 'Propor soluções para públicos e temas de interesse público em formato de maratona.',
    problem: 'Como gerar soluções aplicáveis a desafios urbanos e sociais em formato de hackathon?',
    objectives: ['Competir no Hackathon 50+', 'Facilitar equipes no Climathon'],
    approach: 'Participação como competidor e, no ano seguinte, como facilitador.',
    methodology: ['Hackathon', 'Facilitação', 'Design Thinking'],
    stakeholders: ['ADESAMPA', 'Equipes participantes'],
    role: 'Competidor (2023) e facilitador (2024).',
    deliverables: ['Solução apresentada no Hackathon 50+', 'Facilitação no Climathon'],
    outcomes: ['2º lugar no Hackathon ADESAMPA 50+'],
    metrics: [],
    lessons: '',
    related: ['nasa-space-apps'],
    sources: ['CV · Certificações & Conquistas'],
    link: null,
  },
  {
    id: 'centro-cultural-veras',
    code: 'C-12',
    title: 'Website do Centro Cultural Veras',
    categories: ['Design & Digital Experiences'],
    featured: false,
    org: 'Projeto freelance',
    period: '2021',
    summary:
      'Desenvolvimento front-end do site do centro cultural, da ideação e prototipagem à implantação.',
    context: 'Centro cultural que precisava de presença digital própria.',
    challenge: 'Levar o projeto da ideia à publicação.',
    problem: 'Como apresentar a programação e a identidade do centro cultural em um site próprio?',
    objectives: ['Criar o site institucional'],
    approach: 'Ideação, prototipagem e desenvolvimento front-end até a implantação.',
    methodology: ['UX/UI', 'Prototipagem'],
    stakeholders: ['Centro Cultural Veras'],
    role: 'Web designer e desenvolvedor front-end.',
    deliverables: ['Website publicado'],
    outcomes: ['Site no ar'],
    metrics: [],
    lessons: '',
    related: ['interfaces-ead'],
    sources: ['Portfólio anterior (não consta no CV atual)'],
    link: 'https://centroculturalveras.org/',
  },
];

export const SERVICES_DISCLAIMER =
  'Os serviços apoiam análise, estruturação e execução. Aprovação em editais, captação e resultados dependem de regras dos financiadores, da avaliação de terceiros e de fatores fora do controle da consultoria.';

export const SERVICES: ServiceOffering[] = [
  {
    id: 'innovation-diagnostic',
    n: 'S01',
    title: 'Diagnóstico de Inovação',
    pillar: 'var(--p1)',
    pillarGroup: 'strategy-open',
    short: 'Leitura estruturada de maturidade em 11 dimensões e gaps prioritários.',
    problem:
      'A organização quer inovar, mas não tem visibilidade clara sobre gargalos de cultura, processos, governança, dados e capacidade de execução.',
    audience: ['Indústrias e médias empresas', 'Instituições de ensino e tecnologia', 'Novas áreas de inovação'],
    objective: 'Estabelecer linha de base objetiva da maturidade em inovação e priorizar ações de maior retorno.',
    approach: 'Aplicação do radar de 11 dimensões, entrevistas com lideranças e análise de portfólio atual.',
    steps: ['Imersão', 'Entrevistas', 'Avaliação 11 dimensões', 'Análise de gaps', 'Recomendações'],
    deliverables: ['Radar de maturidade', 'Relatório de gaps prioritários', 'Plano de ações de curto prazo'],
    benefits: ['Visão compartilhada pela liderança', 'Foco onde realmente há gargalo', 'Base empírica para a estratégia'],
    methodTarget: { section: 'consulting', consultingTab: 'diagnostic', anchor: 'diagnostic-radar' },
  },
  {
    id: 'innovation-strategy',
    n: 'S02',
    title: 'Estratégia de Inovação',
    pillar: 'var(--p1)',
    pillarGroup: 'strategy-open',
    short: 'Tese, horizontes, matriz de priorização, roadmap e governança.',
    problem:
      'Iniciativas de inovação dispersas, desconectadas da estratégia do negócio e sem critérios transparentes de decisão.',
    audience: ['Diretorias e comitês executivos', 'Gestores de inovação e P&D', 'Empresas em expansão'],
    objective: 'Dar foco, critério de decisão e sequência executável às iniciativas estratégicas.',
    approach: 'Oficinas estratégicas, definição de horizontes de inovação e desenho de governança leve.',
    steps: ['Cenário', 'Oportunidades', 'Tese de inovação', 'Priorização', 'Roadmap', 'Governança'],
    deliverables: ['Roadmap estratégico', 'Matriz de priorização', 'Modelo de governança', 'Painel de indicadores'],
    benefits: ['Prioridades explícitas', 'Rito decisório previsível', 'Coerência entre estratégia e orçamento'],
    methodTarget: { section: 'consulting', consultingTab: 'diagnostic', anchor: 'strategy-roadmap' },
  },
  {
    id: 'open-innovation',
    n: 'S03',
    title: 'Inovação Aberta',
    pillar: 'var(--p1)',
    pillarGroup: 'strategy-open',
    short: 'Desafios, scouting de startups e ICTs, PoCs e programas de conexão.',
    problem:
      'Dificuldade para transformar dores internas em desafios claros, selecionar parceiros externos e testar soluções com segurança.',
    audience: ['Indústrias', 'Empresas de serviços', 'Hubs e programas de ecossistema'],
    objective: 'Estruturar um ciclo completo de inovação aberta, do recorte do desafio à validação em escala.',
    approach: 'Fluxo Challenge → Scouting → Selection → Matchmaking → PoC → Validation → Scale.',
    steps: ['Challenge', 'Scouting', 'Selection', 'Matchmaking', 'PoC', 'Validation', 'Scale'],
    deliverables: ['Declaração de desafios', 'Mapa de startups e ICTs', 'Critérios de seleção', 'Plano de PoC'],
    benefits: ['Acesso organizado a soluções externas', 'PoCs com métricas claras', 'Rede qualificada de parceiros'],
    methodTarget: { section: 'consulting', consultingTab: 'diagnostic', anchor: 'open-innovation' },
  },
  {
    id: 'digital-transformation',
    n: 'S04',
    title: 'Transformação Digital',
    pillar: 'var(--p4)',
    pillarGroup: 'digital-ai',
    short: 'Mapeamento de processos, UX/UI de produtos digitais e digitalização orientada a valor.',
    problem:
      'Processos manuais, ferramentas desconectadas e iniciativas digitais sem adoção real pelos usuários.',
    audience: ['Operações e áreas corporativas', 'Instituições educacionais', 'Equipes de produto digital'],
    objective: 'Redesenhar fluxos e experiências digitais priorizando usabilidade, viabilidade e adoção.',
    approach: 'Mapeamento de jornada e processos, prototipagem UX/UI, validação rápida e gestão da mudança.',
    steps: ['Diagnóstico digital', 'Jornada & processos', 'Arquitetura & UX/UI', 'Prototipagem', 'Implantação'],
    deliverables: ['Mapa de processos', 'Protótipos UX/UI', 'Roadmap de digitalização', 'Plano de adoção'],
    benefits: ['Menos retrabalho operacional', 'Interfaces centradas no usuário', 'Investimento validado antes da escala'],
    methodTarget: { section: 'uxui' },
  },
  {
    id: 'digital-ai',
    n: 'S05',
    title: 'Inteligência Artificial Aplicada',
    pillar: 'var(--p4)',
    pillarGroup: 'digital-ai',
    short: 'Priorização de casos de uso, automação, protótipos e governança de IA.',
    problem:
      'Pressão para adotar IA sem clareza sobre onde há ganho real, prontidão de dados ou regras de uso seguro.',
    audience: ['Lideranças de negócio e TI', 'Equipes de atendimento e operação', 'Educação corporativa'],
    objective: 'Identificar casos de uso viáveis, prototipar rápido e estruturar diretrizes responsáveis de uso.',
    approach: 'Problema antes da ferramenta: viabilidade de dados, provas de conceito enxutas e capacitação.',
    steps: ['Mapeamento de dores', 'Avaliação de dados', 'Priorização de casos', 'Protótipo/PoC', 'Governança'],
    deliverables: ['Backlog de casos de uso de IA', 'Protótipos funcionais', 'Diretrizes de governança', 'Trilha de capacitação'],
    benefits: ['Foco em retorno mensurável', 'Redução de risco técnico e ético', 'Equipes preparadas para operar'],
    methodTarget: { section: 'consulting', consultingTab: 'diagnostic', anchor: 'digital-ai' },
  },
  {
    id: 'project-structuring',
    n: 'S06',
    title: 'Estruturação de Projetos',
    pillar: 'var(--p2)',
    pillarGroup: 'projects-business',
    short: 'Escopo, plano de trabalho, EAP, cronograma, orçamento, riscos e indicadores.',
    problem:
      'Boas ideias e demandas tecnológicas que travam por falta de projeto tecnicamente defensável para diretoria ou financiador.',
    audience: ['Empresas com projetos de P&D', 'ICTs e universidades', 'Instituições do Sistema S'],
    objective: 'Transformar desafios em projetos estruturados, viáveis, financiáveis e prontos para execução.',
    approach: 'Framework proprietário de 6 fases, do Discovery à avaliação de impacto.',
    steps: ['Discovery', 'Alinhamento', 'Desenho & EAP', 'Orçamento & Riscos', 'Funding', 'Impacto'],
    deliverables: ['Problem statement', 'Termo de abertura', 'EAP/WBS', 'Cronograma', 'Orçamento', 'Matriz de riscos'],
    benefits: ['Projeto defensável e comparável', 'Riscos mitigados antes do início', 'Pronto para editais e comitês'],
    methodTarget: { section: 'consulting', consultingTab: 'structuring' },
  },
  {
    id: 'portfolio-management',
    n: 'S07',
    title: 'Gestão de Portfólio & PMO',
    pillar: 'var(--p2)',
    pillarGroup: 'projects-business',
    short: 'Governança de portfólio, ritos ágeis e híbridos (Scrum, Kanban, PMBOK) e monitoramento.',
    problem:
      'Múltiplos projetos paralelos sem visibilidade de progresso, gargalos, consumo orçamentário ou alinhamento de stakeholders.',
    audience: ['PMOs e gerências de projetos', 'Áreas de inovação e tecnologia', 'Programas multiunidade'],
    objective: 'Implantar governança clara de portfólio, visibilidade executiva e cadência consistente de entregas.',
    approach: 'Combinação pragmática de Scrum, Kanban e PMBOK com painéis de marcos, riscos e orçamento.',
    steps: ['Inventário do portfólio', 'Critérios de priorização', 'Ritos e cadência', 'Painel de KPIs', 'Monitoramento'],
    deliverables: ['Modelo de PMO', 'Painel de portfólio e marcos', 'Matriz de riscos e stakeholders', 'Ritos de governança'],
    benefits: ['Previsibilidade de entregas', 'Alocação inteligente de recursos', 'Decisão rápida sobre desvios'],
    methodTarget: { section: 'lab', labTab: 'pmo' },
  },
  {
    id: 'business-development',
    n: 'S08',
    title: 'Desenvolvimento de Negócios',
    pillar: 'var(--p2)',
    pillarGroup: 'projects-business',
    short: 'Estruturação de oferta, prospecção consultiva, parcerias e articulação de ecossistema.',
    problem:
      'Soluções tecnológicas prontas que precisam estruturar posicionamento comercial, pipeline de clientes e parcerias estratégicas.',
    audience: ['Empresas de tecnologia', 'Startups B2B', 'Unidades de negócio e ICTs'],
    objective: 'Converter capacidades técnicas em oportunidades comerciais concretas e parcerias sustentáveis.',
    approach: 'Proposta de valor consultiva, mapeamento de contas estratégicas e articulação com investidores e parceiros.',
    steps: ['Proposta de valor', 'Mapeamento de contas', 'Abordagem consultiva', 'Parcerias', 'Acompanhamento'],
    deliverables: ['Narrativa comercial', 'Pipeline de oportunidades', 'Plano de parcerias', 'Materiais de apresentação'],
    benefits: ['Crescimento comercial estruturado', 'Acesso qualificado a decisores', 'Alianças de longo prazo'],
    methodTarget: { section: 'consulting', consultingTab: 'diagnostic', anchor: 'business' },
  },
  {
    id: 'market-intelligence',
    n: 'S09',
    title: 'Inteligência de Mercado',
    pillar: 'var(--p2)',
    pillarGroup: 'projects-business',
    short: 'Análise setorial, benchmarking competitivo, mapeamento de stakeholders e oportunidades.',
    problem:
      'Decisões de produto, expansão ou investimento tomadas sem leitura estruturada de concorrência, demanda e tendências.',
    audience: ['Empresas de tecnologia', 'Indústrias', 'Órgãos públicos preparando compras de inovação'],
    objective: 'Subsidiar decisões estratégicas e comerciais com mapeamento estruturado de mercado e ecossistema.',
    approach: 'Pesquisa secundária e exploratória, benchmarking comparativo e síntese acionável para diretoria.',
    steps: ['Escopo de pesquisa', 'Market map', 'Benchmarking', 'Stakeholders', 'Síntese estratégica'],
    deliverables: ['Market Map', 'Estudo de benchmarking', 'Matriz de stakeholders', 'Relatório de oportunidades'],
    benefits: ['Decisões embasadas em dados', 'Posicionamento diferenciado', 'Identificação precoce de oportunidades'],
    methodTarget: { section: 'consulting', consultingTab: 'diagnostic', anchor: 'business' },
  },
  {
    id: 'funding-strategy',
    n: 'S10',
    title: 'Captação de Recursos & Fomento',
    pillar: 'var(--p3)',
    pillarGroup: 'funding-public',
    short: 'FINEP, BNDES, EMBRAPII, FAPESP, CNPq, Lei do Bem, subvenção e crédito à inovação.',
    problem:
      'Desconhecimento dos instrumentos aderentes ao perfil do projeto, perda de prazos ou propostas desalinhadas às regras do edital.',
    audience: ['Empresas inovadoras', 'Startups', 'ICTs e Sistema S'],
    objective: 'Organizar a captação como pipeline contínuo e elevar a aderência técnica de propostas de fomento.',
    approach: 'Mapeamento de fontes, análise de elegibilidade regra a regra, estruturação FINEP em 7 blocos e gestão de pipeline.',
    steps: ['Mapeamento', 'Elegibilidade', 'Aderência', 'Redação técnica', 'Submissão', 'Prestação de contas'],
    deliverables: ['Mapa de instrumentos', 'Análise de elegibilidade', 'Pipeline de funding', 'Proposta técnica estruturada'],
    benefits: ['Menos esforço em editais sem fit', 'Calendário previsível de chamadas', 'Propostas mais competitivas'],
    methodTarget: { section: 'consulting', consultingTab: 'funding' },
  },
  {
    id: 'public-innovation',
    n: 'S11',
    title: 'Inovação Pública',
    pillar: 'var(--p3)',
    pillarGroup: 'funding-public',
    short: 'Articulação interinstitucional, programas de inovação governamental e modernização de serviços.',
    problem:
      'Desafios complexos no setor público que exigem coordenação entre múltiplas esferas, ICTs e parceiros do ecossistema.',
    audience: ['Prefeituras e secretarias', 'Governos estaduais e federais', 'Agências de desenvolvimento'],
    objective: 'Desenhar e operacionalizar programas de inovação pública com foco em serviço ao cidadão e governança.',
    approach: 'Diagnóstico de serviço público, articulação entre esferas (municipal, estadual e federal) e desenho de parcerias.',
    steps: ['Diagnóstico do serviço', 'Articulação institucional', 'Desenho do programa', 'Piloto', 'Avaliação'],
    deliverables: ['Diagnóstico de desafios públicos', 'Arranjo de parcerias', 'Plano operacional', 'Indicadores de impacto'],
    benefits: ['Alinhamento entre atores públicos e privados', 'Serviços mais centrados no cidadão', 'Execução com rastreabilidade'],
    methodTarget: { section: 'consulting', consultingTab: 'funding', anchor: 'cpsi-section' },
  },
  {
    id: 'cpsi-advisory',
    n: 'S12',
    title: 'CPSI — Soluções Inovadoras',
    pillar: 'var(--p3)',
    pillarGroup: 'funding-public',
    short: 'Estruturação técnica do Contrato Público de Solução Inovadora (LC 182/2021).',
    problem:
      'Órgãos públicos precisam contratar testes de soluções inovadoras sem saber como descrever o problema sem direcionar a tecnologia.',
    audience: ['Órgãos públicos', 'Empresas estatais e autarquias', 'Startups interessadas em GovTech'],
    objective: 'Apoiar tecnicamente o ciclo de 7 estágios do CPSI — do Problem Discovery à avaliação para escala.',
    approach: 'Metodologia alinhada à LC 182/2021 e Lei 14.133/2021, sempre integrada à validação jurídica do órgão.',
    steps: ['Problem Discovery', 'Challenge Design', 'Market Intelligence', 'Edital/Termo', 'Seleção', 'Teste', 'Escala'],
    deliverables: ['Ficha do problema público', 'Declaração do desafio', 'Estudo de mercado', 'Critérios de julgamento', 'Plano de teste'],
    benefits: ['Compra orientada ao problema real', 'Segurança metodológica para testar', 'Critérios objetivos para fornecimento'],
    methodTarget: { section: 'consulting', consultingTab: 'funding', anchor: 'cpsi-section' },
  },
];

export const FRAMEWORKS = {
  diagnostic: {
    dimensions: [
      { id: 'cultura', label: 'Cultura de inovação', question: 'Experimentar e errar é aceito? Há tempo e espaço para novas ideias?' },
      { id: 'estrategia', label: 'Estratégia', question: 'A inovação tem objetivos, foco temático e ligação com a estratégia do negócio?' },
      { id: 'processos', label: 'Processos', question: 'Existe funil para captar, avaliar e priorizar ideias e projetos?' },
      { id: 'tecnologia', label: 'Tecnologia e digital', question: 'Sistemas, dados e infraestrutura sustentam novas soluções?' },
      { id: 'ia', label: 'Inteligência artificial', question: 'Há casos de uso mapeados, dados disponíveis e regras de uso de IA?' },
      { id: 'pessoas', label: 'Pessoas e competências', question: 'As equipes têm competências para inovar e são capacitadas?' },
      { id: 'governanca', label: 'Governança', question: 'Quem decide, com que critérios, orçamento e cadência?' },
      { id: 'projetos', label: 'Gestão de projetos', question: 'Projetos têm escopo, cronograma, riscos e indicadores acompanhados?' },
      { id: 'ecossistema', label: 'Ecossistema e parcerias', question: 'A organização se conecta a startups, ICTs, hubs e fornecedores?' },
      { id: 'pdi', label: 'P&D e absorção', question: 'Há capacidade de absorver, adaptar e desenvolver tecnologia?' },
      { id: 'funding', label: 'Acesso a recursos', question: 'A organização conhece e usa instrumentos de fomento e incentivo?' },
    ],
    levels: ['Inicial', 'Reativo', 'Estruturando', 'Gerenciado', 'Estratégico'],
    sample: {
      cultura: 3,
      estrategia: 2,
      processos: 2,
      tecnologia: 3,
      ia: 1,
      pessoas: 3,
      governanca: 2,
      projetos: 3,
      ecossistema: 2,
      pdi: 2,
      funding: 1,
    } as Record<string, number>,
    deliverables: [
      'Mapa de maturidade',
      'Diagnóstico organizacional',
      'Mapa de oportunidades',
      'Análise SWOT',
      'Identificação de gaps',
      'Priorização de iniciativas',
      'Recomendações',
      'Roadmap de inovação',
    ],
    recommendations: {
      cultura: 'Rodar um ciclo curto de desafios internos com patrocínio da liderança e reconhecimento público das ideias testadas.',
      estrategia: 'Definir 3 a 5 temas prioritários de inovação ligados a metas do negócio, com responsáveis.',
      processos: 'Criar um funil simples (ideia, avaliação, piloto, escala) com critérios e cadência de decisão.',
      tecnologia: 'Mapear sistemas e dados críticos e identificar gargalos que impedem novos pilotos.',
      ia: 'Levantar casos de uso por processo, avaliar dados disponíveis e publicar regras básicas de uso de IA.',
      pessoas: 'Trilha de capacitação em métodos de inovação e letramento digital para equipes-chave.',
      governanca: 'Instituir comitê de inovação com orçamento, critérios de priorização e rito mensal.',
      projetos: 'Padronizar termo de abertura, cronograma, riscos e indicadores para todo projeto de inovação.',
      ecossistema: 'Mapear startups, ICTs e hubs aderentes aos temas prioritários e iniciar um desafio piloto.',
      pdi: 'Identificar desafios tecnológicos com risco e incerteza que justifiquem projetos de P&D com parceiros.',
      funding: 'Mapear instrumentos aderentes (Lei do Bem, subvenção, crédito, EMBRAPII) e montar pipeline de captação.',
    } as Record<string, string>,
  },
  strategy: [
    { code: '01', title: 'Diagnóstico', items: ['Maturidade atual', 'Entrevistas com liderança', 'Dados e evidências'], outputs: ['Mapa de maturidade'], color: 'var(--p1)' },
    { code: '02', title: 'Cenário', items: ['Tendências', 'Concorrência', 'Regulação', 'Tecnologias emergentes'], outputs: ['Radar de tendências'], color: 'var(--p1)' },
    { code: '03', title: 'Oportunidades', items: ['Dores e ganhos', 'Lacunas de mercado', 'Capacidades internas'], outputs: ['Mapa de oportunidades'], color: 'var(--p1)' },
    { code: '04', title: 'Objetivos', items: ['Objetivos de inovação', 'Ligação com metas do negócio', 'Horizontes H1, H2, H3'], outputs: ['Objetivos e metas'], color: 'var(--p1)' },
    { code: '05', title: 'Priorização', items: ['Impacto x esforço', 'Risco', 'Alinhamento estratégico', 'Acesso a recursos'], outputs: ['Matriz de priorização'], color: 'var(--p1)' },
    { code: '06', title: 'Roadmap', items: ['Sequenciamento', 'Dependências', 'Marcos', 'Capacidade da equipe'], outputs: ['Roadmap estratégico', 'Portfólio de iniciativas'], color: 'var(--p1)' },
    { code: '07', title: 'Indicadores', items: ['Indicadores de esforço', 'Indicadores de resultado', 'Metas e linha de base'], outputs: ['Painel de indicadores'], color: 'var(--p1)' },
    { code: '08', title: 'Governança', items: ['Papéis e responsabilidades', 'Ritos de decisão', 'Orçamento'], outputs: ['Modelo de governança'], color: 'var(--p1)' },
    { code: '09', title: 'Implementação', items: ['Plano de 90 dias', 'Gestão da mudança', 'Comunicação'], outputs: ['Plano de implementação'], color: 'var(--p1)' },
  ] as PhaseItem[],
  openInnovation: {
    flow: [
      { t: 'Challenge', d: 'Desafio de negócio claro e mensurável' },
      { t: 'Scouting', d: 'Startups, ICTs, hubs e fornecedores' },
      { t: 'Selection', d: 'Critérios, banca e shortlist' },
      { t: 'Matchmaking', d: 'Conexão entre área dona e solução' },
      { t: 'PoC', d: 'Prova de conceito com escopo e métricas' },
      { t: 'Validation', d: 'Resultado técnico e de negócio' },
      { t: 'Scale', d: 'Contratação, parceria ou integração' },
    ],
    services: [
      'Identificação de desafios',
      'Mapeamento de startups',
      'Scouting tecnológico',
      'Mapeamento de soluções',
      'Conexão com universidades',
      'Conexão com centros de pesquisa',
      'Conexão com hubs de inovação',
      'Estruturação de desafios',
      'Programas de inovação aberta',
      'Provas de conceito',
      'Experimentação',
      'Parcerias',
      'Avaliação de soluções',
    ],
  },
  digitalAI: {
    principles: [
      { t: 'Problema antes da ferramenta', d: 'Começar pelo processo, pela dor e pelo dado disponível, não pela tecnologia da moda.' },
      { t: 'Viabilidade', d: 'Avaliar dados, integração, custo, riscos e capacidade da equipe antes de prototipar.' },
      { t: 'Valor mensurável', d: 'Definir linha de base e indicador de sucesso para cada caso de uso.' },
      { t: 'Pessoas e governança', d: 'Capacitação, gestão da mudança e regras claras de uso responsável de IA.' },
    ],
    offer: [
      'Diagnóstico digital',
      'Mapeamento de processos',
      'Automação',
      'IA generativa',
      'Identificação de casos de uso',
      'Prototipagem',
      'Desenvolvimento de soluções',
      'Gestão da mudança',
      'Capacitação',
      'Governança de IA',
      'Avaliação de impacto',
    ],
  },
  business: {
    offer: [
      'Market Intelligence',
      'Mapeamento de mercado',
      'Análise competitiva',
      'Identificação de oportunidades',
      'Mapeamento de stakeholders',
      'Desenvolvimento de parcerias',
      'Prospecção estratégica',
      'Modelagem de negócios',
      'Validação de oportunidades',
      'Estratégia de posicionamento',
      'Análise de tendências',
    ],
    deliverables: [
      'Market Map',
      'Benchmarking',
      'Relatório de inteligência',
      'Mapa de oportunidades',
      'Matriz de stakeholders',
      'Business Model Canvas',
      'Roadmap comercial',
      'Plano de parcerias',
    ],
  },
  structuring: [
    {
      code: 'F1',
      title: 'Discovery',
      color: 'var(--p1)',
      summary: 'Entender o problema antes de desenhar a solução. Sem evidência, não há projeto.',
      items: ['Identificação do problema', 'Diagnóstico', 'Contexto', 'Stakeholders', 'Necessidades', 'Oportunidades', 'Evidências'],
      outputs: ['Problem statement', 'Mapa de stakeholders', 'Evidências'],
    },
    {
      code: 'F2',
      title: 'Strategic Alignment',
      color: 'var(--p1)',
      summary: 'Ligar o projeto à estratégia da instituição e explicitar o valor esperado.',
      items: ['Objetivos', 'Alinhamento institucional', 'Prioridades', 'Impacto', 'Proposta de valor', 'Resultados esperados'],
      outputs: ['Canvas de alinhamento', 'Teoria da mudança'],
    },
    {
      code: 'F3',
      title: 'Project Design',
      color: 'var(--p2)',
      summary: 'Transformar intenção em plano executável, com escopo, prazo, custo e risco.',
      items: ['Escopo', 'Plano de trabalho', 'Work Breakdown Structure', 'Cronograma', 'Entregáveis', 'Recursos', 'Orçamento', 'Indicadores', 'Riscos', 'Governança'],
      outputs: ['Termo de abertura', 'EAP/WBS', 'Cronograma', 'Orçamento', 'Matriz de riscos'],
    },
    {
      code: 'F4',
      title: 'Funding Strategy',
      color: 'var(--p3)',
      summary: 'Encontrar a fonte de recurso adequada e verificar, regra a regra, se o projeto é elegível.',
      items: ['Mapeamento de financiadores', 'Identificação de instrumentos', 'Elegibilidade', 'Análise de aderência', 'Contrapartidas', 'Parcerias', 'Estratégia de captação'],
      outputs: ['Matriz de aderência', 'Pipeline de funding'],
    },
    {
      code: 'F5',
      title: 'Implementation',
      color: 'var(--p2)',
      summary: 'Executar com controle, transparência e capacidade de corrigir a rota.',
      items: ['Gestão', 'Monitoramento', 'Governança', 'Gestão de riscos', 'Controle de escopo', 'Gestão de stakeholders', 'Indicadores'],
      outputs: ['Painel de acompanhamento', 'Relatórios de status'],
    },
    {
      code: 'F6',
      title: 'Impact & Evaluation',
      color: 'var(--p4)',
      summary: 'Medir o que mudou, prestar contas e decidir sobre continuidade e escala.',
      items: ['Avaliação de resultados', 'Indicadores', 'Impacto', 'Aprendizados', 'Prestação de contas', 'Sustentabilidade', 'Escalabilidade'],
      outputs: ['Relatório de impacto', 'Lições aprendidas'],
    },
  ] as PhaseItem[],
  finep: [
    {
      code: '01',
      title: 'Oportunidade e elegibilidade',
      items: ['Identificação de oportunidades', 'Diagnóstico', 'Análise de elegibilidade', 'Leitura do edital ou da linha'],
      note: 'Cada instrumento, chamada e modalidade tem regras próprias. Nada é elegível por padrão.',
      color: 'var(--p3)',
    },
    {
      code: '02',
      title: 'Desafio tecnológico',
      items: ['Identificação do desafio tecnológico', 'Pesquisa e desenvolvimento', 'Grau de inovação e risco tecnológico', 'Definição de objetivos'],
      color: 'var(--p3)',
    },
    {
      code: '03',
      title: 'Plano do projeto',
      items: ['Escopo', 'Plano de trabalho', 'Cronograma', 'Orçamento', 'Recursos'],
      color: 'var(--p3)',
    },
    {
      code: '04',
      title: 'Contrapartidas e parceiros',
      items: ['Contrapartidas', 'Parceiros (ICTs, empresas)', 'Acordos de cooperação'],
      color: 'var(--p3)',
    },
    {
      code: '05',
      title: 'Riscos e indicadores',
      items: ['Riscos', 'Indicadores', 'Metas físicas e financeiras'],
      color: 'var(--p3)',
    },
    {
      code: '06',
      title: 'Documentação e submissão',
      items: ['Documentação', 'Revisão', 'Submissão'],
      color: 'var(--p3)',
    },
    {
      code: '07',
      title: 'Execução e prestação de contas',
      items: ['Monitoramento', 'Gestão da execução', 'Prestação de contas'],
      color: 'var(--p3)',
    },
  ] as PhaseItem[],
  cpsi: [
    {
      code: 'E1',
      title: 'Problem Discovery',
      color: 'var(--p3)',
      summary: 'Partir do problema público e de evidências, não de uma solução pré-escolhida.',
      items: ['Identificação de problemas públicos', 'Diagnóstico', 'Mapeamento de stakeholders', 'Contextualização', 'Evidências', 'Identificação de necessidades'],
      outputs: ['Ficha do problema'],
    },
    {
      code: 'E2',
      title: 'Challenge Design',
      color: 'var(--p3)',
      summary: 'Descrever o desafio e os resultados esperados, deixando espaço para soluções diferentes.',
      items: ['Definição do desafio', 'Escopo', 'Requisitos', 'Resultados esperados', 'Indicadores', 'Critérios de avaliação'],
      outputs: ['Declaração do desafio'],
      note: 'Na LC 182/2021, o edital pode restringir-se à indicação do problema e dos resultados esperados, sem descrever a solução.',
    },
    {
      code: 'E3',
      title: 'Market Intelligence',
      color: 'var(--p3)',
      summary: 'Verificar se há soluções no mercado e qual o nível de maturidade delas.',
      items: ['Pesquisa de mercado', 'Mapeamento de startups', 'Mapeamento de tecnologias', 'Identificação de soluções', 'Benchmarking'],
      outputs: ['Mapa de soluções'],
    },
    {
      code: 'E4',
      title: 'Procurement Structuring',
      color: 'var(--p3)',
      summary: 'Escolher e estruturar o instrumento adequado, com apoio jurídico e técnico.',
      items: ['Estruturação do instrumento', 'Planejamento', 'Documentação', 'Critérios', 'Requisitos', 'Governança', 'Avaliação jurídica e técnica'],
      outputs: ['Minuta de edital', 'Matriz de critérios'],
    },
    {
      code: 'E5',
      title: 'Selection',
      color: 'var(--p3)',
      summary: 'Divulgar, receber e avaliar propostas com comissão e critérios definidos.',
      items: ['Divulgação', 'Inscrição', 'Avaliação', 'Seleção', 'Negociação'],
      outputs: ['Ata de julgamento'],
      note: 'A LC 182/2021 prevê comissão especial de, no mínimo, 3 pessoas de reputação ilibada e reconhecido conhecimento no assunto, sendo 1 servidor do órgão contratante e 1 professor de instituição pública de educação superior na área.',
    },
    {
      code: 'E6',
      title: 'Experimentation',
      color: 'var(--p3)',
      summary: 'Testar a solução em ambiente real, com plano, métricas e acompanhamento.',
      items: ['Planejamento da PoC', 'Testes', 'Monitoramento', 'Métricas', 'Avaliação'],
      outputs: ['Plano de teste', 'Relatórios de PoC'],
      note: 'O CPSI tem vigência limitada a 12 meses, prorrogável por mais 12, conforme a LC 182/2021.',
    },
    {
      code: 'E7',
      title: 'Evaluation & Scaling',
      color: 'var(--p3)',
      summary: 'Avaliar resultados e decidir sobre continuidade conforme a legislação aplicável.',
      items: ['Resultados', 'Viabilidade', 'Aprendizados', 'Escalabilidade', 'Possibilidades de continuidade', 'Avaliação de contratação subsequente'],
      outputs: ['Relatório final', 'Decisão de continuidade'],
      note: 'Encerrado o CPSI, a LC 182/2021 permite celebrar contrato de fornecimento com a mesma contratada, sem nova licitação, observadas as condições da lei (vigência de até 24 meses, prorrogável por igual período).',
    },
  ] as PhaseItem[],
  legal: [
    {
      t: 'Lei Complementar nº 182/2021',
      d: 'Marco Legal das Startups e do Empreendedorismo Inovador. Os artigos 12 a 15 tratam da contratação de soluções inovadoras pelo Estado, com licitação em modalidade especial e o Contrato Público para Solução Inovadora (CPSI).',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp182.htm',
    },
    {
      t: 'Lei nº 14.133/2021',
      d: 'Nova Lei de Licitações e Contratos. Base para planejamento da contratação, governança e instrumentos como o diálogo competitivo, adequado a objetos que envolvam inovação.',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm',
    },
    {
      t: 'Lei nº 10.973/2004',
      d: 'Lei de Inovação. Prevê, entre outros, a encomenda tecnológica, instrumento distinto do CPSI para problemas que exigem P&D com risco tecnológico.',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2004/lei/l10.973.htm',
    },
  ],
};

export const FUNDING_DATA = {
  instrumentTypes: [
    { id: 'nr', label: 'Não reembolsável', desc: 'Subvenção econômica e chamadas em que o recurso não retorna ao financiador. Costuma exigir contrapartida.' },
    { id: 'credito', label: 'Crédito', desc: 'Financiamento reembolsável com condições diferenciadas para inovação.' },
    { id: 'fiscal', label: 'Incentivo fiscal', desc: 'Redução de tributos sobre gastos com P&D, como na Lei do Bem.' },
    { id: 'coop', label: 'Cooperação ICT-empresa', desc: 'Projetos de P&D compartilhados com universidades e centros de pesquisa.' },
    { id: 'invest', label: 'Investimento', desc: 'Fundos de venture capital, CVC e investimento-anjo, em troca de participação.' },
    { id: 'programa', label: 'Programas e editais', desc: 'Programas públicos e privados de inovação, aceleração e desafios.' },
  ],
  sources: [
    { name: 'FINEP', type: 'nr', also: ['credito'], desc: 'Financiadora de Estudos e Projetos. Opera subvenção econômica, crédito e chamadas temáticas.', url: 'https://www.finep.gov.br' },
    { name: 'BNDES', type: 'credito', also: ['nr', 'invest'], desc: 'Linhas de financiamento à inovação e programas específicos.', url: 'https://www.bndes.gov.br' },
    { name: 'EMBRAPII', type: 'coop', also: [], desc: 'Cofinanciamento de projetos de PD&I entre empresas e Unidades EMBRAPII.', url: 'https://embrapii.org.br' },
    { name: 'CNPq', type: 'programa', also: ['nr'], desc: 'Chamadas de pesquisa, bolsas e programas de formação para CT&I.', url: 'https://www.gov.br/cnpq/pt-br' },
    { name: 'FAPESP', type: 'nr', also: ['programa'], desc: 'Fundação de amparo à pesquisa de SP. Inclui o PIPE para pequenas empresas.', url: 'https://fapesp.br' },
    { name: 'Fundações estaduais (FAPs)', type: 'nr', also: ['programa'], desc: 'Cada estado tem sua FAP, com editais próprios de pesquisa e inovação.', url: 'https://confap.org.br' },
    { name: 'Lei do Bem', type: 'fiscal', also: [], desc: 'Lei nº 11.196/2005. Incentivos fiscais a empresas que investem em P&D.', url: 'https://www.gov.br/mcti/pt-br' },
    { name: 'Fundos e CVC', type: 'invest', also: [], desc: 'Venture capital, corporate venture capital e investimento-anjo.', url: null },
    { name: 'Programas do Sistema Indústria', type: 'programa', also: ['nr', 'coop'], desc: 'Editais e programas de inovação para a indústria, com ICTs do SENAI.', url: 'https://www.portaldaindustria.com.br' },
  ],
  pipelineStages: [
    'Identificada',
    'Em análise',
    'Elegibilidade',
    'Projeto em estruturação',
    'Documentação',
    'Submissão',
    'Avaliação',
    'Aprovação',
    'Contratação',
    'Execução',
    'Prestação de contas',
    'Encerramento',
  ],
  items: [
    {
      id: 'finep-subvencao',
      program: 'Subvenção Econômica à Inovação',
      institution: 'FINEP',
      modality: 'Não reembolsável',
      type: 'nr',
      audience: 'Empresas brasileiras',
      objective: 'Compartilhar custos e riscos de atividades de inovação em empresas.',
      eligibility: 'Definida em cada chamada pública (porte, tempo de constituição, temas, regiões).',
      sectors: ['Definidos por chamada temática'],
      requirements: ['Projeto com inovação e risco tecnológico', 'Plano de trabalho e orçamento', 'Regularidade fiscal'],
      deadline: 'Conforme chamada vigente',
      values: 'Conforme chamada vigente',
      counterpart: 'Exigida, em percentual definido na chamada',
      documents: ['Proposta no sistema da FINEP', 'Documentos societários', 'Certidões'],
      url: 'https://www.finep.gov.br',
      status: 'Monitorar chamadas',
      stage: 'Em análise',
      fit: 3,
      relatedProjects: [],
    },
    {
      id: 'finep-credito',
      program: 'Crédito para inovação',
      institution: 'FINEP',
      modality: 'Reembolsável',
      type: 'credito',
      audience: 'Empresas com plano de inovação',
      objective: 'Financiar planos e projetos de inovação com condições diferenciadas.',
      eligibility: 'Análise de crédito e de mérito do plano de inovação, conforme a linha.',
      sectors: ['Diversos'],
      requirements: ['Plano estratégico de inovação', 'Capacidade de pagamento', 'Garantias'],
      deadline: 'Fluxo contínuo, conforme a linha',
      values: 'Conforme a linha e a análise de crédito',
      counterpart: 'Conforme a linha',
      documents: ['Consulta prévia', 'Demonstrações financeiras', 'Plano de inovação'],
      url: 'https://www.finep.gov.br',
      status: 'Fluxo contínuo',
      stage: 'Identificada',
      fit: 2,
      relatedProjects: [],
    },
    {
      id: 'embrapii',
      program: 'Projetos de PD&I com Unidades EMBRAPII',
      institution: 'EMBRAPII',
      modality: 'Cooperação ICT-empresa',
      type: 'coop',
      audience: 'Empresas com desafio tecnológico',
      objective: 'Desenvolver soluções com risco tecnológico em parceria com uma Unidade EMBRAPII credenciada.',
      eligibility: 'Projeto negociado diretamente com uma Unidade EMBRAPII da área tecnológica do desafio.',
      sectors: ['Conforme competência da Unidade'],
      requirements: ['Desafio tecnológico definido', 'Plano de projeto com a Unidade', 'Aporte da empresa'],
      deadline: 'Fluxo contínuo',
      values: 'Cofinanciamento repartido entre empresa, Unidade e EMBRAPII; percentuais variam por modalidade',
      counterpart: 'Aporte financeiro da empresa',
      documents: ['Plano de projeto', 'Contrato com a Unidade'],
      url: 'https://embrapii.org.br',
      status: 'Fluxo contínuo',
      stage: 'Elegibilidade',
      fit: 4,
      relatedProjects: [],
    },
    {
      id: 'fapesp-pipe',
      program: 'PIPE · Pesquisa Inovativa em Pequenas Empresas',
      institution: 'FAPESP',
      modality: 'Não reembolsável',
      type: 'nr',
      audience: 'Pequenas empresas sediadas no estado de São Paulo',
      objective: 'Apoiar pesquisa científica e tecnológica em pequenas empresas, em fases de viabilidade e desenvolvimento.',
      eligibility: 'Empresa paulista que atenda aos critérios de porte e ao regulamento da chamada; pesquisador responsável vinculado à empresa.',
      sectors: ['Todos os setores'],
      requirements: ['Projeto de pesquisa com mérito científico e potencial comercial', 'Pesquisador responsável', 'Plano de trabalho'],
      deadline: 'Ciclos definidos pela FAPESP',
      values: 'Conforme fase e chamada',
      counterpart: 'Conforme regulamento',
      documents: ['Proposta no sistema SAGe', 'Documentos da empresa'],
      url: 'https://fapesp.br/pipe',
      status: 'Monitorar ciclos',
      stage: 'Projeto em estruturação',
      fit: 4,
      relatedProjects: ['baruk-bizdev'],
    },
    {
      id: 'lei-do-bem',
      program: 'Lei do Bem · incentivo fiscal a P&D',
      institution: 'MCTI',
      modality: 'Incentivo fiscal',
      type: 'fiscal',
      audience: 'Empresas no regime de Lucro Real que realizam P&D',
      objective: 'Reduzir a carga tributária sobre dispêndios com pesquisa, desenvolvimento e inovação.',
      eligibility: 'Lucro Real, lucro fiscal no período, regularidade fiscal e atividades que se enquadrem como P&D.',
      sectors: ['Todos os setores'],
      requirements: ['Projetos de P&D identificados', 'Controle de dispêndios', 'Prestação de informações anual ao MCTI (FORMP&D)'],
      deadline: 'Prestação anual de informações, conforme calendário do MCTI',
      values: 'Proporcional aos dispêndios elegíveis',
      counterpart: 'Não se aplica',
      documents: ['FORMP&D', 'Memória de cálculo', 'Evidências técnicas'],
      url: 'https://www.gov.br/mcti/pt-br',
      status: 'Anual',
      stage: 'Documentação',
      fit: 3,
      relatedProjects: ['jni-lei-do-bem'],
    },
    {
      id: 'bndes-inovacao',
      program: 'Linhas de apoio à inovação',
      institution: 'BNDES',
      modality: 'Reembolsável e programas específicos',
      type: 'credito',
      audience: 'Empresas de diversos portes',
      objective: 'Financiar investimentos em inovação e modernização.',
      eligibility: 'Conforme produto e agente financeiro.',
      sectors: ['Diversos'],
      requirements: ['Projeto de investimento', 'Análise de crédito'],
      deadline: 'Conforme produto',
      values: 'Conforme produto',
      counterpart: 'Conforme produto',
      documents: ['Solicitação de financiamento', 'Documentos financeiros'],
      url: 'https://www.bndes.gov.br',
      status: 'Fluxo contínuo',
      stage: 'Identificada',
      fit: 2,
      relatedProjects: [],
    },
    {
      id: 'cnpq-chamadas',
      program: 'Chamadas de CT&I e bolsas',
      institution: 'CNPq',
      modality: 'Não reembolsável / bolsas',
      type: 'programa',
      audience: 'Pesquisadores, ICTs e, em algumas chamadas, empresas',
      objective: 'Apoiar pesquisa, formação e inserção de pesquisadores.',
      eligibility: 'Definida em cada chamada.',
      sectors: ['Conforme chamada'],
      requirements: ['Proposta conforme chamada', 'Currículo Lattes atualizado'],
      deadline: 'Conforme chamada',
      values: 'Conforme chamada',
      counterpart: 'Conforme chamada',
      documents: ['Formulário de propostas online'],
      url: 'https://www.gov.br/cnpq/pt-br',
      status: 'Monitorar chamadas',
      stage: 'Identificada',
      fit: 1,
      relatedProjects: [],
    },
    {
      id: 'sistema-industria',
      program: 'Editais de inovação para a indústria',
      institution: 'Sistema Indústria (SENAI/SESI)',
      modality: 'Programa / cofinanciamento',
      type: 'programa',
      audience: 'Indústrias e startups com projetos executados por institutos SENAI/SESI',
      objective: 'Desenvolver produtos, processos e serviços inovadores para a indústria.',
      eligibility: 'Conforme edital vigente e categoria.',
      sectors: ['Indústria'],
      requirements: ['Parceria com instituto executor', 'Plano de projeto', 'Contrapartida da empresa'],
      deadline: 'Conforme edital',
      values: 'Conforme edital',
      counterpart: 'Exigida, conforme categoria',
      documents: ['Proposta conforme edital'],
      url: 'https://www.portaldaindustria.com.br',
      status: 'Monitorar editais',
      stage: 'Em análise',
      fit: 4,
      relatedProjects: ['brasil-mais-produtivo'],
    },
  ] as FundingOpportunity[],
  fitQuestions: [
    { id: 'inovacao', q: 'O projeto tem inovação real (produto, processo ou serviço novo ou significativamente melhorado)?', w: 3 },
    { id: 'risco', q: 'Existe risco ou incerteza tecnológica a ser resolvida com P&D?', w: 3 },
    { id: 'escopo', q: 'Escopo, cronograma e orçamento estão estruturados?', w: 2 },
    { id: 'contrapartida', q: 'A organização consegue arcar com contrapartida financeira ou econômica?', w: 2 },
    { id: 'regularidade', q: 'A organização está com regularidade fiscal e documental em dia?', w: 2 },
    { id: 'parceiro', q: 'Há parceiro ICT (universidade, instituto) disposto a cooperar?', w: 1 },
    { id: 'equipe', q: 'Há equipe técnica qualificada e dedicada ao projeto?', w: 2 },
    { id: 'lucroreal', q: 'A empresa está no regime de Lucro Real com lucro fiscal no período?', w: 1, only: 'fiscal' },
  ],
};

export const CPSI_DEMO = {
  org: 'Município Exemplo (fictício)',
  challenges: [
    { id: 'D-01', title: 'Reduzir filas na regulação de consultas especializadas', area: 'Saúde', stage: 6, stageLabel: 'Experimentation', status: 'ok' as const, statusLabel: 'PoC em andamento', proposals: 14, kpi: 'Tempo médio de espera', baseline: 'Linha de base em levantamento', months: 'Mês 4 de 12' },
    { id: 'D-02', title: 'Monitorar pontos de alagamento em tempo real', area: 'Defesa civil', stage: 4, stageLabel: 'Procurement Structuring', status: 'warn' as const, statusLabel: 'Aguardando parecer jurídico', proposals: null, kpi: 'Tempo de alerta à população', baseline: 'A definir', months: '—' },
    { id: 'D-03', title: 'Diminuir evasão na educação de jovens e adultos', area: 'Educação', stage: 3, stageLabel: 'Market Intelligence', status: 'info' as const, statusLabel: 'Mapeando soluções', proposals: null, kpi: 'Taxa de permanência', baseline: 'A definir', months: '—' },
    { id: 'D-04', title: 'Otimizar rotas da coleta seletiva', area: 'Serviços urbanos', stage: 7, stageLabel: 'Evaluation & Scaling', status: 'ok' as const, statusLabel: 'Avaliando continuidade', proposals: 9, kpi: 'Km rodados por tonelada', baseline: 'Registrada', months: 'Mês 12 de 12' },
    { id: 'D-05', title: 'Simplificar abertura de empresas de baixo risco', area: 'Desenvolvimento econômico', stage: 2, stageLabel: 'Challenge Design', status: 'idle' as const, statusLabel: 'Redigindo desafio', proposals: null, kpi: 'Dias para abertura', baseline: 'A definir', months: '—' },
  ],
};

export const PM_DEMO = {
  months: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
  projects: [
    { id: 'P-101', name: 'Programa de desafios internos', pillar: 'Inovação', status: 'ok' as const, statusLabel: 'No prazo', progress: 72, start: 1, end: 8, budget: 180000, spent: 121000, funding: 'Recursos próprios', owner: 'Área de Inovação', stakeholders: ['Diretoria', 'RH', 'Operações'], indicator: 'Ideias avaliadas no funil', milestones: [{ m: 3, t: 'Lançamento' }, { m: 8, t: 'Demo day' }] },
    { id: 'P-102', name: 'Piloto de IA no atendimento', pillar: 'Tecnologia & IA', status: 'warn' as const, statusLabel: 'Atenção', progress: 45, start: 3, end: 10, budget: 240000, spent: 138000, funding: 'Recursos próprios', owner: 'TI', stakeholders: ['Atendimento', 'Jurídico', 'TI'], indicator: 'Tempo médio de resposta', milestones: [{ m: 5, t: 'PoC' }, { m: 10, t: 'Decisão de escala' }] },
    { id: 'P-103', name: 'Proposta para subvenção', pillar: 'Funding', status: 'info' as const, statusLabel: 'Em estruturação', progress: 30, start: 4, end: 7, budget: 60000, spent: 18000, funding: 'Chamada pública (simulada)', owner: 'PMO', stakeholders: ['P&D', 'Financeiro', 'ICT parceira'], indicator: 'Itens de elegibilidade atendidos', milestones: [{ m: 6, t: 'Submissão' }] },
    { id: 'P-104', name: 'Modernização do ERP', pillar: 'Transformação digital', status: 'risk' as const, statusLabel: 'Em risco', progress: 38, start: 1, end: 12, budget: 520000, spent: 310000, funding: 'Crédito (simulado)', owner: 'TI', stakeholders: ['Financeiro', 'Suprimentos', 'Fornecedor'], indicator: 'Processos migrados', milestones: [{ m: 6, t: 'Go-live fase 1' }, { m: 12, t: 'Go-live final' }] },
    { id: 'P-105', name: 'Desafio de inovação aberta', pillar: 'Inovação aberta', status: 'ok' as const, statusLabel: 'No prazo', progress: 60, start: 5, end: 11, budget: 150000, spent: 70000, funding: 'Parceria (simulada)', owner: 'Área de Inovação', stakeholders: ['Startups', 'Hub regional', 'Produção'], indicator: 'PoCs iniciadas', milestones: [{ m: 7, t: 'Seleção' }, { m: 11, t: 'Resultados das PoCs' }] },
    { id: 'P-106', name: 'Trilha de letramento digital', pillar: 'Pessoas', status: 'idle' as const, statusLabel: 'Planejado', progress: 5, start: 9, end: 12, budget: 45000, spent: 0, funding: 'Recursos próprios', owner: 'RH', stakeholders: ['RH', 'Lideranças'], indicator: 'Colaboradores capacitados', milestones: [{ m: 9, t: 'Kick-off' }] },
  ],
  kanban: {
    columns: ['Backlog', 'Em andamento', 'Em revisão', 'Concluído'],
    cards: [
      { id: 'T1', t: 'Definir critérios de avaliação de ideias', p: 'P-101', col: 'Concluído', due: 'Mar' },
      { id: 'T2', t: 'Mapear base de conhecimento do atendimento', p: 'P-102', col: 'Em andamento', due: 'Mai' },
      { id: 'T3', t: 'Parecer jurídico sobre uso de dados', p: 'P-102', col: 'Em revisão', due: 'Mai' },
      { id: 'T4', t: 'Checklist de elegibilidade da chamada', p: 'P-103', col: 'Em andamento', due: 'Abr' },
      { id: 'T5', t: 'Orçamento detalhado por rubrica', p: 'P-103', col: 'Backlog', due: 'Mai' },
      { id: 'T6', t: 'Plano de contingência da migração', p: 'P-104', col: 'Em andamento', due: 'Jun' },
      { id: 'T7', t: 'Edital do desafio', p: 'P-105', col: 'Concluído', due: 'Mai' },
      { id: 'T8', t: 'Banca de seleção', p: 'P-105', col: 'Backlog', due: 'Jul' },
      { id: 'T9', t: 'Diagnóstico de competências digitais', p: 'P-106', col: 'Backlog', due: 'Set' },
    ],
  },
  risks: [
    { id: 'R1', p: 'P-104', risk: 'Atraso do fornecedor na fase 1', prob: 4, impact: 5, response: 'Marcos contratuais e plano de contingência' },
    { id: 'R2', p: 'P-102', risk: 'Restrição de uso de dados pessoais', prob: 3, impact: 4, response: 'Parecer jurídico e anonimização' },
    { id: 'R3', p: 'P-103', risk: 'Projeto não atender a critério de elegibilidade', prob: 3, impact: 5, response: 'Checklist regra a regra antes da redação' },
    { id: 'R4', p: 'P-105', risk: 'Baixa adesão de startups', prob: 2, impact: 3, response: 'Divulgação com hub regional' },
    { id: 'R5', p: 'P-101', risk: 'Falta de tempo das equipes', prob: 3, impact: 2, response: 'Patrocínio da diretoria e horas protegidas' },
  ],
  deliverables: [
    { p: 'P-101', d: 'Funil de ideias publicado', status: 'ok' as const, label: 'Entregue' },
    { p: 'P-102', d: 'Relatório da PoC', status: 'warn' as const, label: 'Em andamento' },
    { p: 'P-103', d: 'Proposta submetida', status: 'info' as const, label: 'Em estruturação' },
    { p: 'P-104', d: 'Go-live fase 1', status: 'risk' as const, label: 'Atrasado' },
    { p: 'P-105', d: 'Edital do desafio', status: 'ok' as const, label: 'Entregue' },
    { p: 'P-106', d: 'Plano da trilha', status: 'idle' as const, label: 'Não iniciado' },
  ],
};

export const LAB_CATEGORIES = [
  'AI Projects',
  'Automation',
  'Web Development',
  'Digital Products',
  'UX/UI',
  'Innovation Tools',
  'Data Visualization',
  'Prototypes',
  'Research',
];

export const LAB_ITEMS: LabItem[] = [
  {
    id: 'plataforma-portfolio',
    title: 'Plataforma modular de portfólio orientado a dados',
    kind: 'realizado',
    categories: ['Web Development', 'Digital Products', 'UX/UI'],
    problem:
      'A versão inicial era fragmentada em 14 páginas isoladas, dificultando a jornada do visitante entre trajetória, cases e ferramentas de consultoria.',
    hypothesis:
      'Consolidar a arquitetura em cinco eixos executivos com dados tipados, navegação unificada e design system editorial eleva a clareza sem perder profundidade.',
    solution:
      'Arquitetura React + TypeScript com camada de dados estruturada, design system modular, modo claro/escuro e ferramentas interativas integradas.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'SVG', 'localStorage'],
    process: [
      'Auditoria de arquitetura da informação',
      'Consolidação de 14 páginas em 5 pilares',
      'Design system editorial sem poluição visual',
      'Integração de diagnósticos e painéis interativos',
    ],
    prototype: { label: 'Ver código no GitHub', externalUrl: 'https://github.com/Guscodex' },
    results: 'Plataforma única, rápida e coerente com o currículo, sem chaves expostas no cliente.',
    learnings: 'Arquitetura limpa reduz fricção cognitiva e destaca evidências reais com mais autoridade.',
  },
  {
    id: 'diagnostico-maturidade',
    title: 'Diagnóstico de maturidade em inovação (11 dimensões)',
    kind: 'protótipo',
    categories: ['Innovation Tools', 'Data Visualization', 'Prototypes'],
    problem: 'Diagnósticos de inovação costumam ficar em planilhas difíceis de discutir com a liderança.',
    hypothesis: 'Um radar interativo com 11 dimensões torna a conversa sobre gaps e prioridades mais objetiva.',
    solution: 'Autoavaliação por dimensão, radar em SVG e recomendações automáticas para as dimensões mais frágeis.',
    tech: ['TypeScript', 'SVG', 'React'],
    process: ['Definição das dimensões', 'Escala de maturidade', 'Regras de recomendação', 'Interface'],
    prototype: { label: 'Abrir diagnóstico', target: { section: 'consulting', consultingTab: 'diagnostic' } },
    results: 'Protótipo funcional, sem coleta de dados externos.',
    learnings: 'A recomendação precisa ser validada em entrevista; a ferramenta organiza a conversa, não substitui o diagnóstico.',
  },
  {
    id: 'funding-pipeline',
    title: 'Funding pipeline e análise de aderência',
    kind: 'protótipo',
    categories: ['Innovation Tools', 'Prototypes'],
    problem: 'Oportunidades de fomento se perdem entre e-mails e planilhas, e muitas propostas começam sem checar elegibilidade.',
    hypothesis: 'Um pipeline visual e um checklist de aderência antes da redação reduzem esforço em editais sem aderência.',
    solution: 'Fichas de instrumentos, pipeline em 12 etapas e questionário ponderado de aderência.',
    tech: ['TypeScript', 'JSON', 'localStorage'],
    process: ['Modelo de dados da oportunidade', 'Etapas do pipeline', 'Pesos de aderência', 'Interface'],
    prototype: { label: 'Abrir Funding Hub', target: { section: 'consulting', consultingTab: 'funding' } },
    results: 'Protótipo funcional com dados demonstrativos.',
    learnings: 'A análise de aderência precisa ser específica por edital; o checklist genérico serve como triagem inicial.',
  },
  {
    id: 'pm-dashboard',
    title: 'Dashboard de portfólio de projetos (PMO)',
    kind: 'protótipo',
    categories: ['Data Visualization', 'Prototypes'],
    problem: 'Comitês decidem melhor quando status, riscos, orçamento e marcos aparecem juntos.',
    hypothesis: 'Uma visão única com KPIs, Gantt, Kanban e matriz de riscos acelera a priorização.',
    solution: 'Dashboard interativo com dados fictícios e visualizações em SVG e CSS Grid.',
    tech: ['React', 'SVG', 'CSS Grid'],
    process: ['Indicadores de portfólio', 'Visualizações', 'Interações'],
    prototype: { label: 'Abrir Dashboard PMO', target: { section: 'lab', labTab: 'pmo' } },
    results: 'Protótipo funcional com dados de demonstração.',
    learnings: 'Integração futura com banco de dados permitirá múltiplos usuários e dados reais.',
  },
  {
    id: 'cpsi-tracker',
    title: 'Painel de desafios de inovação pública (CPSI)',
    kind: 'protótipo',
    categories: ['Innovation Tools', 'Data Visualization', 'Prototypes'],
    problem: 'Órgãos públicos têm dificuldade de acompanhar em que etapa está cada desafio de inovação.',
    hypothesis: 'Um painel por etapa do framework CPSI dá visibilidade para gestores e controle.',
    solution: 'Painel com etapas, status e indicadores por desafio, com dados fictícios.',
    tech: ['TypeScript', 'React', 'JSON'],
    process: ['Framework em 7 etapas', 'Modelo de dados', 'Painel'],
    prototype: { label: 'Abrir painel CPSI', target: { section: 'consulting', consultingTab: 'funding', anchor: 'cpsi-section' } },
    results: 'Protótipo funcional com dados de demonstração.',
    learnings: 'Cada etapa precisa de evidência registrada para facilitar auditoria.',
  },
  {
    id: 'editor-ia',
    title: 'Editor de imagens com IA generativa',
    kind: 'realizado',
    categories: ['AI Projects', 'Prototypes'],
    problem: 'Testar na prática o uso de modelos generativos para edição de imagem por instrução em linguagem natural.',
    hypothesis: 'Uma interface simples (upload + instrução) torna a IA generativa acessível a usuários não técnicos.',
    solution: 'Componente React integrado à API Gemini em experimento anterior.',
    tech: ['React', 'TypeScript', 'Gemini API'],
    process: ['Interface de upload', 'Prompt de edição', 'Exibição do resultado'],
    prototype: null,
    results: 'Funcionou como experimento. Foi retirado da versão estática para não expor credenciais no navegador.',
    learnings: 'Recursos de IA em produção precisam de backend ou função serverless para proteger chaves.',
  },
  {
    id: 'acessibilidade',
    title: 'Acessibilidade integrada: fonte, contraste e teclado',
    kind: 'realizado',
    categories: ['UX/UI', 'Web Development'],
    problem: 'Portfólios raramente consideram pessoas com baixa visão ou que navegam exclusivamente por teclado.',
    hypothesis: 'Controles diretos de tipografia, alto contraste e semântica ARIA ampliam o acesso sem poluir a interface.',
    solution: 'Controles de tema, tamanho de fonte e alto contraste integrados ao rodapé e navegação completa por teclado.',
    tech: ['CSS Tokens', 'ARIA', 'TypeScript'],
    process: ['Auditoria de contraste WCAG AA', 'Navegação por teclado', 'Leitores de tela'],
    prototype: null,
    results: 'Implementado de forma nativa no design system da plataforma.',
    learnings: 'Acessibilidade precisa nascer nos tokens do design system, não apenas como camada extra.',
  },
  {
    id: 'ia-workflow',
    title: 'IA no fluxo de trabalho de estruturação de projetos',
    kind: 'protótipo',
    categories: ['AI Projects', 'Automation', 'Research'],
    problem: 'Atividades repetitivas de estruturação (resumos de edital, checklists, rascunhos de cronograma) consomem tempo de análise.',
    hypothesis: 'Ferramentas de IA como Claude Code e Gemini aceleram rascunhos, desde que um humano revise regras e números.',
    solution: 'Roteiro de uso de IA em cada fase do framework de estruturação, com pontos obrigatórios de revisão humana.',
    tech: ['Claude Code', 'Gemini'],
    process: ['Mapear tarefas por fase', 'Testar prompts', 'Definir pontos de revisão'],
    prototype: null,
    results: 'Em experimentação contínua. Resultados serão documentados.',
    learnings: 'IA ajuda a ler e organizar; a decisão sobre elegibilidade continua sendo humana e baseada no edital.',
  },
];

export const INSIGHT_THEMES = [
  'Captação de recursos',
  'Gestão de projetos',
  'Políticas públicas',
  'Inovação aberta',
  'Startups',
  'Inteligência artificial',
  'Transformação digital',
];

export const INSIGHTS: InsightArticle[] = [
  {
    id: 'do-desafio-ao-projeto-financiavel',
    title: 'Do desafio ao projeto financiável',
    category: 'Framework',
    themes: ['Captação de recursos', 'Gestão de projetos'],
    status: 'rascunho',
    date: null,
    readMin: 4,
    excerpt:
      'Por que tantas propostas de fomento começam pelo edital e terminam sem aderência, e como inverter a ordem.',
    body: [
      {
        h: 'O erro comum',
        p: 'Muitas organizações abrem o edital, gostam do valor e tentam encaixar um projeto. O resultado costuma ser uma proposta que responde ao formulário, mas não demonstra o desafio tecnológico, o risco ou o impacto que o financiador procura.',
      },
      {
        h: 'Inverter a ordem',
        p: 'O caminho mais sólido começa pelo problema: evidências, stakeholders e resultado esperado. Depois vem o desenho do projeto, com escopo, plano de trabalho, orçamento e riscos. Só então se busca o instrumento, checando regra a regra se o projeto é elegível.',
      },
      {
        h: 'Aderência é uma análise, não uma opinião',
        p: 'Cada chamada define público, porte, temas, contrapartidas e documentos. Um checklist de elegibilidade feito antes da redação economiza semanas de trabalho em propostas que não passariam da triagem.',
      },
      {
        h: 'Na prática',
        p: 'O framework de estruturação desta plataforma organiza esse caminho em seis fases, do Discovery à avaliação de impacto, e o Funding Hub mostra como acompanhar oportunidades em um pipeline.',
      },
    ],
  },
  {
    id: 'cpsi-comprar-o-problema',
    title: 'CPSI: contratar pelo problema, não pela solução',
    category: 'Análise',
    themes: ['Políticas públicas', 'Inovação aberta', 'Startups'],
    status: 'rascunho',
    date: null,
    readMin: 5,
    excerpt:
      'O Marco Legal das Startups permite que o poder público descreva o problema e os resultados esperados e deixe o mercado propor caminhos.',
    body: [
      {
        h: 'Uma mudança de lógica',
        p: 'Na contratação tradicional, o órgão especifica o que quer comprar. A Lei Complementar nº 182/2021 abriu outro caminho: o edital pode se limitar a indicar o problema e os resultados esperados, e as soluções são avaliadas por critérios como potencial de resolver o problema e viabilidade.',
      },
      {
        h: 'Teste antes de escala',
        p: 'O Contrato Público para Solução Inovadora tem vigência limitada a 12 meses, prorrogável por mais 12. É um contrato de teste. Se a solução funcionar, a lei permite um contrato de fornecimento posterior, nas condições que ela define.',
      },
      {
        h: 'Onde as iniciativas tropeçam',
        p: 'Desafios mal descritos, sem linha de base nem indicador, e pouca inteligência de mercado antes do edital. A etapa de Problem Discovery e a de Market Intelligence costumam definir o sucesso do processo.',
      },
      {
        h: 'Cuidados',
        p: 'Este texto é informativo e não substitui a análise jurídica do órgão, que deve verificar a legislação aplicável e normas locais.',
      },
    ],
  },
  {
    id: 'ia-comeca-pelo-processo',
    title: 'IA nas organizações começa pelo processo',
    category: 'Opinião',
    themes: ['Inteligência artificial', 'Transformação digital'],
    status: 'rascunho',
    date: null,
    readMin: 3,
    excerpt:
      'Antes de escolher a ferramenta, mapeie o processo, os dados disponíveis e o indicador que vai provar valor.',
    body: [
      {
        h: 'Ferramenta não é estratégia',
        p: 'A pressão por usar IA leva muitas equipes a começar pela ferramenta. Sem um processo mapeado e uma linha de base, fica impossível saber se o piloto gerou valor.',
      },
      {
        h: 'Três perguntas',
        p: 'Qual processo tem dor clara e volume relevante? Que dados existem e quem responde por eles? Qual indicador vai mostrar que funcionou? Com essas respostas, a escolha da tecnologia fica mais simples.',
      },
      {
        h: 'Pessoas e regras',
        p: 'Capacitação e diretrizes de uso responsável fazem parte do projeto desde o início, não depois do piloto.',
      },
    ],
  },
];
