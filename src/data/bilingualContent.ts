import {
  CPSI_DEMO,
  EXPERIENCES,
  FRAMEWORKS,
  FUNDING_DATA,
  INSIGHTS,
  LAB_ITEMS,
  PM_DEMO,
  PROFILE,
  PROJECTS,
  SERVICES,
  SERVICES_DISCLAIMER,
  type ExperienceItem,
  type FundingOpportunity,
  type InsightArticle,
  type LabItem,
  type PhaseItem,
  type PillarItem,
  type ProfileMetric,
  type ProjectCase,
  type ServiceOffering,
} from './portfolioData';
import type { Language } from '../i18n/LanguageContext';

export const SERVICE_CONTACT_TYPE_INDEX: Record<string, number> = {
  'innovation-diagnostic': 0,
  'innovation-strategy': 0,
  'open-innovation': 0,
  'digital-transformation': 1,
  'digital-ai': 0,
  'project-structuring': 2,
  'portfolio-management': 2,
  'business-development': 5,
  'market-intelligence': 5,
  'funding-strategy': 3,
  'public-innovation': 4,
  'cpsi-advisory': 4,
};

const EN_METRICS: ProfileMetric[] = [
  {
    value: '5+',
    label: 'years in strategic project management, UX/UI, transformation, and innovation',
    source: 'CV · Professional summary',
  },
  {
    value: '1,229',
    label: 'competitors in Grand Prix Latam, with São Paulo state focal coordination',
    source: 'CV · SENAI-SP, 2024',
  },
  {
    value: '110',
    label: 'team members mobilized in Inoovathon, the 1st innovation event at Escola Online SENAI',
    source: 'CV · SENAI-SP',
  },
  {
    value: '3',
    label: 'levels of government in institutional articulation (municipal, state, and federal)',
    source: 'CV · SENAI-RR',
  },
  {
    value: '5',
    label: 'progressive roles since 2021, from web design/UX to technology leadership and business dev',
    source: 'CV · Career history',
  },
  {
    value: '2',
    label: 'postgraduate degrees: Public Management (IFSC) and Agility, Startups & Innovation (PUCPR)',
    source: 'CV · Education',
  },
];

const EN_PILLARS: PillarItem[] = [
  {
    code: '01',
    title: 'UX/UI & Strategic Design',
    color: 'var(--p4)',
    text: 'User research, information architecture, design systems, prototyping, and usability validation tied directly to product strategy.',
    target: { section: 'uxui' },
  },
  {
    code: '02',
    title: 'Innovation Consulting',
    color: 'var(--p1)',
    text: '11-dimension maturity diagnostics, strategy, open innovation, digital transformation, and applied AI focused on feasibility and value.',
    target: { section: 'consulting', consultingTab: 'services' },
  },
  {
    code: '03',
    title: 'Project Management & PMO',
    color: 'var(--p2)',
    text: 'Strategic PMO, portfolio, and program governance with Scrum, Kanban, and PMBOK across scope, risk, budget, and stakeholders.',
    target: { section: 'lab', labTab: 'pmo' },
  },
  {
    code: '04',
    title: 'Structuring, Funding & CPSI',
    color: 'var(--p3)',
    text: 'From challenge to fundable project: scope, budget, FINEP, BNDES, EMBRAPII, FAPESP, Lei do Bem, and public innovation (CPSI).',
    target: { section: 'consulting', consultingTab: 'funding' },
  },
];

const EN_ABOUT = {
  vision:
    'Connect UX/UI design, strategic thinking, innovation ecosystems, and rigorous project execution so organizations turn real challenges into sustainable, fundable solutions.',
  interests: [
    'UX/UI & Strategic Design',
    'Innovation Consulting',
    'Open Innovation',
    'Project & Portfolio Management (PMO)',
    'FINEP & R&D Funding',
    'Public Innovation (CPSI)',
    'Digital Transformation & Applied AI',
    'Business Development',
  ],
  narrative: [
    {
      phase: '2021 – 2022 · Foundation in Design & Digital Media',
      title: 'Web design, multimedia, and user-centered digital experiences',
      text: 'Started at SENAI-SP designing web experiences and audiovisual content for online education, building practical fluency in HTML, CSS, JavaScript, Bootstrap, and visual communication.',
    },
    {
      phase: '2022 – 2024 · Front-End Engineering & Project Delivery',
      title: 'Scaling interfaces with React.js and structured agile management',
      text: 'Progressed to Front-End Development and Project Management at Escola Online SENAI-SP, organizing continuous production with Kanban and Asana and creating the 1st Inoovathon (110 participants).',
    },
    {
      phase: '2024 – 2025 · Open Innovation at State Scale',
      title: 'São Paulo state focal point for SAGA SENAI Open Innovation',
      text: 'Coordinated open innovation programs across SENAI-SP units, trained mentors statewide, supported Grand Prix Latam (1,229 competitors), and mentored teams at EXPOMAFE and hackathons.',
    },
    {
      phase: '2025 – 2026 · Technology Leadership, R&D Funding & Public Articulation',
      title: 'Restructuring STI/SENAI-RR, Lei do Bem, and multi-tier public articulation',
      text: 'Led technology and innovation structuring in Roraima, articulated initiatives across municipal, state, and federal institutions, supported FAPESP/FINEP/R&D funding, and served as Lei do Bem Ambassador (CNI/MCTI).',
    },
    {
      phase: '05/2026 – present · Business Development & Digital Platforms',
      title: 'Bridging technology, market intelligence, and strategic partnerships',
      text: 'Currently driving business development and commercial representation of digital platforms at Baruk Tecnologia e Inovação, connecting clients, strategic partners, investors, and accelerators.',
    },
  ],
  education: [
    {
      title: 'Postgraduate Specialization in Public Management',
      org: 'IFSC — Federal Institute of Santa Catarina',
      period: 'Completed',
    },
    {
      title: 'Postgraduate Specialization in Agility, Startups & Innovation',
      org: 'PUCPR — Pontifical Catholic University of Paraná',
      period: 'Completed',
    },
    {
      title: 'Bachelor / Technologist Degree in Technology & Management',
      org: 'Documented in CV',
      period: 'Completed',
    },
  ],
  certifications: [
    { title: 'Lei do Bem Ambassador (R&D Tax Incentives)', org: 'CNI / MCTI', year: '2025' },
    { title: 'Agile & Project Management Practices (Scrum / Kanban / PMBOK)', org: 'Applied practice & training', year: '2022–2025' },
    { title: 'Open Innovation & Mentor Facilitation', org: 'SENAI-SP / SAGA SENAI', year: '2024' },
  ],
  recognitions: [
    { title: 'Local Winner', context: 'NASA Space Apps Challenge', year: '2023' },
    { title: '2nd Place', context: 'Hackathon ADESAMPA 50+', year: '2023' },
    { title: 'Facilitator', context: 'Climathon ADESAMPA', year: '2024' },
    { title: 'Team Mentor', context: 'NASA Space Apps Challenge & EXPOMAFE', year: '2025' },
  ],
  languages: [
    { name: 'Portuguese', level: 'Native' },
    { name: 'English', level: 'Professional working proficiency' },
  ],
  competencies: [
    {
      group: 'UX/UI & Strategic Design',
      items: [
        'User Research',
        'User Journey Mapping',
        'Information Architecture',
        'Wireframing & Prototyping',
        'Design Systems & Tokens',
        'Figma',
        'Usability Testing',
        'Digital Accessibility (WCAG)',
        'Product Discovery',
      ],
    },
    {
      group: 'Innovation Consulting & Ecosystems',
      items: [
        'Innovation Maturity Diagnostics',
        'Open Innovation Programs',
        'Hackathons & Ideathons',
        'Design Thinking & Design Sprint',
        'Mentor Training & Facilitation',
        'Public Innovation & CPSI',
      ],
    },
    {
      group: 'Project Management, Funding & Governance',
      items: [
        'Strategic PMO',
        'PMBOK, Scrum & Kanban',
        'Project Structuring & WBS',
        'FINEP, FAPESP & R&D Grants',
        'Lei do Bem Tax Incentives',
        'Risk & Stakeholder Management',
      ],
    },
    {
      group: 'Business, Market & Technology',
      items: [
        'Business Development (B2B)',
        'Market Intelligence & Benchmarking',
        'Institutional Articulation',
        'Digital Transformation',
        'Applied AI Prototyping',
        'Front-End Architecture (React / TS)',
      ],
    },
  ],
  methodologies: PROFILE.about.methodologies,
  technologies: PROFILE.about.technologies,
};

