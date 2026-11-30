import React, { useState } from 'react';
import { Menu, X, Sun, Moon, Contrast, ArrowUpRight, Globe } from 'lucide-react';
import { PROFILE, type NavIntent, type RouteSection } from '../data/portfolioData';
import { useLanguage } from '../i18n/LanguageContext';

export interface DisplayPrefs {
  theme: 'light' | 'dark';
  fontScale: 'base' | 'lg' | 'xl';
  highContrast: boolean;
}

export function Layout({
  activeSection,
  onNavigate,
  prefs,
  onUpdatePrefs,
  children,
}: {
  activeSection: RouteSection;
  onNavigate: (intent: NavIntent) => void;
  prefs: DisplayPrefs;
  onUpdatePrefs: (next: Partial<DisplayPrefs>) => void;
  children: React.ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, setLang, dict } = useLanguage();

  const navItems: { id: RouteSection; label: string }[] = [
    { id: 'uxui', label: dict.nav.uxui },
    { id: 'projects', label: dict.nav.projects },
    { id: 'consulting', label: dict.nav.consulting },
    { id: 'trajectory', label: dict.nav.trajectory },
    { id: 'lab', label: dict.nav.lab },
  ];

  const mobileNavItems: { id: RouteSection; label: string }[] = [
    { id: 'home', label: dict.nav.home },
    ...navItems,
  ];

  const handleNav = (intent: NavIntent) => {
    setMobileOpen(false);
    onNavigate(intent);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--paper)] text-[var(--ink)]">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[var(--ink)] focus:text-[var(--paper)] focus:rounded-md text-sm font-medium"
      >
        {dict.a11y.skipToContent}
      </a>

      {/* Clean 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 h-16 border-b border-[var(--line)] bg-[var(--paper)]/92 backdrop-blur-md">
        <div className="max-w-[1180px] h-full mx-auto px-4 sm:px-8 flex items-center justify-between gap-6 sm:gap-8">
          {/* Zone 1: Single-line Brand Wordmark (returns to Home) */}
          <button
            type="button"
            onClick={() => handleNav({ section: 'home' })}
            aria-current={activeSection === 'home' ? 'page' : undefined}
            className="font-display text-lg font-semibold tracking-tight text-[var(--ink)] whitespace-nowrap shrink-0 cursor-pointer hover:text-[var(--accent)] transition-colors"
          >
            {PROFILE.shortName}
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav aria-label={dict.a11y.mainNav} className="hidden md:flex items-center gap-6 lg:gap-7">
            {navItems.map((item) => {
              const current = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={current ? 'page' : undefined}
                  onClick={() => handleNav({ section: item.id })}
                  className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    current
                      ? 'text-[var(--ink)]'
                      : 'text-[var(--ink-2)] hover:text-[var(--ink)]'
                  }`}
                >
                  {item.label}
                  {current && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-[var(--accent)]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Compact PT | EN language switcher + Primary Contact CTA */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div
              role="group"
              aria-label={dict.a11y.languageSwitcher}
              className="inline-flex items-center rounded-lg border border-[var(--line)] bg-[var(--surface)] p-0.5 text-xs font-mono-tech"
            >
              <button
                type="button"
                aria-pressed={lang === 'pt-BR'}
                onClick={() => setLang('pt-BR')}
                className={`px-2 py-1 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  lang === 'pt-BR'
                    ? 'bg-[var(--ink)] text-[var(--paper)] font-semibold'
                    : 'text-[var(--ink-2)] hover:text-[var(--ink)]'
                }`}
              >
                PT
              </button>
              <button
                type="button"
                aria-pressed={lang === 'en'}
                onClick={() => setLang('en')}
                className={`px-2 py-1 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  lang === 'en'
                    ? 'bg-[var(--ink)] text-[var(--paper)] font-semibold'
                    : 'text-[var(--ink-2)] hover:text-[var(--ink)]'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleNav({ section: 'contact' })}
              className={`hidden md:inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                activeSection === 'contact'
                  ? 'bg-[var(--ink)] text-[var(--paper)]'
                  : 'bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]'
              }`}
            >
              {dict.nav.contact}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? dict.a11y.closeMenu : dict.a11y.openMenu}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[var(--line)] text-[var(--ink)] hover:bg-[var(--surface-2)] cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-x-0 top-16 bottom-0 z-30 bg-[var(--paper)] border-t border-[var(--line)] overflow-y-auto px-4 py-6">
          <nav aria-label={dict.a11y.mobileNav} className="flex flex-col divide-y divide-[var(--line)]">
            {mobileNavItems.map((item) => {
              const current = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={current ? 'page' : undefined}
                  onClick={() => handleNav({ section: item.id })}
                  className={`py-4 text-left font-display text-lg font-medium flex items-center justify-between cursor-pointer ${
                    current ? 'text-[var(--accent)]' : 'text-[var(--ink)]'
                  }`}
                >
                  <span>{item.label}</span>
                  {current && <span className="font-mono-tech text-xs">{dict.nav.current}</span>}
                </button>
              );
            })}
            <div className="pt-5 space-y-3">
              <button
                type="button"
                onClick={() => handleNav({ section: 'contact' })}
                className="w-full py-3 px-4 rounded-lg bg-[var(--accent)] text-[var(--accent-ink)] font-medium text-sm cursor-pointer"
              >
                {dict.nav.startConversation}
              </button>
              <a
                href={PROFILE.links.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-lg border border-[var(--line-strong)] bg-[var(--surface)] text-[var(--ink)] font-medium text-sm flex items-center justify-center gap-1.5"
              >
                {dict.footer.linkCv} <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </nav>
        </div>
      )}

      {/* Main Content */}
      <main id="conteudo-principal" className="flex-1">
        {children}
      </main>

      {/* Editorial Footer with Language, Theme & Accessibility Controls */}
      <footer className="mt-20 border-t border-[var(--line)] bg-[var(--surface)]">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-8 py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-3">
              <button
                type="button"
                onClick={() => handleNav({ section: 'home' })}
                className="font-display text-lg font-semibold text-[var(--ink)] cursor-pointer"
              >
                {PROFILE.name}
              </button>
              <p className="text-sm text-[var(--ink-2)] max-w-[44ch] leading-relaxed">
                {dict.footer.bio}
              </p>
              <p className="font-mono-tech text-xs text-[var(--muted)]">{PROFILE.location}</p>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <h2 className="font-mono-tech text-xs text-[var(--muted)] font-medium">
                {dict.footer.colTrajectory}
              </h2>
              <ul className="space-y-2 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav({ section: 'uxui' })}
                    className="text-[var(--ink-2)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                  >
                    {dict.footer.linkUxUi}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav({ section: 'projects' })}
                    className="text-[var(--ink-2)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                  >
                    {dict.footer.linkProjects}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav({ section: 'trajectory' })}
                    className="text-[var(--ink-2)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                  >
                    {dict.footer.linkAbout}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav({ section: 'lab', labTab: 'insights' })}
                    className="text-[var(--ink-2)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                  >
                    {dict.footer.linkInsights}
                  </button>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <h2 className="font-mono-tech text-xs text-[var(--muted)] font-medium">
                {dict.footer.colConsulting}
              </h2>
              <ul className="space-y-2 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav({ section: 'consulting', consultingTab: 'services' })}
                    className="text-[var(--ink-2)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                  >
                    {dict.footer.linkServices}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav({ section: 'consulting', consultingTab: 'diagnostic' })}
                    className="text-[var(--ink-2)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                  >
                    {dict.footer.linkDiagnostic}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav({ section: 'consulting', consultingTab: 'structuring' })}
                    className="text-[var(--ink-2)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                  >
                    {dict.footer.linkStructuring}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav({ section: 'consulting', consultingTab: 'funding' })}
                    className="text-[var(--ink-2)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                  >
                    {dict.footer.linkFunding}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav({ section: 'lab', labTab: 'pmo' })}
                    className="text-[var(--ink-2)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                  >
                    {dict.footer.linkPmo}
                  </button>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <h2 className="font-mono-tech text-xs text-[var(--muted)] font-medium">
                {dict.footer.colChannels}
              </h2>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href={PROFILE.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--ink-2)] hover:text-[var(--accent)] transition-colors"
                  >
                    LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--ink-2)] hover:text-[var(--accent)] transition-colors"
                  >
                    GitHub <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.links.cv}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--ink-2)] hover:text-[var(--accent)] transition-colors"
                  >
                    {dict.footer.linkCv} <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav({ section: 'contact' })}
                    className="text-[var(--ink-2)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                  >
                    {dict.footer.linkContact}
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Display, Language & Accessibility Bar + Copyright */}
          <div className="mt-10 pt-6 border-t border-[var(--line)] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <p className="text-xs text-[var(--muted)] leading-relaxed">
              © {new Date().getFullYear()} {PROFILE.name}. {dict.footer.copyright}
            </p>

            <div
              role="group"
              aria-label={dict.a11y.displayPrefs}
              className="flex flex-wrap items-center gap-2"
            >
              <button
                type="button"
                onClick={() => setLang(lang === 'pt-BR' ? 'en' : 'pt-BR')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-[var(--line)] text-[var(--ink-2)] hover:border-[var(--ink)] hover:text-[var(--ink)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5" />
                {lang === 'pt-BR' ? 'PT-BR → EN' : 'EN → PT-BR'}
              </button>

              <button
                type="button"
                onClick={() =>
                  onUpdatePrefs({ theme: prefs.theme === 'dark' ? 'light' : 'dark' })
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-[var(--line)] text-[var(--ink-2)] hover:border-[var(--ink)] hover:text-[var(--ink)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {prefs.theme === 'dark' ? (
                  <>
                    <Sun className="w-3.5 h-3.5" /> {dict.footer.themeLight}
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5" /> {dict.footer.themeDark}
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  const next =
                    prefs.fontScale === 'base'
                      ? 'lg'
                      : prefs.fontScale === 'lg'
                        ? 'xl'
                        : 'base';
                  onUpdatePrefs({ fontScale: next });
                }}
                className="px-3 py-1.5 text-xs font-medium rounded-md border border-[var(--line)] text-[var(--ink-2)] hover:border-[var(--ink)] hover:text-[var(--ink)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {dict.footer.fontLabel}:{' '}
                {prefs.fontScale === 'base'
                  ? dict.footer.fontBase
                  : prefs.fontScale === 'lg'
                    ? dict.footer.fontLg
                    : dict.footer.fontXl}
              </button>

              <button
                type="button"
                aria-pressed={prefs.highContrast}
                onClick={() => onUpdatePrefs({ highContrast: !prefs.highContrast })}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  prefs.highContrast
                    ? 'bg-[var(--ink)] text-[var(--paper)] border-[var(--ink)]'
                    : 'border-[var(--line)] text-[var(--ink-2)] hover:border-[var(--ink)] hover:text-[var(--ink)]'
                }`}
              >
                <Contrast className="w-3.5 h-3.5" />
                {dict.footer.highContrast}
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
