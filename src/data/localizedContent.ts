import type { Language } from '../i18n/LanguageContext';
import {
  CPSI_DEMO,
  EXPERIENCES,
  FRAMEWORKS,
  FUNDING_DATA,
  INSIGHTS,
  INSIGHT_THEMES,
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
  type ServicePillarGroup,
} from './portfolioData';

export function getServicePillarGroups(
  lang: Language
): { value: 'all' | ServicePillarGroup; label: string }[] {
  if (lang === 'en') {
    return [
      { value: 'all', label: 'All practices' },
      { value: 'strategy-open', label: 'Strategy & Open Innovation' },
      { value: 'digital-ai', label: 'Digital, UX/UI & AI' },
      { value: 'projects-business', label: 'Projects, PMO & Business' },
      { value: 'funding-public', label: 'Funding & Public Innovation' },
    ];
  }
  return [
    { value: 'all', label: 'Todas as frentes' },
    { value: 'strategy-open', label: 'Estratégia & Inovação Aberta' },
    { value: 'digital-ai', label: 'Digital, UX/UI & IA' },
    { value: 'projects-business', label: 'Projetos, PMO & Negócios' },
    { value: 'funding-public', label: 'Fomento & Inovação Pública' },
  ];
}

export function getProfileMetrics(lang: Language): ProfileMetric[] {
  if (lang === 'pt-BR') return PROFILE.metrics;
  return [
    {
      value: '5+',
      label: 'years in strategic project management, digital transformation, and innovation',
      source: 'CV · Professional Summary',
    },
    {
      value: '1,229',
      label: 'competitors in Grand Prix Latam, serving as São Paulo state coordinator',
      source: 'CV · SENAI-SP, 2024',
    },
    {
      value: '110',
      label: 'employees mobilized in Inoovathon, the 1st innovation event at SENAI Online School',
      source: 'CV · SENAI-SP',
    },
    {
      value: '3',
      label: 'levels of government engaged in institutional alignment (municipal, state, federal)',
      source: 'CV · SENAI-RR',
    },
    {
      value: '5',
      label: 'progressive roles since 2021, from web design to technology leadership & business dev',
      source: 'CV · Career History',
    },
    {
      value: '2',
      label: 'postgraduate degrees: Public Management (IFSC) & Agility, Startups and Innovation (PUCPR)',
      source: 'CV · Education',
    },
  ];
}

export function getProfilePillars(lang: Language): PillarItem[] {
  if (lang === 'pt-BR') return PROFILE.pillars;
  return [
    {
      code: '01',
      title: 'UX/UI & Strategic Design',
      color: 'var(--p4)',
      text: 'User research, information architecture, design systems, prototyping, and validation aligned to product strategy.',
      target: { section: 'uxui' },
    },
    {
      code: '02',
      title: 'Innovation Consulting',
      color: 'var(--p1)',
      text: 'Maturity diagnostics, strategy, open innovation, digital transformation, and applied AI focused on feasibility and value.',
      target: { section: 'consulting', consultingTab: 'services' },
    },
    {
      code: '03',
      title: 'Project Management & PMO',
      color: 'var(--p2)',
      text: 'Strategic PMO, portfolio, and program governance combining Scrum, Kanban, and PMBOK across risks and stakeholders.',
      target: { section: 'lab', labTab: 'pmo' },
    },
    {
      code: '04',
      title: 'Structuring, Funding & CPSI',
      color: 'var(--p3)',
      text: 'From challenge to fundable project: scope, budget, FINEP, BNDES, EMBRAPII, FAPESP, Lei do Bem, and public procurement (CPSI).',
      target: { section: 'consulting', consultingTab: 'funding' },
    },
  ];
}

export function getServicesDisclaimer(lang: Language): string {
  if (lang === 'pt-BR') return SERVICES_DISCLAIMER;
  return 'Consulting services support technical analysis, structuring, and execution. Grant approvals, funding awards, and outcomes depend on each agency’s call rules, external reviewers, and factors outside consulting control.';
}

export function getLocalizedServices(lang: Language): ServiceOffering[] {
  if (lang === 'pt-BR') return SERVICES;
  const enMap: Record<
    string,
    Pick<
      ServiceOffering,
      'title' | 'short' | 'problem' | 'audience' | 'objective' | 'approach' | 'steps' | 'deliverables' | 'benefits'
    >
  > = {
    'innovation-diagnostic': {
      title: 'Innovation Diagnostic',
      short: 'Structured 11-dimension maturity assessment and priority gap mapping.',
      problem:
        'Organizations want to innovate systematically but lack visibility into bottlenecks across culture, processes, governance, data, and execution capability.',
      audience: ['Mid-sized & industrial enterprises', 'Education & tech institutions', 'Newly formed innovation units'],
      objective: 'Establish an objective maturity baseline and prioritize the highest-leverage interventions.',
      approach: '11-dimension maturity radar, leadership interviews, and current portfolio audit.',
      steps: ['Immersion', 'Interviews', '11-Dim Scoring', 'Gap Analysis', 'Recommendations'],
      deliverables: ['Maturity Radar', 'Priority Gaps Report', 'Short-Term Action Plan'],
      benefits: ['Shared executive visibility', 'Focus on real bottlenecks', 'Evidence-based foundation for strategy'],
    },
    'innovation-strategy': {
      title: 'Innovation Strategy',
      short: 'Thesis, innovation horizons, prioritization matrix, roadmap, and governance.',
      problem:
        'Fragmented innovation efforts disconnected from business goals and lacking transparent decision criteria.',
      audience: ['Executive boards', 'Innovation & R&D managers', 'Scaling companies'],
      objective: 'Establish strategic focus, clear selection criteria, and an executable multi-horizon roadmap.',
      approach: 'Executive workshops, H1/H2/H3 horizon alignment, and lightweight governance design.',
      steps: ['Landscape', 'Opportunities', 'Innovation Thesis', 'Prioritization', 'Roadmap', 'Governance'],
      deliverables: ['Strategic Roadmap', 'Prioritization Matrix', 'Governance Model', 'KPI Dashboard'],
      benefits: ['Explicit shared priorities', 'Predictable decision cadence', 'Alignment between strategy and budget'],
    },
    'open-innovation': {
      title: 'Open Innovation',
      short: 'Challenge scoping, startup & R&D scouting, PoCs, and ecosystem partnerships.',
      problem:
        'Difficulty turning internal operational pain points into clear challenges, vetting startups/ICTs, and running controlled pilots.',
      audience: ['Industrial companies', 'Service enterprises', 'Innovation hubs & programs'],
      objective: 'Structure a repeatable open innovation cycle from challenge scoping to validated scale.',
      approach: 'Challenge → Scouting → Selection → Matchmaking → PoC → Validation → Scale.',
      steps: ['Challenge', 'Scouting', 'Selection', 'Matchmaking', 'PoC', 'Validation', 'Scale'],
      deliverables: ['Challenge Briefs', 'Startup & ICT Map', 'Selection Criteria', 'PoC Execution Plan'],
      benefits: ['Structured access to external solutions', 'Metric-driven PoCs', 'Qualified partner ecosystem'],
    },
    'digital-transformation': {
      title: 'Digital Transformation',
      short: 'Process mapping, UX/UI product design, and adoption-focused digitalization.',
      problem:
        'Manual workflows, fragmented tools, and digital initiatives that struggle with low real-world user adoption.',
      audience: ['Operations & corporate teams', 'Educational institutions', 'Digital product squads'],
      objective: 'Redesign digital flows and interfaces prioritizing usability, technical feasibility, and sustained adoption.',
      approach: 'Journey and process mapping, UX/UI prototyping, rapid user validation, and change enablement.',
      steps: ['Digital Audit', 'Journeys & Flows', 'UX/UI Architecture', 'Prototyping', 'Rollout'],
      deliverables: ['Process Map', 'UX/UI Prototypes', 'Digitalization Roadmap', 'Adoption Plan'],
      benefits: ['Less operational rework', 'User-centered digital tools', 'Validated scope before scaling'],
    },
    'digital-ai': {
      title: 'Applied Artificial Intelligence',
      short: 'Use-case prioritization, workflow automation, rapid prototypes, and AI governance.',
      problem:
        'Pressure to deploy AI without clarity on real ROI, data readiness, or responsible governance guardrails.',
      audience: ['Business & IT leaders', 'Operations & customer teams', 'Corporate education teams'],
      objective: 'Prioritize viable high-value AI use cases, prototype rapidly, and establish responsible usage rules.',
      approach: 'Problem before tooling: data readiness checks, lean PoCs, and structured team enablement.',
      steps: ['Pain Mapping', 'Data Readiness', 'Use-Case Ranking', 'Prototype / PoC', 'Governance'],
      deliverables: ['AI Use-Case Backlog', 'Working Prototypes', 'AI Governance Guidelines', 'Enablement Track'],
      benefits: ['Value-driven investment', 'Reduced technical and ethical risk', 'Teams trained to operate safely'],
    },
    'project-structuring': {
      title: 'Project Structuring',
      short: 'Scope, work plan, WBS, timeline, budget, risk register, and indicators.',
      problem:
        'Promising ideas and R&D demands stall because they lack a technically defensible project plan for boards or funders.',
      audience: ['R&D-active companies', 'Universities & ICTs', 'Industry institutions'],
      objective: 'Transform raw ideas or challenges into viable, fundable, and execution-ready projects.',
      approach: '6-phase proprietary framework from Discovery through Impact & Evaluation.',
      steps: ['Discovery', 'Alignment', 'Design & WBS', 'Budget & Risks', 'Funding', 'Impact'],
      deliverables: ['Problem Statement', 'Project Charter', 'WBS', 'Schedule', 'Budget', 'Risk Matrix'],
      benefits: ['Defensible, comparable business case', 'Risks surfaced before kickoff', 'Ready for grant calls and boards'],
    },
    'portfolio-management': {
      title: 'Portfolio Management & PMO',
      short: 'Portfolio governance, hybrid agile/PMBOK cadence, and executive monitoring.',
      problem:
        'Multiple parallel projects running without shared visibility into progress, bottlenecks, burn rate, or stakeholder alignment.',
      audience: ['PMOs & project leads', 'Innovation & technology units', 'Multi-site programs'],
      objective: 'Establish crisp portfolio governance, executive reporting, and reliable delivery cadence.',
      approach: 'Pragmatic blend of Scrum, Kanban, and PMBOK supported by milestone, risk, and budget tracking.',
      steps: ['Portfolio Audit', 'Prioritization Rules', 'Cadence & Rituals', 'KPI Views', 'Monitoring'],
      deliverables: ['PMO Operating Model', 'Portfolio & Milestone Views', 'Risk & Stakeholder Matrix', 'Governance Rituals'],
      benefits: ['Delivery predictability', 'Smarter resource allocation', 'Early corrective action on deviations'],
    },
    'business-development': {
      title: 'Business Development',
      short: 'Value proposition, consultative prospecting, strategic partnerships, and ecosystem outreach.',
      problem:
        'Capable technology solutions that need structured commercial positioning, client pipelines, and strategic alliances.',
      audience: ['Technology companies', 'B2B startups', 'Business units & ICTs'],
      objective: 'Convert technical capabilities into qualified commercial pipelines and durable partnerships.',
      approach: 'Consultative value framing, target-account mapping, and engagement with clients, investors, and hubs.',
      steps: ['Value Proposition', 'Account Mapping', 'Consultative Outreach', 'Partnerships', 'Follow-Through'],
      deliverables: ['Commercial Narrative', 'Opportunity Pipeline', 'Partnership Plan', 'Executive Pitch Assets'],
      benefits: ['Disciplined commercial growth', 'Qualified access to decision-makers', 'Long-term ecosystem alliances'],
    },
    'market-intelligence': {
      title: 'Market Intelligence',
      short: 'Sector analysis, competitive benchmarking, stakeholder mapping, and opportunity scouting.',
      problem:
        'Product, expansion, or procurement decisions made without structured evidence on competition, demand, and market maturity.',
      audience: ['Technology firms', 'Industrial enterprises', 'Public agencies preparing innovation procurement'],
      objective: 'Ground strategic and commercial choices in structured market and ecosystem intelligence.',
      approach: 'Secondary and exploratory research, comparative benchmarking, and executive synthesis.',
      steps: ['Research Scope', 'Market Map', 'Benchmarking', 'Stakeholders', 'Strategic Synthesis'],
      deliverables: ['Market Map', 'Benchmarking Study', 'Stakeholder Matrix', 'Opportunity Report'],
      benefits: ['Evidence-backed decisions', 'Clearer market differentiation', 'Early visibility of emerging opportunities'],
    },
    'funding-strategy': {
      title: 'Funding & R&D Grants',
      short: 'FINEP, BNDES, EMBRAPII, FAPESP, CNPq, Lei do Bem, grants, and innovation credit.',
      problem:
        'Unclear fit across funding instruments, missed call windows, or technical proposals misaligned with call criteria.',
      audience: ['Innovative enterprises', 'Startups', 'ICTs & industry networks'],
      objective: 'Operate R&D funding as a managed pipeline and strengthen technical competitiveness of proposals.',
      approach: 'Instrument mapping, rule-by-rule eligibility checks, 7-block FINEP structuring, and pipeline management.',
      steps: ['Scouting', 'Eligibility', 'Fit Analysis', 'Proposal Drafting', 'Submission', 'Accountability'],
      deliverables: ['Instrument Map', 'Eligibility Matrix', 'Funding Pipeline', 'Structured Technical Proposal'],
      benefits: ['Zero wasted effort on poor-fit calls', 'Predictable opportunity calendar', 'Stronger technical submissions'],
    },
    'public-innovation': {
      title: 'Public Innovation',
      short: 'Inter-institutional coordination, gov innovation programs, and service modernization.',
      problem:
        'Complex public-sector challenges requiring alignment across municipal, state, and federal actors plus ICTs.',
      audience: ['Municipalities & secretariats', 'State & federal agencies', 'Development agencies'],
      objective: 'Design and operationalize citizen-centered public innovation programs with clear governance.',
      approach: 'Public-service discovery, multi-level institutional alignment, and structured partnership design.',
      steps: ['Service Discovery', 'Institutional Alignment', 'Program Design', 'Pilot', 'Evaluation'],
      deliverables: ['Public Challenge Diagnostic', 'Partnership Framework', 'Operating Plan', 'Impact Indicators'],
      benefits: ['Cross-sector institutional alignment', 'Citizen-focused public services', 'Auditable execution'],
    },
    'cpsi-advisory': {
      title: 'CPSI — Public Innovation Procurement',
      short: 'Technical structuring of Brazil’s Public Contract for Innovative Solutions (LC 182/2021).',
      problem:
        'Public agencies need to procure real-world tests of innovative solutions without locking the tender into a pre-chosen technology.',
      audience: ['Public agencies', 'State-owned enterprises', 'GovTech startups'],
      objective: 'Provide technical methodology across all 7 CPSI stages — from Problem Discovery to scaling decisions.',
      approach: '7-stage framework aligned with LC 182/2021 and Law 14.133/2021, always paired with agency legal review.',
      steps: ['Problem Discovery', 'Challenge Design', 'Market Intelligence', 'Tender Structuring', 'Selection', 'Testing', 'Scaling'],
      deliverables: ['Public Problem Brief', 'Challenge Statement', 'Market Study', 'Evaluation Matrix', 'PoC Test Plan'],
      benefits: ['Problem-oriented procurement', 'Methodological safety to run pilots', 'Objective criteria for supply contracts'],
    },
  };

  return SERVICES.map((s) => ({
    ...s,
    ...(enMap[s.id] || {}),
  }));
}