const EN_EXPERIENCES: Record<string, Partial<ExperienceItem>> = {
  baruk: {
    role: 'Business Development & Commercial Representation',
    period: '05/2026 – present',
    sector: 'Technology, Digital Platforms & Innovation',
    context:
      'Commercial structuring and strategic business development for digital products and technology platforms, bridging enterprise clients, partners, investors, and ecosystem players.',
    responsibilities: [
      'Commercial representation and B2B positioning of digital platforms and software solutions',
      'Market intelligence, opportunity structuring, and tailored executive proposals',
      'Articulation with strategic partners, accelerators, clients, and investors',
    ],
    results: [
      'Structured commercial narrative and partnership pipeline for digital technology offerings',
    ],
    competencies: ['Business Development', 'Market Intelligence', 'Strategic Partnerships', 'Product Positioning'],
  },
  'senai-rr': {
    role: 'Technology & Innovation Coordinator / Area Lead',
    period: '08/2025 – 04/2026',
    sector: 'Industrial Innovation, R&D Funding & Public Articulation',
    context:
      'Restructuring of Technology and Innovation Services (STI) at SENAI Roraima, connecting industrial productivity programs, R&D funding instruments, and multi-level public articulation.',
    responsibilities: [
      'Restructured STI innovation workflows, project portfolio, and technical delivery governance',
      'Institutional articulation across municipal, state, and federal government tiers',
      'Supported project structuring for R&D funding (FAPESP, FINEP, PDI) and Brasil Mais Produtivo',
      'Represented industrial R&D tax incentives as Lei do Bem Ambassador (CNI / MCTI)',
    ],
    results: [
      'Institutional articulation established across all 3 levels of government (municipal, state, federal)',
      'Structured STI service workflows and industrial innovation project pipeline',
    ],
    competencies: ['Technology Leadership', 'Project Structuring', 'R&D Funding', 'Public Articulation', 'Lei do Bem'],
  },
  'senai-sp-oi': {
    role: 'Open Innovation State Focal Point — SAGA SENAI',
    period: '08/2024 – 08/2025',
    sector: 'Open Innovation & Industrial Ecosystems',
    context:
      'Statewide focal coordination of the SAGA SENAI Innovation Program across São Paulo units, connecting students, mentors, industry challenges, and Latin American innovation marathons.',
    responsibilities: [
      'Acted as São Paulo state focal point for open innovation programs across SENAI-SP units',
      'Coordinated statewide participation in Grand Prix Latam and innovation marathons',
      'Designed and delivered mentor training across units and mentored teams at EXPOMAFE',
    ],
    results: [
      '1,229 competitors mobilized in Grand Prix Latam with São Paulo state focal coordination',
      'Expanded network of trained open innovation mentors across SENAI-SP units',
    ],
    competencies: ['Open Innovation', 'Ecosystem Articulation', 'Mentor Training', 'Program Management'],
  },
  'senai-sp-online': {
    role: 'Front-End Developer & Project Manager — Escola Online SENAI',
    period: '08/2022 – 08/2024',
    sector: 'EdTech, UX/UI & Digital Transformation',
    context:
      'Built digital learning interfaces and internal web systems while managing continuous delivery workflows with Kanban and Asana and launching internal innovation initiatives.',
    responsibilities: [
      'Developed responsive UX/UI interfaces for online courses and internal systems in React.js and front-end stack',
      'Managed multidisciplinary production workflows using Kanban, Scrum, and Asana',
      'Conceived and coordinated Inoovathon, the 1st innovation event of Escola Online SENAI',
    ],
    results: [
      '110 employees mobilized in the 1st Inoovathon at Escola Online SENAI',
      'Consolidated front-end engineering practices alongside agile project governance',
    ],
    competencies: ['UX/UI Design', 'Front-End Development', 'Agile Project Management', 'Intrapreneurship'],
  },
  'senai-sp-web': {
    role: 'Web Designer & Digital Multimedia Producer',
    period: '11/2021 – 08/2022',
    sector: 'Digital Education & Web Design',
    context:
      'Designed digital learning experiences, course interfaces, and audiovisual instructional media for SENAI-SP online education programs.',
    responsibilities: [
      'Created responsive web layouts and interactive learning pages with HTML, CSS, JavaScript, and Bootstrap',
      'Produced audiovisual and digital instructional assets aligned with pedagogical teams',
    ],
    results: [
      'Built core UX/UI and front-end foundation leading to promotion into front-end development and project management',
    ],
    competencies: ['Web Design', 'UI Layout', 'Digital Instructional Design', 'Audiovisual Production'],
  },
};

