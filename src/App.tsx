import React, { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import {
  type ConsultingTab,
  type LabTab,
  type NavIntent,
  type RouteSection,
} from './data/portfolioData';
import { getLocalizedInsights, getLocalizedProjects } from './data/localizedContent';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { Layout, type DisplayPrefs } from './components/Layout';
import { HomeView } from './views/HomeView';
import { UxUiView } from './views/UxUiView';
import { TrajectoryView } from './views/TrajectoryView';
import { ProjectsView } from './views/ProjectsView';
import { ConsultingView } from './views/ConsultingView';
import { LabInsightsView } from './views/LabInsightsView';
import { ContactView } from './views/ContactView';

const PREFS_KEY = 'gvs:v2:prefs';

function loadPrefs(): DisplayPrefs {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<DisplayPrefs>;
      return {
        theme: parsed.theme === 'dark' ? 'dark' : 'light',
        fontScale:
          parsed.fontScale === 'lg' || parsed.fontScale === 'xl' ? parsed.fontScale : 'base',
        highContrast: Boolean(parsed.highContrast),
      };
    }
  } catch {
    // ignore storage errors
  }
  const prefersDark =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;
  return {
    theme: prefersDark ? 'dark' : 'light',
    fontScale: 'base',
    highContrast: false,
  };
}

interface ParsedHash {
  section: RouteSection;
  caseId: string | null;
  consultingTab: ConsultingTab;
  labTab: LabTab;
  articleId: string | null;
}

function parseHash(): ParsedHash {
  const fallback: ParsedHash = {
    section: 'home',
    caseId: null,
    consultingTab: 'services',
    labTab: 'pmo',
    articleId: null,
  };

  if (typeof window === 'undefined') return fallback;
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) return fallback;

  const [head, sub] = raw.split('/');

  switch (head) {
    case 'ux-ui':
    case 'uxui':
      return { ...fallback, section: 'uxui' };
    case 'projects':
      return { ...fallback, section: 'projects', caseId: sub || null };
    case 'consulting': {
      const validTabs: ConsultingTab[] = ['services', 'diagnostic', 'structuring', 'funding'];
      const tab = validTabs.includes(sub as ConsultingTab) ? (sub as ConsultingTab) : 'services';
      return { ...fallback, section: 'consulting', consultingTab: tab };
    }
    case 'trajectory':
      return { ...fallback, section: 'trajectory' };
    case 'lab': {
      const validLab: LabTab[] = ['pmo', 'experiments', 'insights'];
      const tab = validLab.includes(sub as LabTab) ? (sub as LabTab) : 'pmo';
      return { ...fallback, section: 'lab', labTab: tab };
    }
    case 'contact':
      return { ...fallback, section: 'contact' };
    case 'home':
    default:
      return fallback;
  }
}

function buildHash(
  section: RouteSection,
  opts: {
    caseId?: string | null;
    consultingTab?: ConsultingTab;
    labTab?: LabTab;
  }
): string {
  switch (section) {
    case 'uxui':
      return '#ux-ui';
    case 'projects':
      return opts.caseId ? `#projects/${opts.caseId}` : '#projects';
    case 'consulting':
      return opts.consultingTab && opts.consultingTab !== 'services'
        ? `#consulting/${opts.consultingTab}`
        : '#consulting';
    case 'trajectory':
      return '#trajectory';
    case 'lab':
      return opts.labTab && opts.labTab !== 'pmo' ? `#lab/${opts.labTab}` : '#lab';
    case 'contact':
      return '#contact';
    case 'home':
    default:
      return '#home';
  }
}

