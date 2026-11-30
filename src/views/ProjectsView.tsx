import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Layers, Search } from 'lucide-react';
import { PROJECT_CATEGORIES, type ProjectCase } from '../data/portfolioData';
import { getLocalizedProjects } from '../data/localizedContent';
import { useLanguage } from '../i18n/LanguageContext';
import {
  PageHero,
  ProjectCard,
  SegmentedFilterBar,
  UnboxedMetadataList,
  type NavigateFn,
} from '../components/SharedUI';
import { RevealBlock, StaggerGrid } from '../components/MotionPrimitives';

const normalize = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

function CaseReader({
  project,
  allProjects,
  onBack,
  onSelectCase,
  onNavigate,
}: {
  project: ProjectCase;
  allProjects: ProjectCase[];
  onBack: () => void;
  onSelectCase: (id: string) => void;
  onNavigate: NavigateFn;
}) {
  const { dict } = useLanguage();
  const idx = allProjects.findIndex((p) => p.id === project.id);
  const prev = allProjects[(idx - 1 + allProjects.length) % allProjects.length];
  const next = allProjects[(idx + 1) % allProjects.length];

  const relatedCases = project.related
    .map((rid) => allProjects.find((p) => p.id === rid))
    .filter(Boolean) as ProjectCase[];

  const toc = [
    { id: 'overview', label: dict.projects.toc.overview },
    { id: 'context', label: dict.projects.toc.context },
    { id: 'problem', label: dict.projects.toc.problem },
    { id: 'approach', label: dict.projects.toc.approach },
    { id: 'role', label: dict.projects.toc.role },
    { id: 'visuals', label: dict.projects.toc.visuals },
    { id: 'outcomes', label: dict.projects.toc.outcomes },
    { id: 'lessons', label: dict.projects.toc.lessons },
  ];

  const jumpTo = (id: string) => {
    const el = document.getElementById(`case-${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      <PageHero
        trail={[
          { label: dict.nav.home, onClick: () => onNavigate({ section: 'home' }) },
          { label: dict.nav.projects, onClick: onBack },
          { label: project.code },
        ]}
        kicker={project.categories.join(' · ')}
        title={project.title}
        lead={project.summary}
        actions={
          <div className="w-full space-y-4">
            <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--line)] border border-[var(--line)] rounded-lg overflow-hidden">
              <div className="bg-[var(--surface)] p-4 space-y-1">
                <dt className="font-mono-tech text-[11px] text-[var(--muted)]">
                  {dict.projects.org}
                </dt>
                <dd className="text-sm font-medium text-[var(--ink)]">{project.org}</dd>
              </div>
              <div className="bg-[var(--surface)] p-4 space-y-1">
                <dt className="font-mono-tech text-[11px] text-[var(--muted)]">
                  {dict.projects.period}
                </dt>
                <dd className="text-sm font-medium text-[var(--ink)] tabular-nums">
                  {project.period}
                </dd>
              </div>
              <div className="bg-[var(--surface)] p-4 space-y-1">
                <dt className="font-mono-tech text-[11px] text-[var(--muted)]">
                  {dict.projects.role}
                </dt>
                <dd className="text-sm font-medium text-[var(--ink)]">{project.role}</dd>
              </div>
              <div className="bg-[var(--surface)] p-4 space-y-1">
                <dt className="font-mono-tech text-[11px] text-[var(--muted)]">
                  {dict.projects.source}
                </dt>
                <dd className="text-sm text-[var(--ink-2)]">{project.sources.join('; ')}</dd>
              </div>
            </dl>

            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:underline"
              >
                {dict.projects.openPublished}
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>
        }
      />

      <div className="max-w-[1180px] mx-auto px-4 sm:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Sticky Section Index */}
          <aside className="lg:col-span-3 lg:sticky lg:top-24 space-y-4">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-2)] hover:text-[var(--accent)] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              {dict.projects.backToAll}
            </button>

            <nav
              aria-label={dict.projects.tocAria}
              className="border-t border-[var(--line)] pt-4 flex flex-wrap lg:flex-col gap-2"
            >
              {toc.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jumpTo(item.id)}
                  className="text-left text-sm text-[var(--muted)] hover:text-[var(--ink)] py-1 transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </aside>

          {/* Case Body */}
          <RevealBlock key={project.id} mode="mount" y={14} className="lg:col-span-9 space-y-10">
            <p className="font-mono-tech text-xs text-[var(--muted)] border border-[var(--line)] bg-[var(--surface)] rounded-md px-4 py-3">
              {dict.projects.truthNote}
            </p>

            <section id="case-overview" className="space-y-3 pb-8 border-b border-[var(--line)]">
              <h2 className="font-display text-xl font-semibold text-[var(--ink)]">
                {dict.projects.secOverview}
              </h2>
              <p className="text-[15px] text-[var(--ink-2)] leading-relaxed max-w-[66ch]">
                {project.summary}
              </p>
            </section>

            <section
              id="case-context"
              className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-8 border-b border-[var(--line)]"
            >
              <div className="space-y-2">
                <h2 className="font-display text-xl font-semibold text-[var(--ink)]">
                  {dict.projects.secContext}
                </h2>
                <p className="text-[15px] text-[var(--ink-2)] leading-relaxed">{project.context}</p>
              </div>
              <div className="space-y-2">
                <h2 className="font-display text-xl font-semibold text-[var(--ink)]">
                  {dict.projects.secChallenge}
                </h2>
                <p className="text-[15px] text-[var(--ink-2)] leading-relaxed">
                  {project.challenge}
                </p>
              </div>
            </section>

            <section
              id="case-problem"
              className="bg-[var(--surface)] border border-[var(--line)] rounded-lg p-6 sm:p-8 space-y-2"
            >
              <p className="font-mono-tech text-xs text-[var(--muted)]">
                {dict.projects.secProblem}
              </p>
              <p className="font-display text-xl sm:text-2xl text-[var(--ink)] leading-snug">
                “{project.problem}”
              </p>
            </section>

            <section id="case-approach" className="space-y-6 pb-8 border-b border-[var(--line)]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <h2 className="font-display text-xl font-semibold text-[var(--ink)]">
                    {dict.projects.secObjectives}
                  </h2>
                  <ul className="list-disc pl-4 space-y-1.5 text-[15px] text-[var(--ink-2)]">
                    {project.objectives.map((o) => (
                      <li key={o}>{o}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <h2 className="font-display text-xl font-semibold text-[var(--ink)]">
                    {dict.projects.secApproach}
                  </h2>
                  <p className="text-[15px] text-[var(--ink-2)] leading-relaxed">
                    {project.approach}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
                <div className="space-y-1.5">
                  <h3 className="font-mono-tech text-xs text-[var(--muted)]">
                    {dict.projects.methodology}
                  </h3>
                  <UnboxedMetadataList items={project.methodology} />
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-mono-tech text-xs text-[var(--muted)]">
                    {dict.projects.stakeholders}
                  </h3>
                  <UnboxedMetadataList items={project.stakeholders} />
                </div>
              </div>
            </section>

            <section
              id="case-role"
              className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-8 border-b border-[var(--line)]"
            >
              <div className="space-y-2">
                <h2 className="font-display text-xl font-semibold text-[var(--ink)]">
                  {dict.projects.secRole}
                </h2>
                <p className="text-[15px] text-[var(--ink-2)] leading-relaxed">{project.role}</p>
              </div>
              <div className="space-y-2">
                <h2 className="font-display text-xl font-semibold text-[var(--ink)]">
                  {dict.projects.secDeliverables}
                </h2>
                <ul className="list-disc pl-4 space-y-1.5 text-[15px] text-[var(--ink-2)]">
                  {project.deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Visual Documentation Slots */}
            <section id="case-visuals" className="space-y-4 pb-8 border-b border-[var(--line)]">
              <h2 className="font-display text-xl font-semibold text-[var(--ink)]">
                {dict.projects.secVisuals}
              </h2>
              <p className="text-sm text-[var(--muted)]">{dict.projects.visualsPlaceholderNote}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.deliverables.slice(0, 2).map((deliv, i) => (
                  <div
                    key={deliv}
                    className="border border-dashed border-[var(--line-strong)] bg-[var(--surface)] rounded-lg p-5 flex flex-col justify-between gap-3 min-h-[120px]"
                  >
                    <div className="flex items-center justify-between font-mono-tech text-xs text-[var(--muted)]">
                      <span>
                        {project.code} · DOC-0{i + 1}
                      </span>
                      <Layers className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <p className="text-sm font-medium text-[var(--ink)]">{deliv}</p>
                  </div>
                ))}
              </div>
            </section>

            <section id="case-outcomes" className="space-y-6 pb-8 border-b border-[var(--line)]">
              <h2 className="font-display text-xl font-semibold text-[var(--ink)]">
                {dict.projects.secOutcomes}
              </h2>

              <ul className="space-y-2 text-[15px] text-[var(--ink)]">
                {project.outcomes.map((o) => (
                  <li key={o} className="flex items-start gap-2.5">
                    <span className="text-[var(--ok)] font-semibold" aria-hidden="true">
                      ↗
                    </span>
                    <span>{o}</span>
                  </li>
                ))}
              </ul>

              {project.metrics.length > 0 ? (
                <div className="flex flex-wrap gap-10 pt-2">
                  {project.metrics.map((m) => (
                    <div key={m.label} className="space-y-1">
                      <p className="font-display text-3xl font-semibold text-[var(--ink)] tabular-nums">
                        {m.value}
                      </p>
                      <p className="text-sm text-[var(--muted)]">{m.label}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-[var(--muted)]">{dict.projects.noMetrics}</p>
              )}
            </section>

            <section id="case-lessons" className="space-y-6 pb-8 border-b border-[var(--line)]">
              <div className="space-y-2">
                <h2 className="font-display text-xl font-semibold text-[var(--ink)]">
                  {dict.projects.secLessons}
                </h2>
                <p className="text-sm text-[var(--muted)]">
                  {project.lessons || dict.projects.inDoc}
                </p>
              </div>

              {relatedCases.length > 0 && (
                <div className="space-y-3 pt-4">
                  <p className="font-mono-tech text-xs text-[var(--muted)]">
                    {dict.projects.relatedCases}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {relatedCases.map((rel) => (
                      <button
                        key={rel.id}
                        type="button"
                        onClick={() => onSelectCase(rel.id)}
                        className="p-4 text-left bg-[var(--surface)] border border-[var(--line)] hover:border-[var(--ink)] rounded-lg transition-colors cursor-pointer space-y-1"
                      >
                        <p className="font-mono-tech text-xs text-[var(--muted)]">{rel.code}</p>
                        <p className="font-display text-base font-semibold text-[var(--ink)]">
                          {rel.title}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Contextual CTA */}
              <div className="mt-6 p-5 rounded-lg bg-[var(--surface)] border border-[var(--line)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-sm font-medium text-[var(--ink)]">
                  {dict.projects.discussCtaTitle}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate({ section: 'contact' })}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {dict.projects.discussCtaBtn}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </section>

            {/* Case Footer Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => onSelectCase(prev.id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[var(--line-strong)] bg-[var(--surface)] text-sm font-medium text-[var(--ink)] hover:border-[var(--ink)] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                {dict.projects.prev}: {prev.code}
              </button>
              <button
                type="button"
                onClick={() => onSelectCase(next.id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--ink)] text-[var(--paper)] hover:opacity-90 text-sm font-medium transition-opacity cursor-pointer"
              >
                {dict.projects.next}: {next.code}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </RevealBlock>
        </div>
      </div>
    </div>
  );
}

export function ProjectsView({
  selectedCaseId,
  onSelectCase,
  onNavigate,
}: {
  selectedCaseId: string | null;
  onSelectCase: (id: string | null) => void;
  onNavigate: NavigateFn;
}) {
  const { lang, dict } = useLanguage();
  const projects = useMemo(() => getLocalizedProjects(lang), [lang]);

  const [category, setCategory] = useState<string>('all');
  const [query, setQuery] = useState('');

  const activeCase = useMemo(
    () => (selectedCaseId ? projects.find((p) => p.id === selectedCaseId) || null : null),
    [selectedCaseId, projects]
  );

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: projects.length };
    PROJECT_CATEGORIES.forEach((cat) => {
      map[cat] = projects.filter((p) => p.categories.includes(cat)).length;
    });
    return map;
  }, [projects]);

  const filtered = useMemo(() => {
    const q = normalize(query);
    return projects.filter((p) => {
      const catOk = category === 'all' || p.categories.includes(category);
      const qOk =
        !q ||
        normalize(
          [p.title, p.summary, p.org, p.role, p.categories.join(' '), p.methodology.join(' ')].join(
            ' '
          )
        ).includes(q);
      return catOk && qOk;
    });
  }, [projects, category, query]);

  if (activeCase) {
    return (
      <CaseReader
        project={activeCase}
        allProjects={projects}
        onBack={() => onSelectCase(null)}
        onSelectCase={(id) => onSelectCase(id)}
        onNavigate={onNavigate}
      />
    );
  }

  return (
    <div>
      <PageHero
        trail={[
          { label: dict.nav.home, onClick: () => onNavigate({ section: 'home' }) },
          { label: dict.nav.projects },
        ]}
        kicker={dict.projects.kicker}
        title={dict.projects.title}
        lead={dict.projects.lead}
        note={dict.projects.note}
      />

      <section className="max-w-[1180px] mx-auto px-4 sm:px-8 py-12 space-y-8">
        {/* Search & Filter Controls */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="relative w-full max-w-sm">
              <Search
                className="w-4 h-4 text-[var(--muted)] absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <label htmlFor="projects-search" className="sr-only">
                {dict.projects.searchLabel}
              </label>
              <input
                id="projects-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={dict.projects.searchPlaceholder}
                className="w-full h-11 pl-10 pr-4 text-sm rounded-lg bg-[var(--surface)] border border-[var(--line-strong)] text-[var(--ink)] placeholder:text-[var(--muted)] focus:border-[var(--accent)]"
              />
            </div>

            <p className="font-mono-tech text-xs text-[var(--muted)] tabular-nums" aria-live="polite">
              {filtered.length}{' '}
              {filtered.length === 1 ? dict.projects.foundOne : dict.projects.foundMany}
            </p>
          </div>

          <SegmentedFilterBar
            ariaLabel={dict.projects.filterAria}
            active={category}
            onChange={setCategory}
            counts={counts}
            options={[
              { value: 'all', label: dict.shared.all },
              ...PROJECT_CATEGORIES.filter((c) => counts[c] > 0).map((c) => ({
                value: c,
                label: c,
              })),
            ]}
          />
        </div>

        {/* Cases Grid */}
        {filtered.length > 0 ? (
          <StaggerGrid
            key={category}
            mode="mount"
            stagger={0.055}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                useVariants
                onSelect={(id) => onSelectCase(id)}
              />
            ))}
          </StaggerGrid>
        ) : (
          <div className="border border-dashed border-[var(--line-strong)] rounded-lg p-12 text-center space-y-3">
            <p className="text-sm text-[var(--muted)]">{dict.projects.emptyText}</p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setQuery('');
              }}
              className="px-4 py-2 text-xs font-medium rounded-lg border border-[var(--line-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--ink)] cursor-pointer"
            >
              {dict.projects.clearFilters}
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