const EN_PROJECTS: Record<string, Partial<ProjectCase>> = {
  'saga-senai': {
    title: 'São Paulo State Open Innovation Focal Point — SAGA SENAI',
    summary:
      'Statewide focal coordination of open innovation initiatives across SENAI-SP units, linking mentors, teams, and industry challenges.',
    context:
      'The SAGA SENAI Innovation Program spans numerous SENAI-SP schools and open innovation marathons requiring cohesive alignment between local units, mentors, and organizers.',
    challenge:
      'Maintain consistent execution standards and clear guidance across distributed units through a single statewide coordination channel.',
    problem:
      'How to enable distributed schools across São Paulo to run open innovation challenges with consistent mentoring and governance?',
    objectives: [
      'Centralize statewide focal coordination for SAGA SENAI',
      'Support local units executing innovation marathons and challenges',
      'Strengthen the statewide network of mentors and facilitators',
    ],
    approach:
      'Combined single-point state coordination with hands-on mentor training programs and direct mentoring during innovation marathons.',
    methodology: ['Open Innovation', 'Design Thinking', 'Innovation Marathons & Hackathons'],
    stakeholders: ['SENAI-SP Units', 'Mentors & Facilitators', 'Competing Teams', 'Industry Partners'],
    role: 'State focal point for open innovation, mentor trainer, and marathon mentor.',
    deliverables: ['Statewide focal coordination', 'Mentor training sessions', 'Challenge & marathon execution support'],
    outcomes: ['Coordinated statewide alignment across units and strengthened the mentor network'],
    lessons: 'Clear playbooks and trained local mentors multiply open innovation reach far more effectively than centralized micromanagement.',
  },
  'grand-prix-latam': {
    title: 'Grand Prix Latam — Statewide Innovation Marathon',
    summary:
      'São Paulo state focal coordination in an international open innovation marathon engaging 1,229 competitors.',
    context:
      'Grand Prix Latam brings together multidisciplinary teams to tackle real industrial challenges under tight marathon deadlines.',
    challenge:
      'Align logistics, communication, mentoring, and unit participation across São Paulo at international event scale.',
    problem:
      'How to coordinate high-volume statewide participation while keeping teams guided from challenge framing to final pitch?',
    objectives: ['Mobilize and coordinate São Paulo participation', 'Ensure mentoring support throughout the marathon'],
    approach: 'Structured unit communication, mentor activation, and continuous operational support during the challenge.',
    methodology: ['Open Innovation', 'Design Sprint', 'Rapid Prototyping'],
    stakeholders: ['1,229 Competitors', 'SENAI-SP Units', 'Mentors', 'Event Organizers'],
    role: 'São Paulo state focal point and open innovation articulation lead.',
    deliverables: ['Statewide mobilization & coordination', 'Operational and mentoring support'],
    outcomes: ['1,229 competitors engaged in Grand Prix Latam with São Paulo state focal support'],
    metrics: [{ value: '1,229', label: 'competitors in Grand Prix Latam (2024)' }],
    lessons: 'Pre-event alignment with local focal points is decisive for smooth execution at large-scale marathons.',
  },
  inoovathon: {
    title: 'Inoovathon — 1st Innovation Event at Escola Online SENAI',
    summary:
      'Conceived and coordinated the first internal innovation marathon at Escola Online SENAI, mobilizing 110 employees.',
    context:
      'Escola Online SENAI wanted to foster intrapreneurship and collaborative problem-solving across technical, pedagogical, and operational staff.',
    challenge:
      'Design and run an inaugural internal innovation marathon from scratch with high participation and practical alignment.',
    problem:
      'How to engage multidisciplinary staff in proposing viable improvements to online education processes and digital experiences?',
    objectives: ['Design the inaugural marathon format', 'Mobilize cross-functional teams', 'Guide ideas toward structured pitches'],
    approach: 'Combined Design Thinking dynamics, clear challenge framing, facilitation, and executive presentation.',
    methodology: ['Design Thinking', 'Intrapreneurship', 'Facilitation', 'UX/Ideation'],
    stakeholders: ['110 Employees', 'Escola Online Leadership', 'Pedagogical & Tech Teams'],
    role: 'Creator, organizer, and facilitator of the 1st Inoovathon.',
    deliverables: ['Event format & challenge playbook', 'Full facilitation & team guidance', 'Structured pitch showcase'],
    outcomes: ['110 employees mobilized in the inaugural internal innovation event'],
    metrics: [{ value: '110', label: 'employees mobilized (1st edition)' }],
    lessons: 'Internal innovation thrives when challenges connect directly to daily bottlenecks felt by staff.',
  },
  'reestruturacao-senai-rr': {
    title: 'Restructuring Technology & Innovation Services (SENAI-RR)',
    summary:
      'Led restructuring of the technology and innovation area in Roraima, integrating portfolio governance, R&D funding, and 3-tier public articulation.',
    context:
      'Technology and Innovation Services (STI) in Roraima required structured processes, clearer project governance, and stronger links with regional industry and public institutions.',
    challenge:
      'Organize operational delivery, build a fundable project pipeline, and articulate institutional partnerships simultaneously.',
    problem:
      'How to elevate STI maturity so industrial innovation projects move smoothly from diagnosis to funded execution?',
    objectives: [
      'Restructure STI workflows and project management practices',
      'Build institutional partnerships across municipal, state, and federal tiers',
      'Prepare technical projects for R&D funding calls',
    ],
    approach: 'Applied PMO governance, structured project scoping, and continuous institutional dialogue across public and industrial stakeholders.',
    methodology: ['PMO Governance', 'Project Structuring', 'Institutional Articulation'],
    stakeholders: ['SENAI-RR Leadership', 'Local Industry', 'Municipal, State & Federal Agencies'],
    role: 'Technology & Innovation Coordinator / Area Lead.',
    deliverables: ['Restructured STI operating workflows', 'Project portfolio governance', 'Multi-tier institutional articulations'],
    outcomes: ['Articulated initiatives across all 3 levels of government and structured regional STI operations'],
    metrics: [{ value: '3', label: 'tiers of government articulated (municipal, state, federal)' }],
    lessons: 'In regional ecosystems, institutional trust and technical project clarity go hand in hand.',
  },
  'brasil-mais-produtivo': {
    title: 'Brasil Mais Produtivo — Industrial Productivity Support',
    summary:
      'Supported execution and coordination of industrial productivity and digital maturity initiatives for regional enterprises.',
    context:
      'Small and medium industrial companies need practical operational improvements and digital adoption to boost competitiveness.',
    challenge: 'Connect technical consulting delivery with company realities and national program milestones.',
    problem: 'How to ensure SMEs translate productivity diagnostics into tangible operational execution?',
    objectives: ['Support regional delivery of Brasil Mais Produtivo', 'Align technical teams, schedules, and company follow-up'],
    approach: 'Structured project follow-up, stakeholder coordination, and alignment with program guidelines.',
    methodology: ['Project Management', 'Lean & Industrial Productivity', 'Digital Maturity'],
    stakeholders: ['Industrial SMEs', 'SENAI Technical Consultants', 'Program Partners'],
    role: 'Coordination and project structuring support within STI.',
    deliverables: ['Program operational alignment', 'Company engagement and progress tracking'],
    outcomes: ['Supported industrial modernization initiatives linked to national productivity goals'],
    lessons: 'Clear scope and close follow-up keep industrial SMEs committed through implementation.',
  },
  'jni-lei-do-bem': {
    title: 'Lei do Bem Ambassador & R&D Funding Articulation',
    summary:
      'Acted as Lei do Bem Ambassador (CNI/MCTI) and supported technical structuring for FAPESP, FINEP, and PDI funding.',
    context:
      'Many innovative companies underutilize Brazil’s R&D tax incentives and non-reimbursable funding calls due to technical and eligibility barriers.',
    challenge: 'Demystify eligibility criteria and organize technical documentation so projects match funding instruments.',
    problem: 'How to bridge innovative technical work with strict public funding and tax-incentive requirements?',
    objectives: ['Disseminate Lei do Bem best practices with CNI/MCTI', 'Support technical alignment for FAPESP, FINEP, and PDI'],
    approach: 'Rule-by-rule eligibility screening, technical scoping, and ecosystem awareness sessions.',
    methodology: ['Funding Intelligence', 'Eligibility Screening', 'Project Structuring'],
    stakeholders: ['Innovative Companies', 'CNI / MCTI', 'FAPESP / FINEP Ecosystem'],
    role: 'Lei do Bem Ambassador and R&D funding structuring specialist.',
    deliverables: ['Awareness & guidance on Lei do Bem', 'Technical support for funding opportunities'],
    outcomes: ['Strengthened regional understanding of R&D tax incentives and public innovation grants'],
    lessons: 'Auditing eligibility before writing saves teams weeks of effort and dramatically improves proposal quality.',
  },
  'baruk-bizdev': {
    title: 'Business Development & Digital Platforms — Baruk',
    summary:
      'Commercial representation, market intelligence, and strategic partnerships for digital products and platforms.',
    context:
      'Technology companies need crisp commercial positioning and ecosystem partnerships to turn technical capabilities into B2B traction.',
    challenge: 'Translate complex digital solutions into clear executive value propositions for enterprise and institutional buyers.',
    problem: 'How to structure commercial expansion and strategic alliances for digital platforms?',
    objectives: ['Represent digital products commercially', 'Develop partnerships with clients, investors, and accelerators'],
    approach: 'Combined market intelligence, executive storytelling, consultative discovery, and ecosystem networking.',
    methodology: ['Business Development', 'Market Intelligence', 'Consultative Sales'],
    stakeholders: ['Enterprise Clients', 'Technology Partners', 'Investors & Accelerators'],
    role: 'Business Development & Commercial Representative.',
    deliverables: ['Commercial value narratives', 'Strategic partnership pipeline', 'Market opportunity mapping'],
    outcomes: ['Ongoing commercial representation and ecosystem relationship expansion'],
    lessons: 'Understanding both UX/technology and executive decision criteria accelerates B2B trust.',
  },
  'formacao-mentores': {
    title: 'Mentor Training & EXPOMAFE Idea Challenge',
    summary:
      'Trained open innovation mentors across São Paulo units and mentored teams at the EXPOMAFE Idea Challenge.',
    context:
      'Scaling open innovation requires capable local facilitators who can guide teams through problem framing, prototyping, and pitching.',
    challenge: 'Equip educators and specialists with practical facilitation tools rather than purely theoretical concepts.',
    problem: 'How to build consistent mentoring capacity across multiple units and high-visibility industrial fairs?',
    objectives: ['Train innovation mentors across SENAI-SP units', 'Mentor teams during EXPOMAFE Idea Challenge'],
    approach: 'Practical workshops combining Design Thinking, challenge coaching, and real-time feedback during live events.',
    methodology: ['Mentor Facilitation', 'Design Thinking', 'Open Innovation'],
    stakeholders: ['SENAI-SP Educators & Mentors', 'EXPOMAFE Teams', 'Industrial Visitors'],
    role: 'Mentor trainer and live event mentor.',
    deliverables: ['Statewide mentor training sessions', 'Hands-on team mentoring at EXPOMAFE'],
    outcomes: ['Trained facilitators across multiple units across São Paulo state'],
    lessons: 'Good mentors ask sharper questions about the problem instead of handing teams premature answers.',
  },
  'interfaces-ead': {
    title: 'UX/UI Interfaces for Online Education & Internal Systems',
    summary:
      'Designed and coded web experiences for online courses and internal systems, evolving from HTML/CSS/Bootstrap to React.js.',
    context:
      'Continuous production of vocational e-learning courses and internal web tools required clear, consistent, responsive interfaces.',
    challenge: 'Deliver reliable usability and visual consistency under continuous course production deadlines.',
    problem: 'How to deliver cohesive digital learning interfaces on schedule across multiple concurrent courses?',
    objectives: [
      'Design web experiences for online courses',
      'Develop interfaces for internal web systems',
      'Produce audiovisual and interactive instructional assets',
    ],
    approach: 'Combined UX/UI design and front-end engineering with Kanban and Asana workflow governance.',
    methodology: ['UX/UI Design', 'Kanban', 'Scrum', 'Front-End Engineering'],
    stakeholders: ['Online Students', 'Pedagogical Teams', 'Internal Staff'],
    role: 'Web Designer, later promoted to Front-End Developer & Project Manager.',
    deliverables: ['Course web experiences', 'Internal system interfaces', 'Audiovisual learning assets'],
    outcomes: ['Progressed from web design to front-end engineering and agile project management'],
    lessons: 'Speaking both design and front-end code eliminates translation friction and protects UI quality.',
  },
  'nasa-space-apps': {
    title: 'NASA Space Apps Challenge — Winner & Mentor',
    summary: 'Local Winner in 2023 as a competitor and team mentor in 2025.',
    context: 'International open-data hackathon where teams build rapid solutions to space and Earth challenges.',
    challenge: 'Frame a compelling problem, prototype a coherent solution in 48 hours, and later coach new teams through the same pressure.',
    problem: 'How to transform an open global challenge into a clear, testable prototype within one weekend?',
    objectives: ['Compete effectively in the 2023 local stage', 'Mentor multidisciplinary teams in 2025'],
    approach: 'Rapid problem framing, focused UX storytelling, prototyping, and structured pitch coaching.',
    methodology: ['Hackathon', 'Rapid Prototyping', 'Mentoring'],
    stakeholders: ['Competing Teams', 'Local Organizing Committee'],
    role: 'Competitor (2023) and Team Mentor (2025).',
    deliverables: ['Winning local-stage solution (2023)', 'Team mentoring (2025)'],
    outcomes: ['Local Winner 2023', 'Mentor in 2025'],
    lessons: 'Clarity of problem framing and narrative beats feature bloat in time-boxed innovation.',
  },
  adesampa: {
    title: 'ADESAMPA 50+ Hackathon & Climathon',
    summary: '2nd Place at ADESAMPA 50+ Hackathon (2023) and Facilitator at ADESAMPA Climathon (2024).',
    context: 'Public-interest innovation marathons promoted by São Paulo’s municipal economic development agency.',
    challenge: 'Design practical social and climate solutions tailored to urban public realities in hackathon format.',
    problem: 'How to co-create actionable solutions for inclusion and urban climate challenges with diverse teams?',
    objectives: ['Build a viable solution for the 50+ audience (2023)', 'Facilitate climate innovation teams (2024)'],
    approach: 'User-centered discovery, rapid ideation, and collaborative facilitation.',
    methodology: ['Hackathon', 'Design Thinking', 'Facilitation'],
    stakeholders: ['ADESAMPA', 'Participating Teams', 'Public Mentors'],
    role: 'Competitor (2023) and Facilitator (2024).',
    deliverables: ['2nd-place hackathon solution', 'Climathon team facilitation'],
    outcomes: ['2nd Place at Hackathon ADESAMPA 50+ (2023)', 'Facilitator at Climathon (2024)'],
    lessons: 'Empathy with citizens and realistic implementation constraints distinguish viable civic solutions.',
  },
  'centro-cultural-veras': {
    title: 'Centro Cultural Veras — Institutional Website',
    summary: 'End-to-end UX/UI design and front-end build of the cultural center website, from ideation to live launch.',
    context: 'An independent cultural center needed its own digital home to share programming and identity.',
    challenge: 'Carry a complete web project independently from early concept and prototypes through production launch.',
    problem: 'How to present the cultural center’s identity and agenda clearly on a fast, maintainable website?',
    objectives: ['Design, prototype, build, and launch the institutional website'],
    approach: 'Discovery, structural wireframes, visual prototyping, responsive front-end development, and deployment.',
    methodology: ['UX/UI Design', 'Prototyping', 'Front-End Development'],
    stakeholders: ['Centro Cultural Veras'],
    role: 'Web Designer and Front-End Developer.',
    deliverables: ['Published institutional website'],
    outcomes: ['Website launched and live in production'],
    lessons: 'Owning the entire design-to-code loop creates crisp scope discipline and clean visual fidelity.',
  },
};