function AppShell() {
  const { lang, dict } = useLanguage();
  const initial = parseHash();

  const [section, setSection] = useState<RouteSection>(initial.section);
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(initial.caseId);
  const [consultingTab, setConsultingTab] = useState<ConsultingTab>(initial.consultingTab);
  const [consultingAnchor, setConsultingAnchor] = useState<string | null>(null);
  const [labTab, setLabTab] = useState<LabTab>(initial.labTab);
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(initial.articleId);
  const [prefillServiceId, setPrefillServiceId] = useState<string | null>(null);
  const [prefs, setPrefs] = useState<DisplayPrefs>(loadPrefs);

  // Sync display preferences to <html>
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', prefs.theme === 'dark' && !prefs.highContrast);
    if (prefs.fontScale === 'base') {
      root.removeAttribute('data-font');
    } else {
      root.setAttribute('data-font', prefs.fontScale);
    }
    if (prefs.highContrast) {
      root.setAttribute('data-contrast', 'high');
    } else {
      root.removeAttribute('data-contrast');
    }
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch {
      // ignore
    }
  }, [prefs]);

  // Listen to browser hashchange for GitHub Pages static deep linking & Back/Forward
  useEffect(() => {
    const onHashChange = () => {
      const next = parseHash();
      setSection(next.section);
      setSelectedCaseId(next.caseId);
      setConsultingTab(next.consultingTab);
      setLabTab(next.labTab);
      setSelectedArticleId(next.articleId);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Bilingual dynamic document title & og:title
  useEffect(() => {
    const base = 'Gustavo Vilela Santos';
    const routeTitles: Record<RouteSection, string> = {
      home: dict.meta.titleHome,
      uxui: dict.meta.titleUxUi,
      projects: dict.meta.titleProjects,
      consulting: dict.meta.titleConsulting,
      trajectory: dict.meta.titleTrajectory,
      lab: dict.meta.titleLab,
      contact: dict.meta.titleContact,
    };
    let title = routeTitles[section];

    if (section === 'projects' && selectedCaseId) {
      const proj = getLocalizedProjects(lang).find((p) => p.id === selectedCaseId);
      title = proj ? `${proj.title} · ${base}` : dict.meta.titleProjects;
    } else if (section === 'lab' && labTab === 'insights' && selectedArticleId) {
      const art = getLocalizedInsights(lang).articles.find((a) => a.id === selectedArticleId);
      title = art ? `${art.title} · ${base}` : dict.meta.titleLab;
    }

    document.title = title;
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);
  }, [section, selectedCaseId, labTab, selectedArticleId, lang, dict]);

  const syncHash = useCallback(
    (
      nextSection: RouteSection,
      opts: { caseId?: string | null; consultingTab?: ConsultingTab; labTab?: LabTab } = {}
    ) => {
      const targetHash = buildHash(nextSection, opts);
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
    },
    []
  );

  const handleNavigate = useCallback(
    (intent: NavIntent) => {
      setSection(intent.section);

      const nextCaseId = intent.section === 'projects' ? intent.caseId ?? null : null;
      setSelectedCaseId(nextCaseId);

      const nextConsultingTab =
        intent.section === 'consulting' && intent.consultingTab
          ? intent.consultingTab
          : consultingTab;
      if (intent.section === 'consulting') {
        if (intent.consultingTab) setConsultingTab(intent.consultingTab);
        setConsultingAnchor(intent.anchor ?? null);
      } else {
        setConsultingAnchor(null);
      }

      const nextLabTab = intent.section === 'lab' && intent.labTab ? intent.labTab : labTab;
      if (intent.section === 'lab') {
        if (intent.labTab) setLabTab(intent.labTab);
        setSelectedArticleId(intent.articleId ?? null);
      } else {
        setSelectedArticleId(null);
      }

      if (intent.section === 'contact') {
        setPrefillServiceId(intent.serviceId ?? null);
      } else {
        setPrefillServiceId(null);
      }

      syncHash(intent.section, {
        caseId: nextCaseId,
        consultingTab: intent.section === 'consulting' ? nextConsultingTab : undefined,
        labTab: intent.section === 'lab' ? nextLabTab : undefined,
      });

      if (!intent.anchor) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [consultingTab, labTab, syncHash]
  );

  const handleUpdatePrefs = useCallback((next: Partial<DisplayPrefs>) => {
    setPrefs((prev) => ({ ...prev, ...next }));
  }, []);

  return (
    <Layout
      activeSection={section}
      onNavigate={handleNavigate}
      prefs={prefs}
      onUpdatePrefs={handleUpdatePrefs}
    >
      {section === 'home' && <HomeView onNavigate={handleNavigate} />}

      {section === 'uxui' && <UxUiView onNavigate={handleNavigate} />}

      {section === 'trajectory' && <TrajectoryView onNavigate={handleNavigate} />}

      {section === 'projects' && (
        <ProjectsView
          selectedCaseId={selectedCaseId}
          onSelectCase={(id) => {
            setSelectedCaseId(id);
            syncHash('projects', { caseId: id });
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onNavigate={handleNavigate}
        />
      )}

      {section === 'consulting' && (
        <ConsultingView
          activeTab={consultingTab}
          onTabChange={(tab) => {
            setConsultingTab(tab);
            setConsultingAnchor(null);
            syncHash('consulting', { consultingTab: tab });
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          anchor={consultingAnchor}
          onNavigate={handleNavigate}
        />
      )}

      {section === 'lab' && (
        <LabInsightsView
          activeTab={labTab}
          onTabChange={(tab) => {
            setLabTab(tab);
            setSelectedArticleId(null);
            syncHash('lab', { labTab: tab });
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          selectedArticleId={selectedArticleId}
          onSelectArticle={(id) => {
            setSelectedArticleId(id);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onNavigate={handleNavigate}
        />
      )}

      {section === 'contact' && (
        <ContactView prefillServiceId={prefillServiceId} onNavigate={handleNavigate} />
      )}
    </Layout>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <AppShell />
      </LanguageProvider>
    </MotionConfig>
  );
}