export function getLocalizedAbout(lang: Language) {
  if (lang === 'pt-BR') return PROFILE.about;
  return {
    vision:
      'Bridge design, strategic management, technology, and public-private ecosystems so organizations turn complex problems into structured, fundable, high-impact initiatives.',
    interests: [
      'UX/UI & Strategic Design',
      'Innovation Consulting',
      'Open Innovation',
      'Project Structuring & PMO',
      'FINEP & R&D Funding',
      'CPSI & Public Innovation',
      'Applied Artificial Intelligence',
      'Industrial & Educational Technology',
    ],
    narrative: [
      {
        phase: '2021 – 2022 · Foundation in Design & Web',
        title: 'Starting from craft, interfaces, and digital production',
        text: 'Began at SENAI-SP as a Web Designer and audiovisual producer for online technical education, building hands-on command of HTML, CSS, JavaScript, visual hierarchy, and user-centered digital interfaces.',
      },
      {
        phase: '2022 – 2024 · Front-End & Project Management',
        title: 'From building interfaces to managing workflows and products',
        text: 'Evolved into Front-End Development (React.js) and agile project management (Kanban, Scrum, Asana), also mobilizing 110 employees in Inoovathon — the first internal innovation event of SENAI Online School.',
      },
      {
        phase: '2024 – 2025 · Open Innovation at State Scale',
        title: 'Coordinating ecosystems, mentors, and 1,229 competitors',
        text: 'Served as São Paulo state open innovation coordinator for the SAGA SENAI Program, training mentors across units and supporting Grand Prix Latam (1,229 competitors).',
      },
      {
        phase: '2025 – 2026 · Technology Area Leadership & Public Sector',
        title: 'Restructuring portfolios, R&D funding, and 3-tier public articulation',
        text: 'Led Technology and Innovation at SENAI-RR, structuring the portfolio, supporting FINEP/FAPESP/PDI fundraising, acting as Lei do Bem Ambassador (CNI/MCTI), and articulating municipal, state, and federal partnerships.',
      },
      {
        phase: '2026 – present · Business Development & Platforms',
        title: 'Connecting digital platforms, strategy, and market growth',
        text: 'Driving business development and commercial representation of digital products and innovation solutions at Baruk Technology & Innovation, engaging enterprise clients, investors, and ecosystem hubs.',
      },
    ],
    education: [
      {
        title: 'Postgraduate Diploma in Agility, Startups & Innovation',
        org: 'PUCPR',
        period: '2024 – 2025',
      },
      {
        title: 'Postgraduate Diploma in Public Management',
        org: 'IFSC',
        period: '2023 – 2024',
      },
      {
        title: 'B.S. / Degree in Systems Analysis & Development',
        org: 'Universidade Anhembi Morumbi',
        period: '2020 – 2022',
      },
    ],
    certifications: [
      { title: 'Lei do Bem Ambassador', org: 'CNI / MCTI', year: '2025' },
      { title: 'Brasil Mais Produtivo — Innovation & Productivity', org: 'SENAI / MDIC', year: '2025' },
      { title: 'Scrum, Kanban & Agile Project Management', org: 'Continuous training', year: '2023 – 2024' },
      { title: 'UX/UI Design & Front-End Engineering', org: 'Applied practice & specialization', year: '2021 – 2024' },
    ],
    recognitions: [
      { title: 'Mentor · NASA Space Apps Challenge', context: 'Local stage', year: '2025' },
      { title: 'Facilitator · Climathon ADESAMPA', context: 'São Paulo', year: '2024' },
      { title: 'Local Winner · NASA Space Apps Challenge', context: 'Competitor', year: '2023' },
      { title: '2nd Place · Hackathon ADESAMPA 50+', context: 'São Paulo', year: '2023' },
    ],
    languages: [
      { name: 'Portuguese', level: 'Native' },
      { name: 'English', level: 'Professional working proficiency' },
    ],
    competencies: [
      {
        group: 'UX/UI & Strategic Design',
        items: ['User Research', 'Information Architecture', 'Design Systems', 'Figma', 'Prototyping', 'Usability', 'Digital Accessibility'],
      },
      {
        group: 'Innovation & Open Innovation',
        items: ['Maturity Diagnostics', 'Innovation Strategy', 'Startup Scouting', 'Hackathons & Marathons', 'PoC Governance', 'Design Thinking'],
      },
      {
        group: 'Project Management & PMO',
        items: ['Scrum', 'Kanban', 'PMBOK', 'Portfolio Governance', 'Risk & Budget Tracking', 'Stakeholder Alignment'],
      },
      {
        group: 'Funding, Incentives & Public Innovation',
        items: ['FINEP', 'FAPESP', 'EMBRAPII', 'Lei do Bem', 'CPSI (LC 182/2021)', 'Public-Private Articulation'],
      },
    ],
    methodologies: ['Design Thinking', 'Design Sprint', 'Double Diamond', 'Scrum', 'Kanban', 'PMBOK', 'Lean Startup', 'OKRs'],
    technologies: ['Figma', 'React.js', 'TypeScript', 'HTML5', 'CSS3 / Tailwind', 'JavaScript', 'Asana', 'Git / GitHub', 'Applied AI'],
  };
}