const EN_SERVICES: Record<string, Partial<ServiceOffering>> = {
  'innovation-diagnostic': {
    title: 'Innovation Diagnostic',
    short: '11-dimension maturity assessment, priority gaps, and action roadmap.',
    problem:
      'The organization wants to innovate but lacks an objective baseline of its maturity gaps across culture, governance, data, and execution.',
    audience: ['Industrial & mid-size companies', 'Tech & education institutions', 'Newly formed innovation teams'],
    objective: 'Establish an evidence-based maturity baseline and prioritize high-leverage structural improvements.',
    approach: '11-dimension maturity radar, leadership interviews, portfolio audit, and executive readout.',
    steps: ['Immersion', 'Interviews', '11D Assessment', 'Gap Analysis', 'Action Plan'],
    deliverables: ['11D Maturity Radar', 'Priority Gaps Report', '90/180-Day Evolution Plan'],
    benefits: ['Shared executive visibility', 'Focus on real bottlenecks', 'Empirical foundation for strategy'],
  },
  'innovation-strategy': {
    title: 'Innovation Strategy',
    short: 'Innovation thesis, horizons, prioritization matrix, roadmap, and governance.',
    problem:
      'Scattered innovation efforts drain budget and energy without clear strategic alignment or transparent decision rules.',
    audience: ['Executive boards', 'Innovation & R&D leaders', 'Scaling organizations'],
    objective: 'Bring thematic focus, objective prioritization, and lightweight governance to the innovation portfolio.',
    approach: 'Executive workshops, innovation horizon mapping, prioritization criteria, and 9-step roadmap design.',
    steps: ['Landscape', 'Opportunities', 'Innovation Thesis', 'Prioritization', 'Roadmap', 'Governance'],
    deliverables: ['Strategic Roadmap', 'Prioritization Matrix', 'Governance Model', 'KPI Scorecard'],
    benefits: ['Explicit shared priorities', 'Predictable decision cadence', 'Aligned strategy and budget'],
  },
  'open-innovation': {
    title: 'Open Innovation',
    short: 'Challenge framing, startup/ICT scouting, marathons, PoCs, and partnerships.',
    problem:
      'Difficulty translating internal pains into clear external challenges, screening startups/ICTs, and running safe pilots.',
    audience: ['Industries', 'Service enterprises', 'Innovation hubs & programs'],
    objective: 'Build a repeatable open innovation pipeline from challenge framing to validated PoC and scale.',
    approach: '7-step Challenge -> Scouting -> Selection -> Matchmaking -> PoC -> Validation -> Scale workflow.',
    steps: ['Challenge', 'Scouting', 'Selection', 'Matchmaking', 'PoC', 'Validation', 'Scale'],
    deliverables: ['Challenge Briefs', 'Startup/Solution Map', 'Selection Criteria', 'PoC Plan & Metrics'],
    benefits: ['Structured access to external solutions', 'Risk-controlled PoCs', 'Qualified ecosystem network'],
  },
  'digital-transformation': {
    title: 'Digital Transformation',
    short: 'Digital diagnostic, UX/UI journey redesign, process mapping, and adoption.',
    problem:
      'Fragmented tools, manual workflows, and high-friction interfaces slow teams down and erode user experience.',
    audience: ['Digitalizing enterprises', 'Operations & customer teams', 'Education institutions'],
    objective: 'Modernize workflows and digital products by uniting UX/UI design, process clarity, and technical feasibility.',
    approach: 'Process & journey mapping, user discovery, rapid UX/UI prototyping, and change management.',
    steps: ['Digital Audit', 'Journeys & Flows', 'UX/UI Architecture', 'Prototyping', 'Adoption'],
    deliverables: ['Process & Friction Map', 'UX/UI Prototypes', 'Digitalization Roadmap', 'Change Plan'],
    benefits: ['Less operational rework', 'Cohesive digital experiences', 'Value-first technology choices'],
  },
  'digital-ai': {
    title: 'Applied Artificial Intelligence',
    short: 'High-value AI use cases, rapid prototypes, automation, and safe governance.',
    problem:
      'Pressure to adopt AI without clarity on where real value exists, whether data is ready, or how to govern usage safely.',
    audience: ['Industry & service organizations', 'Product & education teams', 'Technology leaders'],
    objective: 'Prioritize feasible AI use cases, validate via lean prototypes, and establish pragmatic governance.',
    approach: 'Problem before tool: workflow analysis, data readiness check, rapid prototyping, and team enablement.',
    steps: ['Use-Case Discovery', 'Data & Feasibility', 'Rapid Prototype', 'Pilot Validation', 'Governance'],
    deliverables: ['Prioritized AI Backlog', 'Functional Prototypes', 'AI Usage Guidelines', 'Enablement Plan'],
    benefits: ['Pragmatic adoption without hype', 'Validated proof before heavy spend', 'Equipped internal teams'],
  },
  'project-structuring': {
    title: 'Project Structuring',
    short: 'Scope, WBS, budget, timeline, KPIs, and risk architecture ready to execute.',
    problem:
      'Promising ideas or critical challenges stall because they lack a rigorous project structure to earn executive or funder approval.',
    audience: ['Tech & industrial companies', 'Universities & ICTs', 'Public agencies'],
    objective: 'Turn raw challenges into technically sound, budgeted, measurable, and fundable projects.',
    approach: '6-phase framework from Discovery to Impact covering WBS, schedule, budget, risks, and indicators.',
    steps: ['Discovery', 'Strategic Fit', 'Project Design', 'Funding Strategy', 'Execution Plan', 'Impact'],
    deliverables: ['Project Charter', 'WBS & Timeline', 'Line-Item Budget', 'Risk Matrix & KPIs'],
    benefits: ['Defensible project blueprint', 'Risks surfaced pre-kickoff', 'Ready for grants or board review'],
  },
  'portfolio-management': {
    title: 'Portfolio Management & PMO',
    short: 'Strategic PMO, hybrid governance (Scrum, Kanban, PMBOK), and executive tracking.',
    problem:
      'Competing initiatives fight over the same capacity with poor executive visibility into schedules, spend, or risks.',
    audience: ['PMO & innovation offices', 'Technology departments', 'Multi-partner programs'],
    objective: 'Establish lightweight, transparent portfolio governance over milestones, budgets, and risks.',
    approach: 'Pragmatic blend of PMBOK, Scrum, and Kanban paired with executive dashboards and stakeholder rituals.',
    steps: ['Portfolio Audit', 'Roles & Criteria', 'Dashboards & Rituals', 'Risk Tracking', 'Continuous Review'],
    deliverables: ['PMO Governance Model', 'Portfolio Dashboard', 'Kanban & Milestone Flow', 'Executive Reports'],
    benefits: ['Predictable delivery cadence', 'Smarter resource allocation', 'Early intervention on deviations'],
  },
  'business-development': {
    title: 'Business Development',
    short: 'Value proposition, B2B positioning, strategic partnerships, and commercial roadmap.',
    problem:
      'Strong technical products struggle to convert capabilities into crisp executive narratives, alliances, and B2B traction.',
    audience: ['Tech companies', 'B2B startups', 'Institutional business units'],
    objective: 'Structure value propositions, commercial positioning, and strategic ecosystem alliances.',
    approach: 'Grounded in hands-on commercial representation of digital platforms across clients, investors, and accelerators.',
    steps: ['Value Proposition', 'ICP Segmentation', 'Executive Pitch', 'Partnership Funnel', 'Commercial Plan'],
    deliverables: ['Value Proposition Canvas', 'Business Model Canvas', 'Executive Pitch Deck', 'Partnership Roadmap'],
    benefits: ['Clear positioning for buyers', 'High-fit strategic alliances', 'Organized B2B pipeline'],
  },
  'market-intelligence': {
    title: 'Market Intelligence',
    short: 'Sector mapping, competitive benchmarking, trends, and stakeholder matrices.',
    problem:
      'Product, commercial, or investment choices rely on intuition instead of structured market and ecosystem evidence.',
    audience: ['Executive leadership', 'Product & innovation teams', 'Ecosystem institutions'],
    objective: 'Deliver actionable intelligence on markets, competitors, partners, and regulatory/tech openings.',
    approach: 'Structured secondary & exploratory research, competitive benchmarking, and decision-oriented synthesis.',
    steps: ['Research Scope', 'Market Map', 'Benchmarking', 'Stakeholder Matrix', 'Strategic Synthesis'],
    deliverables: ['Sector Market Map', 'Competitive Benchmark', 'Stakeholder Matrix', 'Opportunity Brief'],
    benefits: ['De-risked strategic bets', 'Sharper differentiation', 'Analytical backbone for proposals'],
  },
  'funding-strategy': {
    title: 'Innovation Funding & Grants',
    short: 'FINEP, BNDES, EMBRAPII, FAPESP, CNPq, Lei do Bem, eligibility, and pipeline.',
    problem:
      'Organizations miss grants, soft credit, or R&D tax incentives due to opaque rules, deadlines, or poor proposal fit.',
    audience: ['Innovative enterprises', 'Deep-tech startups', 'ICTs & Sistema S'],
    objective: 'Map matching instruments, audit rule-by-rule eligibility, and manage fundraising as a disciplined pipeline.',
    approach: 'Grounded in FAPESP, FINEP, PDI support and Lei do Bem Ambassador practice—never promising guaranteed approval.',
    steps: ['Instrument Mapping', 'Eligibility Audit', 'Fit Scoring', 'Proposal Structuring', 'Submission & Pipeline'],
    deliverables: ['Funding Landscape Map', 'Weighted Fit Matrix', 'Funding Pipeline', 'Technical Proposal Support'],
    benefits: ['Zero wasted effort on misfit calls', 'Predictable call calendar', 'Stronger technical proposals'],
  },
  'public-innovation': {
    title: 'Public Innovation',
    short: 'Institutional articulation, civic challenges, and territorial impact programs.',
    problem:
      'Public agencies seek service modernization and ecosystem partnerships but face scoping and governance friction.',
    audience: ['Municipalities & state agencies', 'Public enterprises', 'Regional innovation ecosystems'],
    objective: 'Structure public innovation programs and multi-institution partnerships focused on citizen outcomes.',
    approach: 'Public Management postgraduate training (IFSC) combined with municipal, state, and federal articulation.',
    steps: ['Problem Reading', 'Actor Articulation', 'Program Design', 'Governance & KPIs', 'Monitoring'],
    deliverables: ['Public Problem Brief', 'Stakeholder Map', 'Program Blueprint', 'Impact Indicators'],
    benefits: ['Public-interest alignment', 'Faster institutional coordination', 'Transparent delivery tracking'],
  },
  'cpsi-advisory': {
    title: 'CPSI — Public Innovation Procurement',
    short: 'Technical structuring of Public Contracts for Innovative Solutions (LC 182/2021).',
    problem:
      'Public agencies want to test innovative market solutions without pre-specifying the answer, needing solid challenge design.',
    audience: ['City halls', 'State secretariats', 'Public enterprises & foundations'],
    objective: 'Guide the 7 technical stages of CPSI from public problem framing through pilot testing and evaluation.',
    approach: '7-stage CPSI framework aligned with LC 182/2021 and Law 14.133/2021, always paired with agency legal review.',
    steps: ['Problem Discovery', 'Challenge Design', 'Market Intelligence', 'Procurement Structuring', 'Selection', 'Pilot & Scale'],
    deliverables: ['Public Problem Sheet', 'Challenge Statement', 'Market Map', 'Selection Criteria & Pilot Plan'],
    benefits: ['Buy the problem, not a locked spec', 'Structured market dialogue', 'Governed real-world testing'],
  },
};

const EN_DIAGNOSTIC_LABELS: Record<string, { label: string; question: string; rec: string }> = {
  cultura: {
    label: 'Innovation culture',
    question: 'Is experimentation welcomed? Do teams have protected space for new ideas?',
    rec: 'Start with time-boxed ideation cycles tied to real operational pains and visible leadership sponsorship.',
  },
  estrategia: {
    label: 'Strategy',
    question: 'Does innovation have clear themes, targets, and alignment with business strategy?',
    rec: 'Define 2–3 priority strategic themes and explicit selection criteria before opening new initiatives.',
  },
  processos: {
    label: 'Processes',
    question: 'Is there a structured funnel to capture, evaluate, and prioritize ideas and projects?',
    rec: 'Implement a lightweight 4-stage funnel (Capture -> Screening -> Experiment -> Scale) with clear stage gates.',
  },
  governanca: {
    label: 'Governance',
    question: 'Are decision forums, roles, and budgets clearly assigned?',
    rec: 'Establish a monthly decision committee with concise portfolio dashboards and explicit project owners.',
  },
  portfolio: {
    label: 'Portfolio',
    question: 'Are incremental and transformational bets balanced and tracked?',
    rec: 'Inventory active projects by horizon (core, adjacent, transformational) to eliminate hidden resource overlap.',
  },
  pessoas: {
    label: 'People & skills',
    question: 'Are teams trained in design, agility, and structured problem solving?',
    rec: 'Train internal facilitators and pair practical challenges with hands-on mentoring.',
  },
  tecnologia: {
    label: 'Technology & AI',
    question: 'Does the organization absorb, prototype, and adopt new tech pragmatically?',
    rec: 'Prioritize 2–3 measurable process bottlenecks for lean prototypes before committing to large vendor contracts.',
  },
  dados: {
    label: 'Data & metrics',
    question: 'Are decisions backed by reliable data and clear outcome indicators?',
    rec: 'Define baseline metrics before project kickoff and audit data quality early in discovery.',
  },
  aberta: {
    label: 'Open innovation',
    question: 'Does the organization collaborate effectively with startups, ICTs, and hubs?',
    rec: 'Frame one well-scoped operational challenge and run a structured scouting + PoC cycle with clear success KPIs.',
  },
  projetos: {
    label: 'Project structuring',
    question: 'Are initiatives scoped with WBS, schedules, budgets, and risk plans?',
    rec: 'Adopt a standardized 6-phase structuring template so every bet enters execution with clear risks and milestones.',
  },
  funding: {
    label: 'Funding access',
    question: 'Does the organization systematically leverage R&D grants, credit, and tax incentives?',
    rec: 'Map eligible projects against FINEP, FAPESP, EMBRAPII, and Lei do Bem on an annual funding calendar.',
  },
};