export function getLocalizedExperiences(lang: Language): ExperienceItem[] {
  if (lang === 'pt-BR') return EXPERIENCES;
  const enExp: Record<string, Partial<ExperienceItem>> = {
    baruk: {
      org: 'Baruk Technology & Innovation',
      role: 'Business Development & Commercial Representation',
      period: '05/2026 – present',
      sector: 'Technology & Digital Platforms',
      context:
        'Commercial positioning and business development for digital products, platforms, and innovation solutions across corporate and institutional markets.',
      responsibilities: [
        'Structure commercial opportunities and consultative proposals for digital platforms',
        'Engage enterprise clients, institutional partners, investors, and accelerators',
        'Connect product positioning and UX/UI value narratives with market demand',
      ],
      results: [
        'Structured commercial representation and partner outreach pipeline for digital solutions',
      ],
      competencies: ['Business Development', 'Market Intelligence', 'Digital Product Positioning', 'Partnerships'],
    },
    'senai-rr': {
      org: 'SENAI-RR',
      role: 'Technology & Innovation Coordinator / Area Lead',
      period: '08/2025 – 04/2026',
      sector: 'Industry, Technology & Public Ecosystems',
      context:
        'Led restructuring of the Technology and Innovation unit, connecting industrial demands, R&D funding calls, and multi-level government institutions.',
      responsibilities: [
        'Restructured the Technology & Innovation portfolio and operating governance',
        'Supported R&D fundraising proposals across FINEP, FAPESP, and institutional PDI calls',
        'Served as Lei do Bem Ambassador alongside CNI and MCTI',
        'Coordinated institutional articulation across municipal, state, and federal government tiers',
        'Operationalized industrial productivity initiatives (Brasil Mais Produtivo)',
      ],
      results: [
        'Articulated institutional partnerships across 3 levels of government (municipal, state, federal)',
        'Restructured regional innovation portfolio and R&D funding readiness',
      ],
      competencies: ['Portfolio Leadership', 'R&D Funding (FINEP / Lei do Bem)', 'Public Articulation', 'Industrial Innovation'],
    },
    'senai-sp-oi': {
      org: 'SENAI-SP',
      role: 'Open Innovation Analyst & State Coordinator',
      period: '08/2024 – 08/2025',
      sector: 'Open Innovation & Industrial Education',
      context:
        'Served as São Paulo state focal point for the SAGA SENAI Open Innovation Program, coordinating distributed units, mentors, and large-scale innovation marathons.',
      responsibilities: [
        'Acted as state focal point connecting SAGA SENAI program management and regional units',
        'Designed and delivered mentor training sessions across São Paulo units',
        'Coordinated regional participation in Grand Prix Latam and EXPOMAFE Ideation Challenge',
      ],
      results: [
        '1,229 competitors engaged in Grand Prix Latam with São Paulo state coordination',
        'Network of trained mentors expanded across multiple SENAI-SP units',
      ],
      competencies: ['Open Innovation', 'Ecosystem Coordination', 'Mentor Enablement', 'Hackathons & Marathons'],
    },
    'senai-sp-online': {
      org: 'SENAI-SP · Escola Online',
      role: 'Front-End Developer & Project Manager',
      period: '06/2022 – 08/2024',
      sector: 'EdTech, UX/UI & Digital Products',
      context:
        'Combined front-end interface engineering (React.js) with agile workflow management and internal innovation mobilization at SENAI Online School.',
      responsibilities: [
        'Built responsive UX/UI interfaces for online technical courses and internal systems',
        'Managed multidisciplinary delivery pipelines using Kanban, Scrum, and Asana',
        'Conceived and coordinated Inoovathon, the school’s first internal innovation marathon',
      ],
      results: [
        '110 employees mobilized in Inoovathon, 1st innovation event of SENAI Online School',
        'Consistent delivery of digital learning interfaces and internal web applications',
      ],
      competencies: ['UX/UI & Front-End', 'React.js', 'Agile Project Management', 'Internal Innovation'],
    },
    'senai-sp-web': {
      org: 'SENAI-SP',
      role: 'Web Designer & Audiovisual Producer',
      period: '11/2021 – 06/2022',
      sector: 'Digital Education & Web Design',
      context:
        'Created web experiences and digital instructional content supporting large-scale technical distance learning.',
      responsibilities: [
        'Designed and coded responsive course pages using HTML, CSS, JavaScript, and Bootstrap',
        'Produced instructional audiovisual assets aligned with pedagogical standards',
      ],
      results: [
        'Delivered web learning experiences and progressed to Front-End Development & Project Management',
      ],
      competencies: ['Web Design', 'Digital Instructional Design', 'Front-End Foundations'],
    },
  };

  return EXPERIENCES.map((exp) => ({
    ...exp,
    ...(enExp[exp.id] || {}),
  }));
}

export function getLocalizedProjects(lang: Language): ProjectCase[] {
  if (lang === 'pt-BR') return PROJECTS;

  const enCases: Record<string, Partial<ProjectCase>> = {
    'saga-senai': {
      title: 'State Open Innovation Coordination — SAGA SENAI Program',
      summary:
        'São Paulo state focal point for the SAGA SENAI Open Innovation Program, aligning regional units, mentors, and large-scale innovation challenges.',
      context:
        'The SAGA SENAI Innovation Program spans numerous SENAI-SP units and competitive marathons requiring unified standards across teams, mentors, and organizers.',
      challenge:
        'Maintain execution alignment and mentoring consistency across distributed statewide units through a single coordination channel.',
      problem:
        'How to ensure distributed units across São Paulo execute open innovation initiatives with consistent guidance and operational quality?',
      objectives: [
        'Centralize statewide program coordination',
        'Support local units running marathons and ideation challenges',
        'Strengthen the network of mentors and facilitators',
      ],
      approach:
        'Operated as single state focal point while combining mentor enablement workshops and hands-on facilitation in innovation marathons.',
      methodology: ['Open Innovation', 'Design Thinking', 'Marathons & Hackathons'],
      stakeholders: ['SENAI-SP units', 'Program leadership', 'Mentors', 'Students & industry teams'],
      role: 'State Open Innovation Focal Point and mentor trainer.',
      deliverables: ['Statewide unit alignment', 'Mentor training sessions', 'Marathon facilitation'],
      outcomes: ['Consistent statewide coordination across SAGA SENAI open innovation stages'],
      lessons: 'Clear playbooks and trained local mentors multiply program reach without bottlenecking central leadership.',
    },
    'grand-prix-latam': {
      title: 'Grand Prix SENAI Latam — Statewide Coordination (SP)',
      summary:
        'Statewide coordination for São Paulo in Grand Prix Latam, mobilizing 1,229 competitors solving real industrial challenges.',
      context:
        'International innovation marathon connecting multidisciplinary student teams to real industrial problems under tight timeboxes.',
      challenge:
        'Mobilize, orient, and support over a thousand competitors across multiple São Paulo units simultaneously.',
      problem:
        'How to coordinate high-volume statewide participation in an international open innovation marathon without losing quality?',
      objectives: ['Mobilize São Paulo units and teams', 'Ensure clear rules, mentoring, and submission cadence'],
      approach: 'Structured unit communication, mentor preparation, and continuous tracking throughout the marathon.',
      methodology: ['Open Innovation', 'Hackathon Governance', 'Mentoring'],
      stakeholders: ['1,229 competitors', 'SENAI-SP units', 'Industrial challenge sponsors', 'Mentors'],
      role: 'São Paulo state focal point and operational coordinator.',
      deliverables: ['Statewide mobilization plan', 'Mentor support network', 'Competition execution'],
      outcomes: ['1,229 competitors engaged across São Paulo in Grand Prix Latam (2024)'],
      metrics: [{ value: '1,229', label: 'competitors engaged in Grand Prix Latam (SP)' }],
      lessons: 'Pre-event mentor alignment is the strongest predictor of team delivery quality during 72-hour marathons.',
    },
    inoovathon: {
      title: 'Inoovathon — 1st Innovation Marathon of SENAI Online School',
      summary:
        'Design and coordination of the first internal innovation event at SENAI Online School, mobilizing 110 employees around real operational challenges.',
      context:
        'SENAI Online School sought to activate internal innovation culture and cross-functional collaboration among multidisciplinary staff.',
      challenge:
        'Design an engaging, first-of-its-kind internal marathon capable of turning everyday operational challenges into structured prototypes.',
      problem:
        'How to mobilize 110 employees from diverse areas to collaboratively ideate and validate solutions to internal challenges?',
      objectives: ['Launch the school’s inaugural internal innovation marathon', 'Foster cross-team collaboration and applied Design Thinking'],
      approach: 'End-to-end event design, challenge framing, facilitation format, and team mentoring.',
      methodology: ['Design Thinking', 'Internal Hackathon', 'Facilitation'],
      stakeholders: ['110 SENAI Online employees', 'School leadership', 'Evaluation jury'],
      role: 'Co-creator and operational lead of the event.',
      deliverables: ['Event format & challenge structure', 'Facilitation playbooks', 'Presented internal prototypes'],
      outcomes: ['110 employees mobilized in the inaugural innovation event of SENAI Online School'],
      metrics: [{ value: '110', label: 'employees mobilized in Inoovathon' }],
      lessons: 'Framing challenges around real daily pain points drives far higher employee ownership than abstract innovation prompts.',
    },
    'reestruturacao-senai-rr': {
      title: 'Technology & Innovation Unit Restructuring — SENAI-RR',
      summary:
        'Portfolio restructuring, R&D funding mobilization (FINEP, FAPESP, PDI), and 3-tier government articulation in Roraima.',
      context:
        'Regional industrial innovation unit required portfolio clarity, structured fundraising capability, and stronger public-private institutional bridges.',
      challenge:
        'Align internal technical delivery with national funding instruments and municipal, state, and federal stakeholders.',
      problem:
        'How to structure a regional Technology & Innovation unit to deliver projects consistently and unlock external funding partnerships?',
      objectives: [
        'Restructure innovation portfolio and project governance',
        'Build capability for FINEP, PDI, and partner-funded proposals',
        'Strengthen articulation across 3 levels of government',
      ],
      approach: 'Combined portfolio PMO practices, structured funding workflows, and direct institutional representation.',
      methodology: ['PMO', 'Project Structuring', 'Funding Strategy', 'Institutional Articulation'],
      stakeholders: ['SENAI-RR leadership', 'Regional industry', 'Municipal, state & federal agencies', 'CNI / MCTI'],
      role: 'Technology & Innovation Area Lead.',
      deliverables: ['Restructured project portfolio', 'R&D funding pipeline', 'Multi-tier institutional partnerships'],
      outcomes: ['Institutional articulation across 3 levels of government (municipal, state, federal)'],
      metrics: [{ value: '3', label: 'government tiers articulated (municipal, state, federal)' }],
      lessons: 'Institutional trust grows when public agencies receive structured, transparent project scopes instead of generic proposals.',
    },
    'brasil-mais-produtivo': {
      title: 'Brasil Mais Produtivo — Industrial Productivity Articulation',
      summary:
        'Operational coordination and industrial engagement within Brazil’s flagship productivity and digital transformation program.',
      context:
        'National program aimed at raising productivity and digital maturity across Brazilian micro, small, and medium industrial enterprises.',
      challenge:
        'Connect local industrial companies with technical services while maintaining execution pace and reporting standards.',
      problem:
        'How to align industrial demand, technical teams, and program guidelines to deliver measurable operational gains?',
      objectives: ['Engage eligible industrial companies', 'Coordinate technical execution and reporting cadence'],
      approach: 'Structured outreach, operational tracking, and continuous alignment between industry and technical consultants.',
      methodology: ['Project Management', 'Industrial Extension', 'Digital Maturity'],
      stakeholders: ['Industrial SMEs', 'SENAI technical teams', 'National program partners'],
      role: 'Regional Technology & Innovation coordinator.',
      deliverables: ['Industrial engagement pipeline', 'Operational follow-up'],
      outcomes: ['Expanded regional articulation for industrial productivity and digitalization services'],
    },
    'jni-lei-do-bem': {
      title: 'Lei do Bem Ambassador & R&D Incentives (CNI / MCTI)',
      summary:
        'Technical representation as Lei do Bem Ambassador alongside CNI and MCTI, guiding companies on R&D tax incentives and innovation funding.',
      context:
        'Many innovative Brazilian companies underutilize Law 11.196/2005 tax incentives due to uncertainty around eligibility and R&D documentation.',
      challenge:
        'Demystify R&D qualification criteria and help companies connect technical projects with fiscal incentives and non-reimbursable funding.',
      problem:
        'How to bridge legal/fiscal complexity and practical R&D project structuring so companies capture legitimate innovation incentives?',
      objectives: ['Disseminate Lei do Bem criteria to industry', 'Integrate fiscal incentives into funding strategy'],
      approach: 'Technical advisory sessions, institutional alignment with CNI/MCTI, and project eligibility mapping.',
      methodology: ['R&D Tax Incentives', 'Eligibility Analysis', 'Funding Strategy'],
      stakeholders: ['Industrial enterprises', 'CNI', 'MCTI', 'Finance & R&D teams'],
      role: 'Lei do Bem Ambassador (CNI / MCTI).',
      deliverables: ['Technical orientation on R&D incentives', 'Institutional representation'],
      outcomes: ['Designated Lei do Bem Ambassador bridging industry, CNI, and MCTI'],
    },
    'baruk-bizdev': {
      title: 'Business Development for Digital Platforms — Baruk',
      summary:
        'Commercial strategy, consultative business development, and ecosystem partnerships for digital products and innovation platforms.',
      context:
        'Technology company expanding market adoption of digital products and custom innovation platforms across enterprise and ecosystem clients.',
      challenge:
        'Translate technical product capabilities into clear commercial narratives and qualified B2B pipelines.',
      problem:
        'How to structure consultative sales, market positioning, and strategic partnerships for digital platforms?',
      objectives: ['Expand qualified B2B pipeline', 'Connect with clients, investors, and accelerators'],
      approach: 'Consultative outreach combining product UX/value framing with market intelligence and relationship building.',
      methodology: ['Business Development', 'Market Intelligence', 'Value Proposition Design'],
      stakeholders: ['Enterprise clients', 'Investors', 'Accelerators', 'Product engineering team'],
      role: 'Business Development & Commercial Representative.',
      deliverables: ['Commercial pipeline', 'Partnership outreach', 'Consultative pitch materials'],
      outcomes: ['Structured commercial representation and strategic ecosystem engagement'],
    },
    'formacao-mentores': {
      title: 'Statewide Mentor Enablement & EXPOMAFE Challenge',
      summary:
        'Training network of innovation facilitators across São Paulo SENAI units and direct mentoring at EXPOMAFE Ideation Challenge.',
      context:
        'Scaling open innovation across multiple units depends on capable local facilitators rather than relying on a single central team.',
      challenge:
        'Equip educators and technical staff with practical Design Thinking and marathon mentoring methods.',
      problem:
        'How to build local mentoring autonomy across distributed units to sustain high-quality innovation events?',
      objectives: ['Train local facilitators across units', 'Mentor teams at EXPOMAFE Ideation Challenge'],
      approach: 'Hands-on workshops paired with live field mentoring during industrial innovation challenges.',
      methodology: ['Design Thinking', 'Facilitation', 'Mentoring'],
      stakeholders: ['SENAI-SP educators', 'Unit coordinators', 'EXPOMAFE challenge teams'],
      role: 'Mentor trainer and live challenge mentor.',
      deliverables: ['Unit training workshops', 'EXPOMAFE Ideation Challenge mentoring'],
      outcomes: ['Trained facilitators active across multiple units in São Paulo'],
    },
    'interfaces-ead': {
      title: 'UX/UI Interfaces for Online Education & Internal Systems',
      summary:
        'Web learning experiences for technical EAD courses and internal system interfaces, evolving from HTML/CSS/Bootstrap to React.js.',
      context:
        'Online technical education and internal operational teams required continuous, usable web interfaces in a high-cadence production environment.',
      challenge: 'Deliver consistent UI quality and usability under continuous course production schedules.',
      problem: 'How to deliver clear digital learning experiences with reliable interface standards and deadlines?',
      objectives: [
        'Design and build web experiences for online courses',
        'Develop internal system interfaces',
        'Produce digital instructional audiovisual content',
      ],
      approach: 'UX/UI design and front-end engineering supported by Kanban and Asana workflow governance.',
      methodology: ['UX/UI', 'Kanban', 'Scrum'],
      stakeholders: ['EAD students', 'Pedagogical teams', 'Internal system users'],
      role: 'Web Designer and subsequently Front-End Developer & Project Manager.',
      deliverables: ['Course web experiences', 'Internal system interfaces', 'Instructional audiovisual assets'],
      outcomes: ['Career progression from Web Design to Front-End Engineering & Project Management'],
    },
    'nasa-space-apps': {
      title: 'NASA Space Apps Challenge — Local Winner & Mentor',
      summary: 'Local Winner in 2023 as competitor and team mentor in 2025.',
      context: 'Global hackathon with local stages where multidisciplinary teams build solutions to open space and Earth challenges.',
      challenge: 'Frame, prototype, and pitch a viable solution within 48 hours — and later guide new teams through the same sprint.',
      problem: 'How to turn an open-ended scientific challenge into a defensible prototype in a single weekend?',
      objectives: ['Compete at the local stage (2023)', 'Mentor competing teams (2025)'],
      approach: 'Rapid problem framing, prototyping, and structured storytelling as competitor and later mentor.',
      methodology: ['Hackathon', 'Rapid Prototyping', 'Mentoring'],
      stakeholders: ['Competing teams', 'Local organizers & judges'],
      role: 'Competitor (2023) and Mentor (2025).',
      deliverables: ['Winning local-stage prototype (2023)', 'Team mentoring (2025)'],
      outcomes: ['Local Winner 2023', 'Mentor in 2025'],
    },
    adesampa: {
      title: 'ADESAMPA 50+ Hackathon & Climathon',
      summary: '2nd place at ADESAMPA 50+ Hackathon (2023) and facilitator at Climathon ADESAMPA (2024).',
      context: 'Civic and climate innovation challenges hosted by São Paulo’s municipal economic development agency (ADESAMPA).',
      challenge: 'Design practical solutions addressing longevity (50+) and urban climate resilience in sprint format.',
      problem: 'How to co-create civic and social-impact solutions that remain feasible for public and community ecosystems?',
      objectives: ['Compete in ADESAMPA 50+ Hackathon', 'Facilitate teams in Climathon ADESAMPA'],
      approach: 'Human-centered problem framing as competitor and structured facilitation in the following edition.',
      methodology: ['Hackathon', 'Facilitation', 'Design Thinking'],
      stakeholders: ['ADESAMPA', 'Participating civic teams'],
      role: 'Competitor (2023) and Facilitator (2024).',
      deliverables: ['Awarded hackathon proposal (2023)', 'Climathon team facilitation (2024)'],
      outcomes: ['2nd Place — ADESAMPA 50+ Hackathon (2023)'],
    },
    'centro-cultural-veras': {
      title: 'Centro Cultural Veras Website',
      summary: 'End-to-end UX/UI ideation, prototyping, front-end development, and deployment of the cultural center’s website.',
      context: 'Cultural center seeking its own accessible digital home to present identity and programming.',
      challenge: 'Take the project cleanly from initial concept to live production.',
      problem: 'How to communicate the cultural center’s identity and programming in a clean, maintainable website?',
      objectives: ['Design and deploy the institutional website'],
      approach: 'Ideation, prototyping, responsive front-end engineering, and deployment.',
      methodology: ['UX/UI', 'Prototyping', 'Front-End'],
      stakeholders: ['Centro Cultural Veras'],
      role: 'Web Designer & Front-End Developer.',
      deliverables: ['Published institutional website'],
      outcomes: ['Live production website deployed'],
    },
  };

  return PROJECTS.map((p) => ({
    ...p,
    ...(enCases[p.id] || {}),
  }));
}