export function getLocalizedPortfolio(lang: Language) {
  if (lang === 'pt-BR') {
    return {
      profile: PROFILE,
      experiences: EXPERIENCES,
      projects: PROJECTS,
      services: SERVICES,
      servicesDisclaimer: SERVICES_DISCLAIMER,
      frameworks: FRAMEWORKS,
      fundingData: FUNDING_DATA,
      cpsiDemo: CPSI_DEMO,
      pmDemo: PM_DEMO,
      labItems: LAB_ITEMS,
      insights: INSIGHTS,
    };
  }

  // English localization preserving 100% of verified data structure & IDs
  const profile = {
    ...PROFILE,
    location: 'São Paulo, SP · Brazil',
    tagline: 'UX/UI Design, Innovation Consulting, Projects & Funding',
    headline: 'Bridging UX/UI, strategy, and innovation to turn complex challenges into executable solutions.',
    subheadline:
      'Working at the intersection of UX/UI Design, innovation consulting, strategic project management, digital transformation, applied AI, R&D funding (FINEP, FAPESP, Lei do Bem), and public innovation (CPSI). Over five years connecting industry, technology, education, and the public sector.',
    metrics: EN_METRICS,
    pillars: EN_PILLARS,
    about: EN_ABOUT,
  };

  const experiences = EXPERIENCES.map((e) => ({
    ...e,
    ...(EN_EXPERIENCES[e.id] || {}),
  }));

  const projects = PROJECTS.map((p) => ({
    ...p,
    ...(EN_PROJECTS[p.id] || {}),
  }));

  const services = SERVICES.map((s) => ({
    ...s,
    ...(EN_SERVICES[s.id] || {}),
  }));

  const frameworks = {
    ...FRAMEWORKS,
    diagnostic: {
      ...FRAMEWORKS.diagnostic,
      levels: ['Initial', 'Emerging', 'Structured', 'Integrated', 'Strategic'],
      dimensions: FRAMEWORKS.diagnostic.dimensions.map((d) => ({
        ...d,
        label: EN_DIAGNOSTIC_LABELS[d.id]?.label || d.label,
        question: EN_DIAGNOSTIC_LABELS[d.id]?.question || d.question,
      })),
      recommendations: Object.fromEntries(
        Object.entries(FRAMEWORKS.diagnostic.recommendations).map(([k, v]) => [
          k,
          EN_DIAGNOSTIC_LABELS[k]?.rec || v,
        ])
      ),
      deliverables: [
        '11-Dimension Maturity Radar',
        'Priority Gaps & Bottlenecks Report',
        'Executive Recommendations',
        '90/180-Day Evolution Plan',
      ],
    },
    strategy: FRAMEWORKS.strategy.map((st, idx): PhaseItem => {
      const titles = [
        'Context & Diagnosis',
        'Landscape & Trends',
        'Opportunity Mapping',
        'Innovation Thesis',
        'Portfolio Prioritization',
        'Strategic Roadmap',
        'Governance & Roles',
        'KPIs & Tracking',
        'Implementation & Review',
      ];
      return {
        ...st,
        title: titles[idx] || st.title,
        summary:
          idx === 0
            ? 'Consolidate current maturity, constraints, and strategic business targets.'
            : idx === 4
              ? 'Score initiatives by strategic value, technical feasibility, and resource readiness.'
              : idx === 5
                ? 'Sequence short, medium, and long-term bets with owners and clear milestones.'
                : 'Translate strategic intent into structured decisions, deliverables, and governance cadence.',
      };
    }),
    openInnovation: {
      flow: [
        { t: 'Challenge', d: 'Frame an operational pain with clear success criteria.' },
        { t: 'Scouting', d: 'Map startups, ICTs, and external technologies.' },
        { t: 'Selection', d: 'Evaluate technical fit, maturity, and feasibility.' },
        { t: 'Matchmaking', d: 'Connect internal problem owners with shortlisted solvers.' },
        { t: 'PoC', d: 'Run time-boxed pilot with explicit scope and KPIs.' },
        { t: 'Validation', d: 'Measure pilot outcomes against baseline.' },
        { t: 'Scale', d: 'Decide on contracting, rollout, or strategic partnership.' },
      ],
      services: [
        'Challenge Framing Workshops',
        'Startup & ICT Scouting',
        'Hackathons & Ideathons',
        'Mentor Training',
        'PoC Governance & Metrics',
      ],
    },
    digitalAI: {
      principles: [
        { t: 'Problem before tool', d: 'Map workflow bottlenecks before selecting models or vendors.' },
        { t: 'Data readiness first', d: 'Audit data quality, privacy, and ownership before automating.' },
        { t: 'Lean prototypes', d: 'Validate real value in weeks before committing to enterprise contracts.' },
        { t: 'People & governance', d: 'Define safe usage guidelines and train teams alongside rollout.' },
      ],
      offer: [
        'Digital Maturity Diagnostic',
        'Workflow & UX/UI Redesign',
        'AI Use-Case Prioritization',
        'Functional Prototyping',
        'AI Governance & Team Enablement',
      ],
    },
    business: {
      offer: [
        'B2B Value Proposition & Positioning',
        'Market Intelligence & Sector Mapping',
        'Strategic Partnerships & Ecosystem Articulation',
        'Commercial Representation for Digital Platforms',
        'Executive Pitch & Proposal Structuring',
      ],
      deliverables: [
        'Sector Market Map',
        'Competitive Benchmark',
        'Stakeholder Matrix',
        'Business Model Canvas',
        'Commercial & Partnership Roadmap',
      ],
    },
    structuring: FRAMEWORKS.structuring.map((p, idx): PhaseItem => {
      const enPhases: { title: string; summary: string; outputs: string[]; items: string[] }[] = [
        {
          title: 'Discovery & Framing',
          summary: 'Understand the real operational or technological problem, baseline evidence, and target stakeholders.',
          outputs: ['Problem Statement', 'Evidence Brief', 'Stakeholder Map'],
          items: [
            'Problem framing & root-cause analysis',
            'Baseline evidence & constraints audit',
            'Stakeholder & user needs mapping',
            'Initial technical & business feasibility check',
          ],
        },
        {
          title: 'Strategic Alignment',
          summary: 'Ensure the initiative aligns with organizational goals, innovation thesis, and strategic horizons.',
          outputs: ['Strategic Fit Memo', 'Success Hypotheses', 'Sponsorship Alignment'],
          items: [
            'Alignment with business/institutional goals',
            'Expected value & differentiation thesis',
            'Executive sponsorship validation',
            'Go / No-Go strategic checkpoint',
          ],
        },
        {
          title: 'Project Design (Plan, Budget & Risks)',
          summary: 'Build the full technical work plan: scope, WBS, timeline, line-item budget, KPIs, and risk matrix.',
          outputs: ['Project Charter', 'WBS & Schedule', 'Budget & Risk Matrix'],
          items: [
            'Scope, objectives & deliverables (EAP/WBS)',
            'Phased timeline & critical milestones',
            'Line-item budget & counterpart structure',
            'Risk register, governance roles & KPIs',
          ],
        },
        {
          title: 'Funding Strategy & Eligibility',
          summary: 'Match the structured project to non-reimbursable grants, credit lines, tax incentives, or partnerships.',
          outputs: ['Funding Fit Matrix', 'Eligibility Audit', 'Proposal Package'],
          items: [
            'Instrument mapping (FINEP, BNDES, FAPESP, EMBRAPII, Lei do Bem)',
            'Rule-by-rule eligibility verification',
            'Counterpart & fiscal regularity audit',
            'Technical proposal writing & submission plan',
          ],
        },
        {
          title: 'Implementation & Monitoring',
          summary: 'Execute with hybrid governance (Scrum/Kanban/PMBOK), tracking schedule, budget, and deliverables.',
          outputs: ['PMO Dashboard', 'Sprint/Milestone Reports', 'Change Control Log'],
          items: [
            'Kickoff, team rituals & Kanban cadence',
            'Planned vs. executed budget monitoring',
            'Active risk mitigation & issue resolution',
            'Technical & financial accountability records',
          ],
        },
        {
          title: 'Impact & Evaluation',
          summary: 'Measure delivered outcomes against baseline, capture lessons learned, and decide on scaling.',
          outputs: ['Impact Evaluation', 'Lessons Learned', 'Scale / Next-Cycle Plan'],
          items: [
            'Outcome vs. KPI baseline comparison',
            'Final technical & financial closure report',
            'Lessons learned fed back to Discovery',
            'Scale-up or commercialization decision',
          ],
        },
      ];
      return { ...p, ...(enPhases[idx] || {}) };
    }),
    finep: FRAMEWORKS.finep.map((b, idx): PhaseItem => {
      const enFinep = [
        { title: 'Innovation Merit & Problem', summary: 'Articulate technological novelty, state-of-the-art gap, and technical risk clearly.' },
        { title: 'Objectives & Technical Goals', summary: 'Connect general goal to measurable technical milestones and verification criteria.' },
        { title: 'Methodology & Work Plan', summary: 'Structure R&D work packages, activities, deliverables, and realistic sequencing.' },
        { title: 'Team & ICT Partnerships', summary: 'Demonstrate technical capacity, key roles, and research institute cooperation.' },
        { title: 'Budget & Counterpart', summary: 'Detail eligible cost categories, financial/economic counterpart, and justification.' },
        { title: 'Market & Impact', summary: 'Show commercial viability, scalability, industrial/social impact, and IP strategy.' },
        { title: 'Eligibility & Compliance', summary: 'Audit every call requirement, fiscal standing, and mandatory annex before submission.' },
      ];
      return { ...b, ...(enFinep[idx] || {}) };
    }),
    cpsiLegal: [
      {
        law: 'Complementary Law 182/2021 (Startup Legal Framework)',
        desc: 'Establishes the Public Contract for Innovative Solutions (CPSI), allowing public agencies to procure real-world tests of innovative solutions described by the problem—not a pre-defined specification.',
      },
      {
        law: 'Law 14.133/2021 (New Public Procurement Law)',
        desc: 'Provides complementary procurement principles, competitive dialogue, and governance safeguards for public innovation initiatives.',
      },
      {
        law: 'Technical vs. Legal Boundary',
        desc: 'Consulting focuses on problem discovery, challenge design, market intelligence, technical criteria, and pilot governance—always paired with formal review by the public agency’s legal counsel.',
      },
    ],
    cpsi: FRAMEWORKS.cpsi.map((s, idx): PhaseItem => {
      const enCpsi = [
        { title: 'Problem Discovery', summary: 'Investigate the public pain point, citizen impact, and baseline data before drafting any notice.' },
        { title: 'Challenge Design', summary: 'Frame the challenge strictly around the problem and desired outcomes, leaving solution paths open.' },
        { title: 'Market Intelligence', summary: 'Map startups, tech companies, and ICTs capable of solving the challenge and gauge technical maturity.' },
        { title: 'Procurement Structuring', summary: 'Prepare technical specifications, evaluation criteria, and pilot governance for legal review.' },
        { title: 'Selection', summary: 'Evaluate proposals transparently on innovation merit, feasibility, team, and test plan.' },
        { title: 'Experimentation (Pilot)', summary: 'Execute the real-world test with agreed milestones, risk sharing, and baseline KPI tracking.' },
        { title: 'Evaluation & Scaling', summary: 'Assess pilot results objectively to decide on supply contracting or institutional closure.' },
      ];
      return { ...s, ...(enCpsi[idx] || {}) };
    }),
  };

  const fundingData = {
    ...FUNDING_DATA,
    instrumentTypes: [
      { id: 'nr', label: 'Non-reimbursable Grant', desc: 'Economic grants and R&D calls that do not require repayment, typically paired with counterpart investment.' },
      { id: 'credito', label: 'Innovation Credit', desc: 'Reimbursable financing with preferential rates and grace periods tailored to innovation projects.' },
      { id: 'fiscal', label: 'Tax Incentives', desc: 'Corporate tax deductions on qualifying R&D expenditures, such as Brazil’s Lei do Bem.' },
      { id: 'coop', label: 'ICT–Company Cooperation', desc: 'Co-funded R&D projects executed jointly with accredited research institutes and universities.' },
      { id: 'invest', label: 'Equity Investment', desc: 'Venture capital, CVC, and angel capital aligned with high-growth scalable ventures.' },
      { id: 'programa', label: 'Programs & Calls', desc: 'Public and private innovation calls, acceleration cohorts, and open innovation challenges.' },
    ],
    sources: FUNDING_DATA.sources.map((s) => ({
      ...s,
      desc:
        s.name === 'FINEP'
          ? 'Federal innovation agency operating non-reimbursable grants, innovation credit, and thematic calls.'
          : s.name === 'BNDES'
            ? 'National development bank offering innovation credit lines, industrial modernization, and thematic funds.'
            : s.name === 'EMBRAPII'
              ? 'Continuous-flow co-funding connecting companies with accredited R&D units for technological development.'
              : s.name === 'FAPESP'
                ? 'São Paulo research foundation operating PIPE (small business R&D) and cooperative research programs.'
                : s.name === 'CNPq'
                  ? 'National scientific council supporting research fellowships, R&D networks, and thematic public calls.'
                  : s.name === 'Lei do Bem (MCTI)'
                    ? 'Federal R&D tax incentive for companies under Lucro Real investing in technological innovation.'
                    : 'National industrial innovation programs, open challenges, and regional ecosystem calls.',
    })),
    items: FUNDING_DATA.items.map((item): FundingOpportunity => ({
      ...item,
      modality:
        item.type === 'nr'
          ? 'Non-reimbursable Grant'
          : item.type === 'credito'
            ? 'Innovation Credit'
            : item.type === 'fiscal'
              ? 'Tax Incentive'
              : item.type === 'coop'
                ? 'ICT Cooperation'
                : 'Innovation Program',
      status: item.status === 'Fluxo contínuo' ? 'Continuous flow' : item.status === 'Chamadas periódicas' ? 'Periodic calls' : item.status === 'Anual' ? 'Annual cycle' : item.status,
      objective:
        item.id === 'finep-subvencao'
          ? 'Co-fund high-risk technological R&D in Brazilian companies targeting innovative products or processes.'
          : item.id === 'finep-credito'
            ? 'Finance innovation plans, R&D infrastructure, and product scale-up with competitive credit terms.'
            : item.id === 'embrapii'
              ? 'Share R&D costs and technical risk between companies and accredited EMBRAPII research units.'
              : item.id === 'fapesp-pipe'
                ? 'Support feasibility and technological R&D in small businesses based in São Paulo state.'
                : item.id === 'lei-do-bem'
                  ? 'Provide corporate income tax deductions on qualifying R&D and technological innovation expenses.'
                  : item.id === 'bndes-inovacao'
                    ? 'Support innovation plans, digitalization, and industrial modernization via development credit.'
                    : item.id === 'cnpq-chamadas'
                      ? 'Fund scientific & technological R&D fellowships and cooperative research networks.'
                      : 'Support industrial R&D, open innovation pilots, and technical development challenges.',
      audience:
        item.id === 'fapesp-pipe'
          ? 'Small businesses (<250 employees) in São Paulo'
          : item.id === 'lei-do-bem'
            ? 'Companies under Lucro Real with taxable profit'
            : 'Innovative companies, startups, and partner ICTs',
      eligibility: 'Subject to active official notice rules, fiscal compliance, and technical innovation merit.',
      deadline: item.deadline.includes('contínuo') ? 'Continuous flow (verify active terms)' : 'Check active official calendar',
    })),
    fitQuestions: [
      { id: 'inovacao', q: 'Does the project involve genuine innovation (new or significantly improved product, process, or service)?', w: 3 },
      { id: 'risco', q: 'Is there technological risk or uncertainty to be resolved through R&D?', w: 3 },
      { id: 'escopo', q: 'Are scope, timeline, and line-item budget already structured?', w: 2 },
      { id: 'contrapartida', q: 'Can the organization cover required financial or economic counterpart?', w: 2 },
      { id: 'regularidade', q: 'Are fiscal, tax, and legal compliance documents up to date?', w: 2 },
      { id: 'parceiro', q: 'Is there an accredited ICT (university or research institute) ready to cooperate?', w: 1 },
      { id: 'equipe', q: 'Is a qualified technical team dedicated to executing the project?', w: 2 },
      { id: 'lucroreal', q: 'Does the company operate under Lucro Real with taxable profit in the period?', w: 1, only: 'fiscal' },
    ],
  };

  const cpsiDemo = {
    challenges: CPSI_DEMO.challenges.map((c) => {
      const titles: Record<string, { title: string; area: string; statusLabel: string; kpi: string; baseline: string; months: string }> = {
        'D-01': { title: 'Reduce waiting queues in specialized public health appointments', area: 'Healthcare', statusLabel: 'Pilot running', kpi: 'Average wait time', baseline: 'Baseline underway', months: 'Month 4 of 12' },
        'D-02': { title: 'Monitor urban flood hotspots in real time', area: 'Civil Defense', statusLabel: 'Awaiting legal review', kpi: 'Alert lead time', baseline: 'TBD', months: '—' },
        'D-03': { title: 'Lower dropout rates in adult & youth public education', area: 'Education', statusLabel: 'Scouting solutions', kpi: 'Retention rate', baseline: 'TBD', months: '—' },
        'D-04': { title: 'Optimize municipal selective waste collection routes', area: 'Urban Services', statusLabel: 'Evaluating scale-up', kpi: 'Km per ton collected', baseline: 'Recorded', months: 'Month 12 of 12' },
        'D-05': { title: 'Simplify low-risk local business licensing', area: 'Economic Dev', statusLabel: 'Drafting challenge', kpi: 'Days to license', baseline: 'TBD', months: '—' },
      };
      return { ...c, ...(titles[c.id] || {}) };
    }),
  };

  const pmDemo = {
    ...PM_DEMO,
    projects: PM_DEMO.projects.map((p) => {
      const map: Record<string, { name: string; pillar: string; statusLabel: string; funding: string; owner: string; indicator: string }> = {
        'P-101': { name: 'Internal Innovation Challenge Program', pillar: 'Innovation', statusLabel: 'On track', funding: 'Internal budget', owner: 'Innovation Office', indicator: 'Ideas evaluated in funnel' },
        'P-102': { name: 'Applied AI Service Desk Pilot', pillar: 'Tech & AI', statusLabel: 'Warning', funding: 'Internal budget', owner: 'IT', indicator: 'Average response time' },
        'P-103': { name: 'R&D Grant Proposal Structuring', pillar: 'Funding', statusLabel: 'Structuring', funding: 'Public grant (demo)', owner: 'PMO', indicator: 'Eligibility criteria met' },
        'P-104': { name: 'ERP Core Modernization', pillar: 'Digital Transformation', statusLabel: 'At risk', funding: 'Innovation credit (demo)', owner: 'IT', indicator: 'Workflows migrated' },
        'P-105': { name: 'Open Innovation Startup Challenge', pillar: 'Open Innovation', statusLabel: 'On track', funding: 'Co-funded partnership', owner: 'Innovation Office', indicator: 'Active startup PoCs' },
        'P-106': { name: 'Digital Fluency Learning Track', pillar: 'People', statusLabel: 'Planned', funding: 'Internal budget', owner: 'HR', indicator: 'Employees trained' },
      };
      return { ...p, ...(map[p.id] || {}) };
    }),
    risks: [
      { id: 'R1', p: 'P-104', risk: 'Vendor delivery delay in Phase 1', prob: 4, impact: 5, response: 'Contractual milestones & contingency plan' },
      { id: 'R2', p: 'P-102', risk: 'Personal data privacy restriction', prob: 3, impact: 4, response: 'Legal counsel review & anonymization' },
      { id: 'R3', p: 'P-103', risk: 'Proposal misses a mandatory call rule', prob: 3, impact: 5, response: 'Rule-by-rule eligibility checklist pre-writing' },
      { id: 'R4', p: 'P-105', risk: 'Low startup application volume', prob: 2, impact: 3, response: 'Joint outreach with regional hubs' },
      { id: 'R5', p: 'P-101', risk: 'Limited internal team bandwidth', prob: 3, impact: 2, response: 'Executive sponsorship & protected hours' },
    ],
  };

  const labItems = LAB_ITEMS.map((item): LabItem => {
    const map: Record<string, Partial<LabItem>> = {
      'plataforma-portfolio': {
        title: 'Bilingual Executive Portfolio & Consulting Platform',
        problem: 'Unify UX/UI design, innovation consulting, PMO, and funding methods into one static GitHub Pages architecture.',
        hypothesis: 'Progressive disclosure and live interactive tools demonstrate consulting capability far better than static résumés.',
        solution: 'Modular React + TypeScript static SPA with bilingual JSON i18n, Design System tokens, and interactive frameworks.',
        results: 'Consolidated 14 legacy pages into a cohesive bilingual platform.',
        learnings: 'Editorial restraint and clear data transparency build immediate executive credibility.',
      },
      'diagnostico-maturidade': {
        title: 'Interactive 11-Dimension Maturity Radar',
        problem: 'Executives often struggle to visualize maturity gaps across interconnected innovation dimensions.',
        hypothesis: 'An interactive SVG radar with real-time prioritized gaps makes diagnosis tangible in minutes.',
        solution: 'Client-side 11-dimension self-assessment with live SVG radar and automatic gap recommendations.',
        results: 'Reusable interactive diagnostic artifact inside the Consulting workspace.',
        learnings: 'Immediate visual feedback helps teams debate priorities constructively.',
      },
      'funding-pipeline': {
        title: 'Funding Intelligence & 12-Stage Pipeline',
        problem: 'Organizations lose track of grant calls, eligibility rules, and proposal status across spreadsheets.',
        hypothesis: 'Combining weighted eligibility screening with a visual pipeline improves fundraising discipline.',
        solution: 'Interactive Funding Hub covering FINEP, BNDES, EMBRAPII, FAPESP, CNPq, and Lei do Bem with local persistence.',
        results: 'Complete static prototype demonstrating end-to-end funding pipeline governance.',
        learnings: 'Weighted eligibility checklists prevent wasted effort on low-fit public calls.',
      },
      'pm-dashboard': {
        title: 'Strategic PMO Portfolio Dashboard',
        problem: 'Static slide decks fail to show live relationships between budget, timeline, Kanban tasks, and risks.',
        hypothesis: 'Integrating SVG charts, Gantt milestones, Kanban, and a 5×5 risk matrix creates a clear PMO reference.',
        solution: 'Interactive zero-backend PMO cockpit with local Kanban state persistence.',
        results: 'Live interactive governance demonstration embedded in the Lab workspace.',
        learnings: 'Clear status typography paired with tabular numerals beats decorative chart clutter.',
      },
      'cpsi-tracker': {
        title: 'CPSI Public Challenge Tracker',
        problem: 'Public innovation procurement (LC 182/2021) requires clear visibility across 7 technical stages.',
        hypothesis: 'Mapping public challenges by stage and baseline KPI clarifies CPSI governance for public managers.',
        solution: '7-stage CPSI framework explorer paired with a demonstration public challenge tracker.',
        results: 'Practical visual reference for public-sector innovation workshops.',
        learnings: 'Separating technical structuring from formal legal counsel builds institutional trust.',
      },
      'editor-ia': {
        title: 'AI-Assisted Prototyping & Documentation Workflow',
        problem: 'Early discovery and technical prototyping often stall waiting for multi-week handoffs.',
        hypothesis: 'Structured AI workflows speed up wireframing, copy drafting, and prototype validation.',
        solution: 'Repeatable prompt-to-prototype methodology paired with human UX/UI review and engineering standards.',
        results: 'Faster iteration cycles across product discovery and consulting artifacts.',
        learnings: 'AI accelerates execution only when problem framing and quality standards remain human-led.',
      },
      acessibilidade: {
        title: 'Built-In Accessibility System (WCAG AA + High Contrast)',
        problem: 'Many visual portfolios sacrifice contrast, keyboard navigation, and font scalability for aesthetics.',
        hypothesis: 'Integrating Light/Dark/High-Contrast tokens and 3 font scales proves inclusive UI craft.',
        solution: 'CSS variable architecture supporting instant theme, contrast, and typography scaling with zero reload.',
        results: 'Accessible reading modes persisted across every screen of the platform.',
        learnings: 'Designing semantic tokens from day one makes accessibility effortless to maintain.',
      },
      'ia-workflow': {
        title: 'Operational Automation & Applied AI Playbook',
        problem: 'Teams experiment with isolated AI tools without mapping underlying process bottlenecks.',
        hypothesis: 'Mapping workflows and data readiness first yields higher ROI than tool-first adoption.',
        solution: 'Structured use-case backlog template, governance checklist, and pilot validation rubric.',
        results: 'Framework integrated directly into Digital Transformation & AI advisory.',
        learnings: 'Sustainable AI adoption starts with process clarity, not prompt tricks.',
      },
    };
    return { ...item, ...(map[item.id] || {}) };
  });

  const insights = INSIGHTS.map((art): InsightArticle => {
    const map: Record<string, Partial<InsightArticle>> = {
      'do-desafio-ao-projeto-financiavel': {
        title: 'From Raw Challenge to a Fundable Innovation Project',
        category: 'Project Structuring & Funding',
        excerpt:
          'Why most innovation proposals fail before evaluation—and how a 6-phase structuring method connects problem framing, budget, and FINEP/FAPESP eligibility.',
        body: [
          {
            h: '1. Funding agencies do not fund vague ideas',
            p: 'Whether targeting FINEP grants, EMBRAPII co-funding, or FAPESP PIPE, evaluators look for technological risk, clear baseline evidence, realistic budgets, and execution capability—not marketing slogans.',
          },
          {
            h: '2. Audit eligibility rule by rule before drafting',
            p: 'Reviewing counterpart rules, fiscal standing, eligible cost lines, and ICT partnership requirements upfront prevents weeks of wasted proposal writing.',
          },
          {
            h: '3. Governance starts in design, not after approval',
            p: 'Embedding milestones, risk mitigation, and KPIs during project structuring turns grant execution into disciplined delivery rather than administrative firefighting.',
          },
        ],
      },
      'cpsi-comprar-o-problema': {
        title: 'CPSI: Buying the Problem, Not a Pre-Packaged Solution',
        category: 'Public Innovation',
        excerpt:
          'How Brazil’s Complementary Law 182/2021 enables public agencies to test innovative market solutions safely when technical challenge design is done right.',
        body: [
          {
            h: '1. Shift from prescribing specifications to framing outcomes',
            p: 'Traditional public tenders require agencies to describe the exact solution upfront. CPSI flips that logic: the agency defines the public problem, constraints, and target indicators, inviting the market to propose novel approaches.',
          },
          {
            h: '2. Market intelligence reduces procurement risk',
            p: 'Structured technical dialogue with startups, companies, and research centers before publishing the notice clarifies what is feasible within budget and legal boundaries.',
          },
          {
            h: '3. Pilots need baselines and legal partnership',
            p: 'Successful public pilots pair measurable baseline KPIs with early alignment between technical teams and institutional legal counsel.',
          },
        ],
      },
      'ia-comeca-pelo-processo': {
        title: 'Applied AI Starts With Process Clarity and UX, Not the Model',
        category: 'Digital Transformation & AI',
        excerpt:
          'Why pragmatic AI transformation depends on workflow mapping, user experience, and data readiness long before picking a vendor or model.',
        body: [
          {
            h: '1. Automating a broken process only accelerates friction',
            p: 'Before introducing AI, map the real user journey and operational workflow. Often 40% of the bottleneck disappears through clearer UX and process simplification.',
          },
          {
            h: '2. Validate value with lean, human-in-the-loop prototypes',
            p: 'Test narrow high-impact use cases with real users, measure time saved or error reduction, and document data governance before scaling.',
          },
          {
            h: '3. Design for trust and adoption',
            p: 'Clear interface feedback, transparent limitations, and practical team training determine whether an AI tool creates real value or becomes shelfware.',
          },
        ],
      },
    };
    return { ...art, ...(map[art.id] || {}) };
  });

  return {
    profile,
    experiences,
    projects,
    services,
    servicesDisclaimer:
      'Consulting services support analysis, technical structuring, and execution. Grant approvals, funding awards, and outcomes depend on funder rules, independent evaluation boards, and factors outside consulting control.',
    frameworks,
    fundingData,
    cpsiDemo,
    pmDemo,
    labItems,
    insights,
  };
}