export function getLocalizedFrameworks(lang: Language) {
  if (lang === 'pt-BR') return FRAMEWORKS;
  return {
    diagnostic: {
      dimensions: [
        { id: 'cultura', label: 'Innovation Culture', question: 'Is experimentation welcomed and given protected space?' },
        { id: 'estrategia', label: 'Strategy', question: 'Are innovation goals tied to business targets?' },
        { id: 'processos', label: 'Processes', question: 'Is there a clear funnel to evaluate and prioritize ideas?' },
        { id: 'tecnologia', label: 'Technology', question: 'Do core systems and data support agile pilots?' },
        { id: 'ia', label: 'Applied AI', question: 'Are AI use cases prioritized with clear governance?' },
        { id: 'pessoas', label: 'People & Skills', question: 'Are teams trained in modern design and innovation methods?' },
        { id: 'governanca', label: 'Governance', question: 'Are decision cadence, roles, and budgets explicit?' },
        { id: 'projetos', label: 'Project Management', question: 'Are scope, schedule, risks, and KPIs tracked consistently?' },
        { id: 'ecossistema', label: 'Ecosystem & Partners', question: 'Does the organization engage startups, ICTs, and hubs?' },
        { id: 'pdi', label: 'R&D Absorption', question: 'Is there capability to absorb and develop new technology?' },
        { id: 'funding', label: 'Funding Access', question: 'Are grants, credit, and tax incentives leveraged systematically?' },
      ],
      levels: ['Initial', 'Reactive', 'Structuring', 'Managed', 'Strategic'],
      sample: FRAMEWORKS.diagnostic.sample,
      deliverables: [
        'Maturity Radar Map',
        'Organizational Diagnostic',
        'Opportunity Map',
        'SWOT Analysis',
        'Priority Gap List',
        'Initiative Prioritization',
        'Action Recommendations',
        'Innovation Roadmap',
      ],
      recommendations: {
        cultura: 'Run a focused internal challenge cycle with executive sponsorship and public recognition of tested experiments.',
        estrategia: 'Define 3–5 priority innovation themes explicitly anchored to business objectives and named owners.',
        processos: 'Establish a lightweight funnel (idea, triage, pilot, scale) with clear stage-gate criteria.',
        tecnologia: 'Audit critical systems and data bottlenecks currently blocking fast prototyping.',
        ia: 'Map high-volume processes, assess data readiness, and publish concise responsible-AI guidelines.',
        pessoas: 'Launch a targeted enablement track in UX, agile delivery, and innovation methods for key teams.',
        governanca: 'Institute a monthly innovation committee with protected budget and explicit selection criteria.',
        projetos: 'Standardize charters, schedules, risk logs, and KPIs across all innovation initiatives.',
        ecossistema: 'Map aligned startups, ICTs, and hubs around priority themes and run a scoped pilot challenge.',
        pdi: 'Identify high-uncertainty technological challenges suitable for cooperative R&D with research partners.',
        funding: 'Map eligible instruments (Lei do Bem, FINEP grants, innovation credit, EMBRAPII) into a managed pipeline.',
      } as Record<string, string>,
    },
    strategy: [
      { code: '01', title: 'Diagnostic', items: ['Current maturity', 'Leadership interviews', 'Baseline evidence'], outputs: ['Maturity map'], color: 'var(--p1)' },
      { code: '02', title: 'Landscape', items: ['Trends', 'Competitors', 'Regulation', 'Emerging tech'], outputs: ['Trend radar'], color: 'var(--p1)' },
      { code: '03', title: 'Opportunities', items: ['User & operational pains', 'Market gaps', 'Internal assets'], outputs: ['Opportunity map'], color: 'var(--p1)' },
      { code: '04', title: 'Objectives', items: ['Innovation thesis', 'Business KPI linkage', 'H1, H2, H3 horizons'], outputs: ['Strategic goals'], color: 'var(--p1)' },
      { code: '05', title: 'Prioritization', items: ['Impact vs. effort', 'Risk profile', 'Strategic fit', 'Funding readiness'], outputs: ['Prioritization matrix'], color: 'var(--p1)' },
      { code: '06', title: 'Roadmap', items: ['Sequencing', 'Dependencies', 'Milestones', 'Team capacity'], outputs: ['Strategic roadmap', 'Initiative portfolio'], color: 'var(--p1)' },
      { code: '07', title: 'Indicators', items: ['Input metrics', 'Outcome metrics', 'Targets & baselines'], outputs: ['KPI dashboard'], color: 'var(--p1)' },
      { code: '08', title: 'Governance', items: ['Roles & ownership', 'Decision rituals', 'Budget rules'], outputs: ['Governance model'], color: 'var(--p1)' },
      { code: '09', title: 'Implementation', items: ['90-day rollout', 'Change management', 'Internal comms'], outputs: ['Implementation plan'], color: 'var(--p1)' },
    ] as PhaseItem[],
    openInnovation: {
      flow: [
        { t: 'Challenge', d: 'Clear, measurable business problem' },
        { t: 'Scouting', d: 'Startups, ICTs, hubs & vendors' },
        { t: 'Selection', d: 'Objective criteria, jury & shortlist' },
        { t: 'Matchmaking', d: 'Connecting business owner & solution' },
        { t: 'PoC', d: 'Scoped pilot with success metrics' },
        { t: 'Validation', d: 'Technical & commercial evaluation' },
        { t: 'Scale', d: 'Contracting, partnership or rollout' },
      ],
      services: [
        'Challenge identification',
        'Startup scouting',
        'Technology scouting',
        'Solution mapping',
        'University linkages',
        'Research center partnerships',
        'Innovation hub connections',
        'Challenge structuring',
        'Open innovation programs',
        'Proofs of concept (PoC)',
        'Controlled experimentation',
        'Strategic partnerships',
        'Solution evaluation',
      ],
    },
    digitalAI: {
      principles: [
        { t: 'Problem before tooling', d: 'Start from operational workflows, user pain, and real data — never from hype.' },
        { t: 'Feasibility first', d: 'Audit data quality, integration effort, cost, risks, and team readiness before building.' },
        { t: 'Measurable value', d: 'Define a baseline and concrete success metric for every AI or automation use case.' },
        { t: 'People & governance', d: 'Pair prototypes with training, change management, and responsible-AI guardrails.' },
      ],
      offer: [
        'Digital diagnostic',
        'Process & journey mapping',
        'Workflow automation',
        'Generative AI',
        'Use-case prioritization',
        'Rapid prototyping',
        'Solution development',
        'Change management',
        'Team enablement',
        'AI governance',
        'Impact evaluation',
      ],
    },
    business: {
      offer: [
        'Market intelligence',
        'Market mapping',
        'Competitive benchmarking',
        'Opportunity scouting',
        'Stakeholder mapping',
        'Partnership development',
        'Consultative prospecting',
        'Business model design',
        'Opportunity validation',
        'Positioning strategy',
        'Trend analysis',
      ],
      deliverables: [
        'Market Map',
        'Benchmarking Study',
        'Intelligence Brief',
        'Opportunity Map',
        'Stakeholder Matrix',
        'Business Model Canvas',
        'Commercial Roadmap',
        'Partnership Plan',
      ],
    },
    structuring: [
      {
        code: 'F1',
        title: 'Discovery',
        color: 'var(--p1)',
        summary: 'Frame the problem before designing a solution. Without baseline evidence, there is no project.',
        items: ['Problem framing', 'Diagnostic', 'Context', 'Stakeholders', 'User needs', 'Opportunities', 'Baseline evidence'],
        outputs: ['Problem statement', 'Stakeholder map', 'Evidence dossier'],
      },
      {
        code: 'F2',
        title: 'Strategic Alignment',
        color: 'var(--p1)',
        summary: 'Anchor the initiative to institutional priorities and articulate expected value.',
        items: ['Objectives', 'Institutional alignment', 'Priorities', 'Impact thesis', 'Value proposition', 'Expected outcomes'],
        outputs: ['Alignment canvas', 'Theory of change'],
      },
      {
        code: 'F3',
        title: 'Project Design',
        color: 'var(--p2)',
        summary: 'Turn intent into an executable blueprint covering scope, timeline, budget, risks, and KPIs.',
        items: ['Scope', 'Work plan', 'Work Breakdown Structure (WBS)', 'Timeline', 'Deliverables', 'Resources', 'Budget', 'Indicators', 'Risk register', 'Governance'],
        outputs: ['Project charter', 'WBS', 'Schedule', 'Budget', 'Risk matrix'],
      },
      {
        code: 'F4',
        title: 'Funding Strategy',
        color: 'var(--p3)',
        summary: 'Match the project to the right funding sources and audit eligibility rule by rule.',
        items: ['Funder mapping', 'Instrument selection', 'Eligibility analysis', 'Fit scoring', 'Matching counterpart', 'Partners', 'Fundraising roadmap'],
        outputs: ['Fit matrix', 'Funding pipeline'],
      },
      {
        code: 'F5',
        title: 'Implementation',
        color: 'var(--p2)',
        summary: 'Execute with transparent tracking, risk control, and disciplined course correction.',
        items: ['Delivery management', 'Project monitoring', 'Governance rituals', 'Risk management', 'Scope control', 'Stakeholder updates', 'KPI tracking'],
        outputs: ['Monitoring dashboard', 'Status reports'],
      },
      {
        code: 'F6',
        title: 'Impact & Evaluation',
        color: 'var(--p4)',
        summary: 'Measure real outcomes, deliver grant accountability, and decide on scale.',
        items: ['Outcome evaluation', 'Indicators', 'Impact evidence', 'Lessons learned', 'Accountability', 'Sustainability', 'Scalability'],
        outputs: ['Impact report', 'Lessons learned'],
      },
    ] as PhaseItem[],
    finep: [
      { code: '01', title: 'Opportunity & eligibility', items: ['Call scouting', 'Readiness check', 'Eligibility audit', 'Call-rule breakdown'], note: 'Every call and credit line carries unique rules; eligibility is never assumed.', color: 'var(--p3)' },
      { code: '02', title: 'Technological challenge', items: ['Technical barrier definition', 'R&D novelty', 'Technological risk', 'Technical objectives'], color: 'var(--p3)' },
      { code: '03', title: 'Project plan', items: ['Scope', 'Work plan', 'Timeline', 'Line-item budget', 'Team & infrastructure'], color: 'var(--p3)' },
      { code: '04', title: 'Counterpart & partners', items: ['Financial/economic matching', 'ICT & corporate partners', 'Cooperation agreements'], color: 'var(--p3)' },
      { code: '05', title: 'Risks & indicators', items: ['Technical & market risks', 'Physical milestones', 'Financial & impact KPIs'], color: 'var(--p3)' },
      { code: '06', title: 'Documentation & submission', items: ['Legal & fiscal docs', 'Technical review', 'Portal submission'], color: 'var(--p3)' },
      { code: '07', title: 'Execution & accountability', items: ['Physical-financial tracking', 'Change requests', 'Grant accountability'], color: 'var(--p3)' },
    ] as PhaseItem[],
    cpsi: [
      { code: 'E1', title: 'Problem Discovery', color: 'var(--p3)', summary: 'Start from verified public pain points and data rather than a pre-picked vendor.', items: ['Public problem identification', 'Diagnostic', 'Stakeholder map', 'Context', 'Evidence', 'Citizen needs'], outputs: ['Problem brief'] },
      { code: 'E2', title: 'Challenge Design', color: 'var(--p3)', summary: 'Specify the challenge and target outcomes so diverse innovative approaches can compete.', items: ['Challenge framing', 'Scope', 'Requirements', 'Expected outcomes', 'Indicators', 'Evaluation criteria'], outputs: ['Challenge statement'], note: 'Under Brazil’s LC 182/2021, the tender may specify only the public problem and expected outcomes without dictating the technical solution.' },
      { code: 'E3', title: 'Market Intelligence', color: 'var(--p3)', summary: 'Validate whether startups, ICTs, or vendors have mature or testable solutions.', items: ['Market sounding', 'Startup mapping', 'Tech landscape', 'Solution scouting', 'Benchmarking'], outputs: ['Solution landscape map'] },
      { code: 'E4', title: 'Procurement Structuring', color: 'var(--p3)', summary: 'Select and structure the procurement instrument jointly with legal and technical teams.', items: ['Instrument structuring', 'Planning', 'Tender docs', 'Scoring criteria', 'Governance', 'Legal & technical review'], outputs: ['Draft tender', 'Scoring matrix'] },
      { code: 'E5', title: 'Selection', color: 'var(--p3)', summary: 'Publish, evaluate proposals via special technical committee, and negotiate testing terms.', items: ['Publication', 'Submissions', 'Technical scoring', 'Selection', 'Negotiation'], outputs: ['Selection minutes'], note: 'LC 182/2021 requires a special evaluation committee of at least 3 qualified members, including 1 civil servant and 1 public university professor in the domain.' },
      { code: 'E6', title: 'Experimentation', color: 'var(--p3)', summary: 'Run controlled real-world pilots with clear metrics and oversight.', items: ['PoC planning', 'Field tests', 'Monitoring', 'Metric tracking', 'Performance review'], outputs: ['Test plan', 'PoC reports'], note: 'CPSI testing contracts run up to 12 months, extendable by another 12 months under LC 182/2021.' },
      { code: 'E7', title: 'Evaluation & Scaling', color: 'var(--p3)', summary: 'Assess verified test outcomes and determine continuity under statutory rules.', items: ['Outcome review', 'Viability', 'Learnings', 'Scalability', 'Supply contract eligibility'], outputs: ['Final evaluation report', 'Scaling decision'], note: 'Upon successful CPSI completion, LC 182/2021 enables a direct supply contract with the tested provider (up to 24 months, renewable once) within statutory caps.' },
    ] as PhaseItem[],
    legal: [
      { t: 'Complementary Law No. 182/2021', d: 'Brazil’s Legal Framework for Startups. Articles 12–15 establish the special innovation tender and the Public Contract for Innovative Solutions (CPSI).', url: 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp182.htm' },
      { t: 'Law No. 14.133/2021', d: 'New Public Procurement Law. Establishes procurement planning, governance, and instruments such as competitive dialogue for innovation.', url: 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm' },
      { t: 'Law No. 10.973/2004', d: 'Brazil’s Innovation Law. Provides instruments including Technological Orders (ETEC) for high-risk public R&D challenges.', url: 'https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2004/lei/l10.973.htm' },
    ],
  };
}

export function getLocalizedFunding(lang: Language) {
  const ptStageLabels = Object.fromEntries(
    FUNDING_DATA.pipelineStages.map((s) => [s, s])
  ) as Record<string, string>;

  if (lang === 'pt-BR') {
    return {
      ...FUNDING_DATA,
      stageLabels: ptStageLabels,
    };
  }

  const stageMap: Record<string, string> = {
    Identificada: 'Identified',
    'Em análise': 'Under review',
    Elegibilidade: 'Eligibility',
    'Projeto em estruturação': 'Structuring',
    Documentação: 'Documentation',
    Submissão: 'Submission',
    Avaliação: 'Evaluation',
    Aprovação: 'Approval',
    Contratação: 'Contracting',
    Execução: 'Execution',
    'Prestação de contas': 'Accountability',
    Encerramento: 'Closure',
  };

  const enItems: Record<string, Partial<FundingOpportunity>> = {
    'finep-subvencao': {
      program: 'Economic Subvention for Innovation',
      modality: 'Non-reimbursable grant',
      audience: 'Brazilian enterprises',
      objective: 'Share costs and technological risks of corporate innovation projects.',
      eligibility: 'Defined per public call (company size, tenure, priority themes, regions).',
      sectors: ['Defined per thematic call'],
      requirements: ['Technological novelty and risk', 'Structured work plan & budget', 'Tax compliance'],
      deadline: 'Per active call',
      values: 'Per active call',
      counterpart: 'Required per call percentage',
      documents: ['FINEP portal proposal', 'Corporate records', 'Compliance certificates'],
      status: 'Monitor calls',
    },
    'finep-credito': {
      program: 'Innovation Credit (Inovacred / Direct)',
      modality: 'Subsidized credit',
      audience: 'SMEs and large companies',
      objective: 'Finance R&D, product development, and industrial modernization with differentiated terms.',
      eligibility: 'Creditworthiness, innovation scope, and operational rules of FINEP or regional agents.',
      sectors: ['Multi-sector'],
      requirements: ['Structured technical-financial project', 'Guarantees & credit analysis'],
      deadline: 'Continuous flow',
      values: 'Tiered by company revenue',
      counterpart: 'Financing share defined per credit line',
      documents: ['Technical plan', 'Financial statements', 'Credit package'],
      status: 'Continuous flow',
    },
    embrapii: {
      program: 'EMBRAPII Cooperative R&D',
      modality: 'ICT–Company co-funding',
      audience: 'Industrial & tech companies',
      objective: 'Co-fund applied R&D executed jointly with accredited EMBRAPII Research Units.',
      eligibility: 'Technical fit with an accredited EMBRAPII Unit and company financial counterpart.',
      sectors: ['Manufacturing, AI, Materials, Biotech, Agro, Energy'],
      requirements: ['Defined technological challenge', 'Co-funding share'],
      deadline: 'Continuous flow',
      values: 'Negotiated per project scope',
      counterpart: 'Shared across EMBRAPII, Unit, and Company',
      documents: ['Technical work plan', 'Cooperation agreement'],
      status: 'Continuous flow',
    },
    'fapesp-pipe': {
      program: 'FAPESP PIPE (Small Business Innovation Research)',
      modality: 'Non-reimbursable grant',
      audience: 'Small businesses in São Paulo State (up to 250 employees)',
      objective: 'Fund technical feasibility (Phase 1) and R&D development (Phase 2) of innovative products.',
      eligibility: 'Company headquartered in SP with qualified lead researcher.',
      sectors: ['Deep tech, Health, Agro, Industry, Software, Sustainability'],
      requirements: ['Scientific/technological challenge', 'Research plan & researcher track record'],
      deadline: 'Quarterly submission cycles',
      values: 'Per FAPESP Phase 1 / Phase 2 guidelines',
      counterpart: 'Typically no mandatory financial counterpart in Phase 1',
      documents: ['Research project', 'SAGe submission', 'Company docs'],
      status: 'Periodic cycles',
    },
    'lei-do-bem': {
      program: 'Lei do Bem (Law 11.196/2005)',
      modality: 'R&D Tax Incentive',
      audience: 'Lucro Real companies investing in R&D',
      objective: 'Reduce corporate income tax (IRPJ/CSLL) over qualifying technological R&D expenditures.',
      eligibility: 'Real-profit tax regime, taxable profit, tax compliance, and qualifying R&D activities.',
      sectors: ['All sectors with technological R&D'],
      requirements: ['R&D project technical dossiers', 'Dedicated accounting', 'Annual FormP&D to MCTI'],
      deadline: 'Annual filing (FormP&D)',
      values: 'Proportional to qualifying R&D spend',
      counterpart: 'Company invests directly and deducts incentives',
      documents: ['Technical R&D descriptions', 'Accounting ledger', 'FormP&D'],
      status: 'Annual cycle',
    },
    'bndes-inovacao': {
      program: 'BNDES Innovation & Digitalization Lines',
      modality: 'Long-term credit',
      audience: 'Brazilian enterprises across sizes',
      objective: 'Support industrial modernization, digitalization, R&D infrastructure, and innovation scale-up.',
      eligibility: 'Compliance with BNDES operational and credit criteria.',
      sectors: ['Industry, Infrastructure, Technology, Services'],
      requirements: ['Investment plan', 'Credit and financial documentation'],
      deadline: 'Continuous flow',
      values: 'Per BNDES line rules',
      counterpart: 'Per financing share rules',
      documents: ['Business & investment plan', 'Financial package'],
      status: 'Continuous flow',
    },
    'cnpq-chamadas': {
      program: 'CNPq Calls & R&D Fellowships',
      modality: 'Grants & fellowships',
      audience: 'Researchers, ICTs, and partner companies',
      objective: 'Support scientific research, technology fellowships, and talent integration in innovation projects.',
      eligibility: 'Defined per CNPq public call.',
      sectors: ['Science, Technology & Innovation'],
      requirements: ['Lattes CV alignment', 'Research plan'],
      deadline: 'Per active call',
      values: 'Per call rules',
      counterpart: 'Varies by call',
      documents: ['Proposal in Carlos Chagas Platform'],
      status: 'Monitor calls',
    },
    'sistema-industria': {
      program: 'Industry System Innovation Calls (SENAI / SESI)',
      modality: 'Cooperative R&D & grants',
      audience: 'Industrial companies & startups',
      objective: 'Accelerate industrial R&D, prototypes, and productivity solutions with SENAI Innovation Institutes.',
      eligibility: 'Defined per national or regional call.',
      sectors: ['Manufacturing, Energy, Health & Safety, Digital'],
      requirements: ['Industrial problem fit', 'Execution plan with SENAI unit'],
      deadline: 'Per open call',
      values: 'Per call rules',
      counterpart: 'Economic or financial counterpart per call',
      documents: ['Proposal on Platform', 'Company documentation'],
      status: 'Monitor calls',
    },
  };

  return {
    instrumentTypes: [
      { id: 'nr', label: 'Non-reimbursable grant', desc: 'Economic subvention and grants where funds are not repaid; typically require counterpart matching.' },
      { id: 'credito', label: 'Innovation credit', desc: 'Reimbursable financing with preferential rates and grace periods for R&D and modernization.' },
      { id: 'fiscal', label: 'Tax incentives', desc: 'Corporate tax reductions on qualifying R&D investments, such as Brazil’s Lei do Bem.' },
      { id: 'coop', label: 'ICT–Company R&D', desc: 'Shared R&D projects co-funded with universities and accredited research centers.' },
      { id: 'invest', label: 'Equity / Venture', desc: 'Venture capital, corporate venture capital (CVC), and angel investment.' },
      { id: 'programa', label: 'Programs & calls', desc: 'Public and private innovation programs, acceleration tracks, and open challenges.' },
    ],
    sources: [
      { name: 'FINEP', type: 'nr', also: ['credito'], desc: 'Brazil’s federal innovation agency operating economic subvention grants, credit lines, and thematic calls.', url: 'https://www.finep.gov.br' },
      { name: 'BNDES', type: 'credito', also: ['nr', 'invest'], desc: 'Development bank offering innovation credit, digitalization lines, and thematic programs.', url: 'https://www.bndes.gov.br' },
      { name: 'EMBRAPII', type: 'coop', also: [], desc: 'Non-reimbursable co-funding for R&D projects between companies and accredited research units.', url: 'https://embrapii.org.br' },
      { name: 'CNPq', type: 'programa', also: ['nr'], desc: 'Research grants, fellowships, and science-industry talent programs.', url: 'https://www.gov.br/cnpq/pt-br' },
      { name: 'FAPESP', type: 'nr', also: ['programa'], desc: 'São Paulo Research Foundation, including the PIPE program for innovative small businesses.', url: 'https://fapesp.br' },
      { name: 'State Foundations (FAPs)', type: 'nr', also: ['programa'], desc: 'State-level research foundations with regional innovation grants and calls.', url: 'https://confap.org.br' },
      { name: 'Lei do Bem', type: 'fiscal', also: [], desc: 'Law 11.196/2005 offering corporate tax deductions for companies investing in R&D.', url: 'https://www.gov.br/mcti/pt-br' },
      { name: 'VC & CVC Funds', type: 'invest', also: [], desc: 'Venture capital, corporate venture capital, and angel investors.', url: null },
      { name: 'Industry System (SENAI)', type: 'programa', also: ['nr', 'coop'], desc: 'National innovation calls and cooperative R&D with SENAI Innovation Institutes.', url: 'https://www.portaldaindustria.com.br' },
    ],
    pipelineStages: FUNDING_DATA.pipelineStages,
    stageLabels: stageMap,
    items: FUNDING_DATA.items.map((item) => ({
      ...item,
      ...(enItems[item.id] || {}),
    })),
    fitQuestions: [
      { id: 'q1', q: 'The project has a clearly framed technological challenge and verifiable novelty.', w: 20 },
      { id: 'q2', q: 'Company legal entity, tax compliance, and governance documents are up to date.', w: 15 },
      { id: 'q3', q: 'Scope, work plan, schedule, and line-item budget are already drafted.', w: 20 },
      { id: 'q4', q: 'Financial or economic counterpart capacity matches typical call rules.', w: 15, only: 'nr' },
      { id: 'q5', q: 'A qualified technical team or ICT research partner is identified.', w: 15 },
      { id: 'q6', q: 'Company operates under Lucro Real with taxable profit for R&D deductions.', w: 25, only: 'fiscal' },
      { id: 'q7', q: 'Credit capacity and financial statements are audited and ready for credit review.', w: 20, only: 'credito' },
      { id: 'q8', q: 'Expected market or industrial impact metrics are defined.', w: 15 },
    ],
  };
}

export function getLocalizedCpsiDemo(lang: Language) {
  if (lang === 'pt-BR') return CPSI_DEMO;
  return {
    org: 'Illustrative Municipal Secretariat (Demo)',
    challenges: [
      { id: 'D-01', title: 'Reduce waiting queues in primary healthcare triage', area: 'Public Health', stage: 6, stageLabel: 'Experimentation', status: 'ok' as const, statusLabel: 'PoC running', proposals: 14, kpi: 'Average triage time', baseline: '42 min', months: '8/12' },
      { id: 'D-02', title: 'Predictive monitoring of urban drainage bottlenecks', area: 'Urban Infrastructure', stage: 4, stageLabel: 'Procurement Structuring', status: 'info' as const, statusLabel: 'Drafting tender', proposals: null, kpi: 'Alert lead time', baseline: 'No baseline', months: '—' },
      { id: 'D-03', title: 'Automated tracking of school-transport routes', area: 'Education', stage: 5, stageLabel: 'Selection', status: 'warn' as const, statusLabel: 'Committee scoring', proposals: 9, kpi: 'Route compliance %', baseline: '71%', months: '—' },
      { id: 'D-04', title: 'Energy efficiency across public administrative buildings', area: 'Sustainability', stage: 7, stageLabel: 'Evaluation & Scaling', status: 'ok' as const, statusLabel: 'Evaluating scale', proposals: 11, kpi: 'kWh reduction', baseline: '18% achieved', months: '12/12' },
      { id: 'D-05', title: 'Streamline low-risk municipal business licensing', area: 'Economic Development', stage: 2, stageLabel: 'Challenge Design', status: 'idle' as const, statusLabel: 'Scoping challenge', proposals: null, kpi: 'Days to license', baseline: 'TBD', months: '—' },
    ],
  };
}

export function getLocalizedPmDemo(lang: Language) {
  const ptColumnLabels = Object.fromEntries(
    PM_DEMO.kanban.columns.map((c) => [c, c])
  ) as Record<string, string>;

  if (lang === 'pt-BR') {
    return {
      ...PM_DEMO,
      kanban: {
        ...PM_DEMO.kanban,
        columnLabels: ptColumnLabels,
      },
    };
  }
  return {
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    projects: [
      { id: 'P-101', name: 'Internal Innovation Challenges Program', pillar: 'Innovation', status: 'ok' as const, statusLabel: 'On track', progress: 72, start: 1, end: 8, budget: 180000, spent: 121000, funding: 'Internal budget', owner: 'Innovation Unit', stakeholders: ['Board', 'HR', 'Operations'], indicator: 'Ideas evaluated in funnel', milestones: [{ m: 3, t: 'Launch' }, { m: 8, t: 'Demo day' }] },
      { id: 'P-102', name: 'Applied AI Service Desk Pilot', pillar: 'Tech & AI', status: 'warn' as const, statusLabel: 'Attention', progress: 45, start: 3, end: 10, budget: 240000, spent: 138000, funding: 'Internal budget', owner: 'IT', stakeholders: ['Support', 'Legal', 'IT'], indicator: 'Average response time', milestones: [{ m: 5, t: 'PoC' }, { m: 10, t: 'Scale decision' }] },
      { id: 'P-103', name: 'FINEP Grant Proposal Structuring', pillar: 'Funding', status: 'info' as const, statusLabel: 'Structuring', progress: 30, start: 4, end: 7, budget: 60000, spent: 18000, funding: 'Public call (demo)', owner: 'PMO', stakeholders: ['R&D', 'Finance', 'Partner ICT'], indicator: 'Eligibility checks passed', milestones: [{ m: 6, t: 'Submission' }] },
      { id: 'P-104', name: 'Core ERP Modernization', pillar: 'Digital Transformation', status: 'risk' as const, statusLabel: 'At risk', progress: 38, start: 1, end: 12, budget: 520000, spent: 310000, funding: 'Credit line (demo)', owner: 'IT', stakeholders: ['Finance', 'Procurement', 'Vendor'], indicator: 'Migrated workflows', milestones: [{ m: 6, t: 'Phase 1 go-live' }, { m: 12, t: 'Final go-live' }] },
      { id: 'P-105', name: 'Open Innovation Industrial Challenge', pillar: 'Open Innovation', status: 'ok' as const, statusLabel: 'On track', progress: 60, start: 5, end: 11, budget: 150000, spent: 70000, funding: 'Partnership (demo)', owner: 'Innovation Unit', stakeholders: ['Startups', 'Regional Hub', 'Operations'], indicator: 'Active PoCs', milestones: [{ m: 7, t: 'Selection' }, { m: 11, t: 'PoC results' }] },
      { id: 'P-106', name: 'Digital Literacy & UX Enablement Track', pillar: 'People', status: 'idle' as const, statusLabel: 'Planned', progress: 5, start: 9, end: 12, budget: 45000, spent: 0, funding: 'Internal budget', owner: 'HR', stakeholders: ['HR', 'Leadership'], indicator: 'Trained employees', milestones: [{ m: 9, t: 'Kick-off' }] },
    ],
    kanban: {
      columns: PM_DEMO.kanban.columns,
      columnLabels: {
        Backlog: 'Backlog',
        'Em andamento': 'In Progress',
        'Em revisão': 'In Review',
        Concluído: 'Done',
      } as Record<string, string>,
      cards: [
        { id: 'T1', t: 'Define idea evaluation criteria', p: 'P-101', col: 'Concluído', due: 'Mar' },
        { id: 'T2', t: 'Map support knowledge base', p: 'P-102', col: 'Em andamento', due: 'May' },
        { id: 'T3', t: 'Legal review on data privacy', p: 'P-102', col: 'Em revisão', due: 'May' },
        { id: 'T4', t: 'Call eligibility checklist', p: 'P-103', col: 'Em andamento', due: 'Apr' },
        { id: 'T5', t: 'Line-item R&D budget', p: 'P-103', col: 'Backlog', due: 'May' },
        { id: 'T6', t: 'Phase 1 migration contingency plan', p: 'P-104', col: 'Em andamento', due: 'Jun' },
        { id: 'T7', t: 'Publish open challenge brief', p: 'P-105', col: 'Concluído', due: 'May' },
        { id: 'T8', t: 'Assemble selection committee', p: 'P-105', col: 'Backlog', due: 'Jul' },
        { id: 'T9', t: 'Digital skills baseline survey', p: 'P-106', col: 'Backlog', due: 'Sep' },
      ],
    },
    risks: [
      { id: 'R1', p: 'P-104', risk: 'Vendor delay in Phase 1 delivery', prob: 4, impact: 5, response: 'Contractual milestones and contingency plan' },
      { id: 'R2', p: 'P-102', risk: 'Personal data compliance constraints', prob: 3, impact: 4, response: 'Legal sign-off and data anonymization' },
      { id: 'R3', p: 'P-103', risk: 'Proposal missing a call eligibility rule', prob: 3, impact: 5, response: 'Rule-by-rule checklist before drafting' },
      { id: 'R4', p: 'P-105', risk: 'Low startup application volume', prob: 2, impact: 3, response: 'Co-promotion with regional innovation hub' },
      { id: 'R5', p: 'P-101', risk: 'Limited team bandwidth for pilots', prob: 3, impact: 2, response: 'Executive sponsorship and protected hours' },
    ],
    deliverables: [
      { p: 'P-101', d: 'Idea funnel live', status: 'ok' as const, label: 'Delivered' },
      { p: 'P-102', d: 'PoC performance report', status: 'warn' as const, label: 'In progress' },
      { p: 'P-103', d: 'Grant proposal submitted', status: 'info' as const, label: 'Structuring' },
      { p: 'P-104', d: 'Phase 1 go-live', status: 'risk' as const, label: 'Delayed' },
      { p: 'P-105', d: 'Challenge guidelines', status: 'ok' as const, label: 'Delivered' },
      { p: 'P-106', d: 'Enablement curriculum', status: 'idle' as const, label: 'Not started' },
    ],
  };
}

export function getLocalizedLabItems(lang: Language): LabItem[] {
  if (lang === 'pt-BR') return LAB_ITEMS;
  const enLab: Record<string, Partial<LabItem>> = {
    'plataforma-portfolio': {
      title: 'Data-Driven Modular Bilingual Portfolio Platform',
      problem: 'The legacy static site was split across 14 separate HTML pages, fragmenting the visitor journey between career history, cases, and interactive tools.',
      hypothesis: 'Consolidating navigation into 6 executive views with a strict editorial design system, UX/UI showcase, and bilingual JSON layer improves clarity without sacrificing depth.',
      solution: 'Static React + TypeScript SPA built for GitHub Pages with local PT-BR/EN JSON dictionaries, EmailJS contact flow, and live interactive methodology tools.',
      process: ['Information architecture audit', 'Editorial design system & tokens', 'Bilingual PT-BR/EN architecture', 'Interactive diagnostics & static build'],
      prototype: { label: 'View repositories on GitHub', externalUrl: 'https://github.com/Guscodex' },
      results: 'Cohesive, fast, GitHub Pages-ready static platform grounded in verified CV data.',
      learnings: 'Clean information architecture and restrained UI craft communicate executive seniority far better than ornamental templates.',
    },
    'diagnostico-maturidade': {
      title: '11-Dimension Innovation Maturity Diagnostic',
      problem: 'Innovation assessments often stay buried in spreadsheets that fail to spark clear executive discussions.',
      hypothesis: 'An interactive 11-dimension SVG radar makes priority gaps and trade-offs immediately tangible.',
      solution: 'Client-side self-assessment sliders, live SVG spider chart, and dynamic recommendations for lowest-scoring dimensions.',
      process: ['Dimension modeling', '5-level maturity scale', 'Gap recommendation rules', 'Interactive SVG UI'],
      prototype: { label: 'Open diagnostic', target: { section: 'consulting', consultingTab: 'diagnostic' } },
      results: 'Working interactive prototype operating 100% client-side.',
      learnings: 'Automated recommendations structure the workshop conversation; human interviews still validate root causes.',
    },
    'funding-pipeline': {
      title: 'Funding Pipeline & Weighted Eligibility Checker',
      problem: 'Grant opportunities slip through emails and spreadsheets, and teams draft proposals before verifying eligibility.',
      hypothesis: 'A visual 12-stage pipeline paired with a weighted screening checklist prevents wasted proposal effort.',
      solution: 'Structured instrument briefs (FINEP, BNDES, EMBRAPII, FAPESP, Lei do Bem), draggable 12-stage board, and weighted fit estimator.',
      process: ['Opportunity data schema', '12-stage lifecycle', 'Weighted fit logic', 'Local persistence'],
      prototype: { label: 'Open Funding Hub', target: { section: 'consulting', consultingTab: 'funding' } },
      results: 'Working static prototype with illustrative funding data.',
      learnings: 'Generic checklists serve as rapid triage; every formal submission still requires line-by-line call verification.',
    },
    'pm-dashboard': {
      title: 'Strategic PMO Portfolio Dashboard',
      problem: 'Steering committees make stronger decisions when status, risks, budgets, and milestones appear side by side.',
      hypothesis: 'Combining KPIs, Gantt, Kanban, and a 5×5 risk matrix in one clean view accelerates executive prioritization.',
      solution: 'Interactive static dashboard built with custom SVG charts, CSS Grid Gantt, and draggable local Kanban.',
      process: ['Portfolio KPI definition', 'SVG visualizations', 'Interactive board states'],
      prototype: { label: 'Open PMO Dashboard', target: { section: 'lab', labTab: 'pmo' } },
      results: 'Working demonstration dashboard with zero heavy charting dependencies.',
      learnings: 'Clear visual hierarchy and tabular numerals outperform dense multi-color dashboards.',
    },
    'cpsi-tracker': {
      title: 'Public Innovation Challenge Tracker (CPSI)',
      problem: 'Public agencies struggle to maintain transparent visibility across the 7 stages of a CPSI innovation procurement.',
      hypothesis: 'Mapping active public challenges directly to LC 182/2021 lifecycle stages aids governance and auditability.',
      solution: 'Interactive 7-stage CPSI explorer and demonstrative public-challenge pipeline.',
      process: ['7-stage CPSI framework', 'Legal mapping (LC 182/2021)', 'Tracker UI'],
      prototype: { label: 'Open CPSI panel', target: { section: 'consulting', consultingTab: 'funding', anchor: 'cpsi-section' } },
      results: 'Working demonstrative panel integrated into Funding Hub.',
      learnings: 'Documenting evidence at every stage is essential for audit readiness in public innovation.',
    },
    'editor-ia': {
      title: 'Generative AI Image Editing Experiment',
      problem: 'Explore practical natural-language image editing UX for non-technical users.',
      hypothesis: 'A minimal upload + prompt workflow makes generative visual iteration approachable.',
      solution: 'Previous React prototype integrated with the Gemini API.',
      process: ['Upload UX', 'Prompt ergonomics', 'Result preview'],
      results: 'Validated as an experiment; removed from the public static site to avoid exposing private API keys on the client.',
      learnings: 'Production AI features require a protected server proxy or serverless function to secure credentials.',
    },
    acessibilidade: {
      title: 'Native Accessibility: Type Scale, High Contrast & Keyboard',
      problem: 'Portfolios rarely offer real reading accommodations for low-vision or keyboard-only visitors.',
      hypothesis: 'Token-driven light/dark/high-contrast modes and font scaling broaden access without cluttering the layout.',
      solution: 'Global CSS custom properties, persistent display controls in the footer, ARIA semantics, and skip links.',
      process: ['WCAG AA contrast audit', 'Keyboard focus testing', 'Semantic landmarks'],
      results: 'Built natively into this platform’s design system.',
      learnings: 'Accessibility works best when encoded directly into design tokens rather than bolted on later.',
    },
    'ia-workflow': {
      title: 'Applied AI in Project Structuring Workflows',
      problem: 'Repetitive structuring tasks (call summaries, compliance checklists, draft schedules) consume valuable analytical time.',
      hypothesis: 'AI assistants accelerate early drafts when paired with mandatory human verification of rules and numbers.',
      solution: 'Structured workflow mapping AI support across the 6 project-structuring phases with explicit human review gates.',
      process: ['Phase task mapping', 'Prompt testing', 'Human-in-the-loop checkpoints'],
      results: 'Ongoing applied research; findings are documented progressively.',
      learnings: 'AI accelerates synthesis and organization; eligibility and strategic judgment remain strictly human.',
    },
  };

  return LAB_ITEMS.map((item) => ({
    ...item,
    ...(enLab[item.id] || {}),
  }));
}

export function getLocalizedInsights(lang: Language): { themes: string[]; articles: InsightArticle[] } {
  if (lang === 'pt-BR') return { themes: INSIGHT_THEMES, articles: INSIGHTS };

  const themes = [
    'Funding & Grants',
    'Project Management',
    'Public Policy',
    'Open Innovation',
    'Startups',
    'Artificial Intelligence',
    'Digital Transformation',
  ];

  const articles: InsightArticle[] = [
    {
      id: 'do-desafio-ao-projeto-financiavel',
      title: 'From raw challenge to fundable R&D project',
      category: 'Framework',
      themes: ['Funding & Grants', 'Project Management'],
      status: 'rascunho',
      date: null,
      readMin: 4,
      excerpt:
        'Why so many funding proposals start from the grant call and fail eligibility — and how reversing the sequence changes results.',
      body: [
        {
          h: 'The common trap',
          p: 'Many organizations open a funding call, like the ticket size, and try to force-fit an existing idea into the form. The resulting proposal fills text boxes without proving the technological challenge, risk profile, or measurable impact funders expect.',
        },
        {
          h: 'Reversing the sequence',
          p: 'A stronger path begins with the problem: baseline evidence, stakeholders, and target outcomes. Next comes project design — scope, work plan, budget, and risk register. Only then should you match funding instruments by auditing eligibility rule by rule.',
        },
        {
          h: 'Fit is analysis, not opinion',
          p: 'Each call specifies eligible company sizes, themes, counterpart matching, and legal documents. Running a weighted eligibility triage before drafting saves weeks of misdirected effort.',
        },
        {
          h: 'In practice',
          p: 'The 6-phase structuring framework and Funding Hub in this portfolio demonstrate how to organize project readiness and opportunity pipelines systematically.',
        },
      ],
    },
    {
      id: 'cpsi-comprar-o-problema',
      title: 'CPSI: Procuring the problem instead of pre-picking the solution',
      category: 'Analysis',
      themes: ['Public Policy', 'Open Innovation', 'Startups'],
      status: 'rascunho',
      date: null,
      readMin: 5,
      excerpt:
        'How Brazil’s Legal Framework for Startups (LC 182/2021) enables public agencies to specify problems and outcomes while letting the market propose solutions.',
      body: [
        {
          h: 'A shift in procurement logic',
          p: 'Traditional public procurement requires specifying the exact asset or software upfront. Complementary Law 182/2021 introduced another path: the tender may define only the public problem and desired outcomes, allowing competing solutions to be scored on problem-solving potential and feasibility.',
        },
        {
          h: 'Test before scaling',
          p: 'The Public Contract for Innovative Solutions (CPSI) runs for up to 12 months (renewable for 12 more) as a real-world testing phase. When metrics are achieved, the law allows a follow-on supply contract under defined statutory limits.',
        },
        {
          h: 'Where initiatives stumble',
          p: 'Vague challenge statements lacking baselines or KPIs, combined with weak market intelligence before publishing the tender. Strong Problem Discovery and Market Intelligence are decisive.',
        },
        {
          h: 'Important note',
          p: 'This essay is methodological and never replaces formal legal counsel from the contracting public agency.',
        },
      ],
    },
    {
      id: 'ia-comeca-pelo-processo',
      title: 'Organizational AI starts with the workflow, not the model',
      category: 'Perspective',
      themes: ['Artificial Intelligence', 'Digital Transformation'],
      status: 'rascunho',
      date: null,
      readMin: 3,
      excerpt:
        'Before picking an AI tool, map the workflow, available data, and the metric that will actually prove business value.',
      body: [
        {
          h: 'Tooling is not strategy',
          p: 'Executive urgency around AI often pushes teams to adopt tools before mapping workflows. Without a baseline process and indicator, proving whether a pilot delivered value becomes impossible.',
        },
        {
          h: 'Three grounding questions',
          p: 'Which workflow carries clear friction and meaningful volume? What data exists and who owns its quality? Which metric will confirm real impact? Answering these makes technology selection straightforward.',
        },
        {
          h: 'People and guardrails',
          p: 'Team enablement and responsible-use guidelines belong in the project from day one — never as an afterthought after deployment.',
        },
      ],
    },
  ];

  return { themes, articles };
}
