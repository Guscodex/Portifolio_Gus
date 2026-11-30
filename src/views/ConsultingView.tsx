import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, RotateCcw, X } from 'lucide-react';
import {
  type ConsultingTab,
  type ServiceOffering,
  type ServicePillarGroup,
} from '../data/portfolioData';
import {
  getLocalizedFrameworks,
  getLocalizedServices,
  getServicePillarGroups,
  getServicesDisclaimer,
} from '../data/localizedContent';
import { useLanguage } from '../i18n/LanguageContext';
import {
  PageHero,
  PhaseExplorer,
  SectionHeader,
  SegmentedFilterBar,
  StatusText,
  UnboxedMetadataList,
  type NavigateFn,
} from '../components/SharedUI';
import { FundingCpsiPanel } from '../components/FundingCpsiPanel';
import {
  EDITORIAL_CARD_HOVER,
  EDITORIAL_EASE,
  RevealBlock,
  RevealSection,
  StaggerGrid,
  editorialItemVariants,
} from '../components/MotionPrimitives';

const STORAGE_DIAG_KEY = 'gvs:v2:diagnostic';

function MaturityRadar({
  values,
  dims,
  ariaLabel,
}: {
  values: Record<string, number>;
  dims: { id: string; label: string }[];
  ariaLabel: string;
}) {
  const max = 5;
  const W = 460;
  const H = 420;
  const cx = W / 2;
  const cy = H / 2 + 4;
  const R = 138;
  const n = dims.length;

  const pt = (i: number, v: number): [number, number] => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    return [cx + Math.cos(a) * R * (v / max), cy + Math.sin(a) * R * (v / max)];
  };

  const polyPoints = dims.map((d, i) => pt(i, values[d.id] || 0).join(',')).join(' ');

  return (
    <svg
      viewBox="-45 -12 550 444"
      className="w-full h-auto max-w-[520px] mx-auto block"
      role="img"
      aria-label={ariaLabel}
    >
      {[1, 2, 3, 4, 5].map((lvl) => (
        <polygon
          key={lvl}
          fill="none"
          stroke="var(--line)"
          strokeWidth="1"
          points={dims.map((_, i) => pt(i, lvl).join(',')).join(' ')}
        />
      ))}

      {dims.map((d, i) => {
        const [x, y] = pt(i, max);
        const [lx, ly] = pt(i, max + 0.68);
        const anchor = Math.abs(lx - cx) < 10 ? 'middle' : lx > cx ? 'start' : 'end';
        return (
          <g key={d.id}>
            <line x1={cx} y1={cy} x2={x} y2={y} stroke="var(--line)" strokeWidth="1" />
            <text
              x={lx}
              y={ly + 4}
              textAnchor={anchor}
              fill="var(--ink-2)"
              fontSize="11"
              fontFamily="IBM Plex Sans, sans-serif"
            >
              {d.label}
            </text>
          </g>
        );
      })}

      <polygon
        points={polyPoints}
        fill="var(--accent)"
        fillOpacity="0.16"
        stroke="var(--accent)"
        strokeWidth="2"
      />

      {dims.map((d, i) => {
        const [x, y] = pt(i, values[d.id] || 0);
        return <circle key={d.id} cx={x} cy={y} r="4" fill="var(--accent)" />;
      })}

      {[1, 2, 3, 4, 5].map((lvl) => {
        const [x, y] = pt(0, lvl);
        return (
          <text
            key={lvl}
            x={x + 6}
            y={y + 4}
            fill="var(--muted)"
            fontSize="10"
            fontFamily="IBM Plex Mono, monospace"
          >
            {lvl}
          </text>
        );
      })}
    </svg>
  );
}

export function ConsultingView({
  activeTab,
  onTabChange,
  anchor,
  onNavigate,
}: {
  activeTab: ConsultingTab;
  onTabChange: (tab: ConsultingTab) => void;
  anchor?: string | null;
  onNavigate: NavigateFn;
}) {
  const { lang, dict } = useLanguage();
  const frameworks = getLocalizedFrameworks(lang);
  const services = getLocalizedServices(lang);
  const pillarGroups = getServicePillarGroups(lang);
  const disclaimer = getServicesDisclaimer(lang);

  const [diagVals, setDiagVals] = useState<Record<string, number>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_DIAG_KEY);
      if (!raw) return { ...frameworks.diagnostic.sample };
      return { ...frameworks.diagnostic.sample, ...JSON.parse(raw) };
    } catch {
      return { ...frameworks.diagnostic.sample };
    }
  });
  const [structuringIdx, setStructuringIdx] = useState(0);
  const [pillarFilter, setPillarFilter] = useState<'all' | ServicePillarGroup>('all');
  const [activeServiceId, setActiveServiceId] = useState<string | null>(null);

  const activeService: ServiceOffering | null = useMemo(
    () => (activeServiceId ? services.find((s) => s.id === activeServiceId) || null : null),
    [activeServiceId, services]
  );

  const pillarCounts = useMemo(() => {
    const map: Record<string, number> = { all: services.length };
    services.forEach((s) => {
      map[s.pillarGroup] = (map[s.pillarGroup] || 0) + 1;
    });
    return map;
  }, [services]);

  const visibleServices = useMemo(
    () =>
      pillarFilter === 'all'
        ? services
        : services.filter((s) => s.pillarGroup === pillarFilter),
    [services, pillarFilter]
  );

  const tabs: { id: ConsultingTab; label: string; meta: string }[] = [
    { id: 'services', label: dict.consulting.tabServices, meta: dict.consulting.tabServicesMeta },
    {
      id: 'diagnostic',
      label: dict.consulting.tabDiagnostic,
      meta: dict.consulting.tabDiagnosticMeta,
    },
    {
      id: 'structuring',
      label: dict.consulting.tabStructuring,
      meta: dict.consulting.tabStructuringMeta,
    },
    { id: 'funding', label: dict.consulting.tabFunding, meta: dict.consulting.tabFundingMeta },
  ];

  useEffect(() => {
    if (!anchor) return;
    const timer = setTimeout(() => {
      const el = document.getElementById(anchor);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
    return () => clearTimeout(timer);
  }, [anchor, activeTab]);

  useEffect(() => {
    if (!activeServiceId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveServiceId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeServiceId]);

  const updateDiag = (id: string, val: number) => {
    setDiagVals((prev) => {
      const next = { ...prev, [id]: val };
      try {
        localStorage.setItem(STORAGE_DIAG_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const resetDiag = () => {
    const sample = { ...frameworks.diagnostic.sample };
    setDiagVals(sample);
    try {
      localStorage.removeItem(STORAGE_DIAG_KEY);
    } catch {
      // ignore
    }
  };

  const dims = frameworks.diagnostic.dimensions;
  const diagAvg = dims.reduce((s, d) => s + (diagVals[d.id] || 1), 0) / dims.length;
  const diagGaps = [...dims].sort((a, b) => diagVals[a.id] - diagVals[b.id]).slice(0, 3);
  const diagStrong = [...dims].sort((a, b) => diagVals[b.id] - diagVals[a.id]).slice(0, 2);

  return (
    <div>
      <PageHero
        trail={[
          { label: dict.nav.home, onClick: () => onNavigate({ section: 'home' }) },
          { label: dict.nav.consulting },
        ]}
        kicker={dict.consulting.kicker}
        title={dict.consulting.title}
        lead={dict.consulting.lead}
        actions={
          <div
            role="tablist"
            aria-label={dict.consulting.tabsAria}
            className="flex flex-wrap items-center gap-1.5 pt-2"
          >
            {tabs.map((t) => {
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onTabChange(t.id)}
                  className={`px-4 py-2.5 text-sm font-medium rounded-lg border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[var(--ink)] text-[var(--paper)] border-[var(--ink)]'
                      : 'bg-[var(--surface)] text-[var(--ink-2)] border-[var(--line-strong)] hover:border-[var(--ink)] hover:text-[var(--ink)]'
                  }`}
                >
                  {t.label}
                  <span className="ml-2 font-mono-tech text-xs opacity-70">{t.meta}</span>
                </button>
              );
            })}
          </div>
        }
      />

      <div className="max-w-[1180px] mx-auto px-4 sm:px-8 py-14">
        {/* TAB 1: CONCISE EXECUTIVE 12-SERVICE MATRIX + PILLAR FILTER + SCOPE MODAL */}
        {activeTab === 'services' && (
          <div className="space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <p className="font-mono-tech text-xs text-[var(--muted)]">
                  {dict.consulting.servicesHeaderKicker}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink)]">
                  {dict.consulting.servicesHeaderTitle}
                </h2>
              </div>
              <p className="text-xs text-[var(--muted)] max-w-[44ch] leading-relaxed">
                {dict.consulting.servicesHeaderNote}
              </p>
            </div>

            <SegmentedFilterBar
              ariaLabel={dict.consulting.pillarFilterAria}
              active={pillarFilter}
              onChange={(val) => setPillarFilter(val as 'all' | ServicePillarGroup)}
              counts={pillarCounts}
              options={pillarGroups}
            />

            <StaggerGrid
              key={pillarFilter}
              mode="mount"
              stagger={0.05}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {visibleServices.map((s) => (
                <motion.article
                  key={s.id}
                  variants={editorialItemVariants}
                  whileHover={EDITORIAL_CARD_HOVER}
                  className="group relative bg-[var(--surface)] border border-[var(--line)] hover:border-[var(--ink)] rounded-xl p-6 flex flex-col justify-between gap-5 transition-[border-color,box-shadow] duration-200 hover:shadow-[0_12px_28px_-14px_rgba(20,20,19,0.16)] overflow-hidden"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px]"
                    style={{ backgroundColor: s.pillar }}
                  />

                  <div className="space-y-3 pt-1">
                    <div className="flex items-center justify-between gap-2 text-xs font-mono-tech">
                      <span style={{ color: s.pillar }} className="font-medium">
                        {s.n}
                      </span>
                      <span className="text-[var(--muted)]">
                        {s.steps.length} {dict.consulting.stepsCount}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-semibold text-[var(--ink)] leading-snug">
                      {s.title}
                    </h3>

                    <p className="text-sm text-[var(--ink-2)] leading-relaxed">{s.short}</p>

                    <div className="pt-3 border-t border-[var(--line)] space-y-1">
                      <p className="font-mono-tech text-[11px] text-[var(--muted)]">
                        {dict.consulting.keyDeliverables}
                      </p>
                      <p className="text-xs text-[var(--ink-2)] leading-relaxed">
                        {s.deliverables.slice(0, 3).join(' · ')}
                        {s.deliverables.length > 3 ? ` · +${s.deliverables.length - 3}` : ''}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[var(--line)] flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveServiceId(s.id)}
                      className="text-xs font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {dict.consulting.viewScope}
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate({ section: 'contact', serviceId: s.id })}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {dict.consulting.requestService} <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.article>
              ))}
            </StaggerGrid>

            {/* Custom Discovery Banner */}
            <RevealBlock className="rounded-xl bg-[var(--ink)] text-[var(--paper)] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-1.5 max-w-xl">
                <p className="font-mono-tech text-xs text-[var(--paper)]/70">
                  {dict.consulting.customKicker}
                </p>
                <h3 className="font-display text-xl font-semibold text-[var(--paper)]">
                  {dict.consulting.customTitle}
                </h3>
                <p className="text-sm text-[var(--paper)]/80 leading-relaxed">
                  {dict.consulting.customText}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({ section: 'contact' })}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-center"
              >
                {dict.consulting.customCta}
                <ArrowRight className="w-4 h-4" />
              </button>
            </RevealBlock>

            {/* Concise 3-Step Engagement Rhythm */}
            <RevealBlock
              delay={0.06}
              className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[var(--line)] border border-[var(--line)] rounded-xl overflow-hidden"
            >
              {dict.consulting.rhythm.map((step) => (
                <div key={step.n} className="bg-[var(--surface)] p-6 space-y-1.5">
                  <p className="font-mono-tech text-xs text-[var(--muted)]">{step.n}</p>
                  <h3 className="font-display text-base font-semibold text-[var(--ink)]">
                    {step.t}
                  </h3>
                  <p className="text-sm text-[var(--ink-2)] leading-relaxed">{step.d}</p>
                </div>
              ))}
            </RevealBlock>

            <p className="font-mono-tech text-xs text-[var(--muted)] leading-relaxed">
              {disclaimer}
            </p>
          </div>
        )}

        {/* TAB 2: DIAGNOSTIC, STRATEGY, OPEN INNOVATION, DIGITAL/AI, BUSINESS */}
        {activeTab === 'diagnostic' && (
          <div className="space-y-20">
            <section id="diagnostic-radar" className="space-y-8">
              <SectionHeader
                kicker={dict.consulting.diagKicker}
                title={dict.consulting.diagTitle}
                lead={dict.consulting.diagLead}
                right={
                  <button
                    type="button"
                    onClick={resetDiag}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-[var(--line-strong)] bg-[var(--surface)] text-[var(--ink-2)] hover:border-[var(--ink)] hover:text-[var(--ink)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    {dict.consulting.diagReset}
                  </button>
                }
              />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 bg-[var(--surface)] border border-[var(--line)] rounded-xl p-6 space-y-4">
                  <p className="font-mono-tech text-xs text-[var(--muted)]">
                    {dict.consulting.diagScale}
                  </p>
                  <div className="space-y-4">
                    {dims.map((d) => {
                      const val = diagVals[d.id] || 1;
                      return (
                        <div key={d.id} className="space-y-1">
                          <div className="flex items-baseline justify-between gap-2 text-sm">
                            <label htmlFor={`dim-${d.id}`} className="font-medium text-[var(--ink)]">
                              {d.label}
                            </label>
                            <span className="font-mono-tech text-xs text-[var(--muted)] tabular-nums">
                              {val} · {frameworks.diagnostic.levels[val - 1]}
                            </span>
                          </div>
                          <input
                            id={`dim-${d.id}`}
                            type="range"
                            min={1}
                            max={5}
                            step={1}
                            value={val}
                            onChange={(e) => updateDiag(d.id, Number(e.target.value))}
                            className="w-full accent-[var(--accent)] cursor-pointer"
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-6">
                  <div className="bg-[var(--surface)] border border-[var(--line)] rounded-xl p-4 sm:p-6">
                    <MaturityRadar
                      values={diagVals}
                      dims={dims}
                      ariaLabel={dict.consulting.diagTitle}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-[var(--surface)] border border-[var(--line)] rounded-xl p-5 space-y-1">
                      <p className="font-mono-tech text-xs text-[var(--muted)]">
                        {dict.consulting.diagAvgLabel}
                      </p>
                      <p className="font-display text-3xl font-semibold text-[var(--ink)] tabular-nums">
                        {lang === 'pt-BR' ? diagAvg.toFixed(1).replace('.', ',') : diagAvg.toFixed(1)}{' '}
                        <span className="text-base font-normal text-[var(--muted)]">/ 5</span>
                      </p>
                      <p className="text-xs text-[var(--ink-2)]">
                        {dict.consulting.diagGeneralLevel}:{' '}
                        {frameworks.diagnostic.levels[Math.round(diagAvg) - 1]}
                      </p>
                    </div>
                    <div className="bg-[var(--surface)] border border-[var(--line)] rounded-xl p-5 space-y-1.5">
                      <p className="font-mono-tech text-xs text-[var(--muted)]">
                        {dict.consulting.diagStrengths}
                      </p>
                      <ul className="space-y-1 text-sm font-medium text-[var(--ink)]">
                        {diagStrong.map((s) => (
                          <li key={s.id}>
                            {s.label}{' '}
                            <span className="font-mono-tech text-xs text-[var(--ok)]">
                              ({diagVals[s.id]}/5)
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="bg-[var(--surface)] border border-[var(--line)] rounded-xl p-6 space-y-4">
                    <p className="font-mono-tech text-xs text-[var(--muted)]">
                      {dict.consulting.diagGaps}
                    </p>
                    <ol className="space-y-4">
                      {diagGaps.map((g, i) => (
                        <li
                          key={g.id}
                          className="pb-4 last:pb-0 border-b last:border-b-0 border-[var(--line)] space-y-1"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-[var(--ink)]">
                              0{i + 1}. {g.label}
                            </span>
                            <StatusText
                              tone={diagVals[g.id] <= 2 ? 'risk' : 'warn'}
                              label={`${dict.consulting.diagLevel} ${diagVals[g.id]}/5`}
                            />
                          </div>
                          <p className="text-sm text-[var(--ink-2)] leading-relaxed">
                            {frameworks.diagnostic.recommendations[g.id]}
                          </p>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <p className="font-mono-tech text-xs text-[var(--muted)]">
                  {dict.consulting.diagDeliverables}
                </p>
                <UnboxedMetadataList items={frameworks.diagnostic.deliverables} />
              </div>
            </section>

            {/* Strategy & Roadmap Explorer */}
            <RevealSection
              id="strategy-roadmap"
              className="space-y-6 pt-10 border-t border-[var(--line)]"
            >
              <SectionHeader
                kicker={dict.consulting.stratKicker}
                title={dict.consulting.stratTitle}
                lead={dict.consulting.stratLead}
              />
              <PhaseExplorer phases={frameworks.strategy} prefix={dict.consulting.stepPrefix} />
            </RevealSection>

            {/* Open Innovation Flow */}
            <RevealSection
              id="open-innovation"
              className="space-y-6 pt-10 border-t border-[var(--line)]"
            >
              <SectionHeader
                kicker={dict.consulting.oiKicker}
                title={dict.consulting.oiTitle}
                lead={dict.consulting.oiLead}
                right={
                  <button
                    type="button"
                    onClick={() => onNavigate({ section: 'projects', caseId: 'saga-senai' })}
                    className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent)] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {dict.consulting.oiCaseLink} <ArrowUpRight className="w-4 h-4" />
                  </button>
                }
              />

              <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-px bg-[var(--line)] border border-[var(--line)] rounded-xl overflow-hidden">
                {frameworks.openInnovation.flow.map((step, i) => (
                  <li key={step.t} className="bg-[var(--surface)] p-4 flex flex-col gap-1.5">
                    <span className="font-mono-tech text-xs text-[var(--muted)]">0{i + 1}</span>
                    <strong className="font-display text-base font-semibold text-[var(--ink)]">
                      {step.t}
                    </strong>
                    <span className="text-xs text-[var(--ink-2)] leading-relaxed">{step.d}</span>
                  </li>
                ))}
              </ol>

              <div className="space-y-1.5">
                <p className="font-mono-tech text-xs text-[var(--muted)]">
                  {dict.consulting.oiDeliverables}
                </p>
                <UnboxedMetadataList items={frameworks.openInnovation.services} />
              </div>
            </RevealSection>

            {/* Digital Transformation & AI */}
            <RevealSection
              id="digital-ai"
              className="space-y-6 pt-10 border-t border-[var(--line)]"
            >
              <SectionHeader kicker={dict.consulting.aiKicker} title={dict.consulting.aiTitle} />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {frameworks.digitalAI.principles.map((p, i) => (
                  <article
                    key={p.t}
                    className="bg-[var(--surface)] border border-[var(--line)] rounded-xl p-5 space-y-2"
                  >
                    <p className="font-mono-tech text-xs text-[var(--muted)]">
                      {dict.consulting.aiPrinciple} 0{i + 1}
                    </p>
                    <h3 className="font-display text-base font-semibold text-[var(--ink)]">
                      {p.t}
                    </h3>
                    <p className="text-sm text-[var(--ink-2)] leading-relaxed">{p.d}</p>
                  </article>
                ))}
              </div>
              <div className="space-y-1.5">
                <p className="font-mono-tech text-xs text-[var(--muted)]">
                  {dict.consulting.aiOffer}
                </p>
                <UnboxedMetadataList items={frameworks.digitalAI.offer} />
              </div>
            </RevealSection>

            {/* Business Development & Market Intelligence */}
            <RevealSection
              id="business"
              className="space-y-6 pt-10 border-t border-[var(--line)]"
            >
              <SectionHeader
                kicker={dict.consulting.bizKicker}
                title={dict.consulting.bizTitle}
                lead={dict.consulting.bizLead}
                right={
                  <button
                    type="button"
                    onClick={() => onNavigate({ section: 'projects', caseId: 'baruk-bizdev' })}
                    className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent)] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {dict.consulting.bizCaseLink} <ArrowUpRight className="w-4 h-4" />
                  </button>
                }
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-[var(--surface)] border border-[var(--line)] rounded-xl p-6 space-y-2">
                  <p className="font-mono-tech text-xs text-[var(--muted)]">
                    {dict.consulting.bizPossibilities}
                  </p>
                  <UnboxedMetadataList items={frameworks.business.offer} />
                </div>
                <div className="bg-[var(--surface)] border border-[var(--line)] rounded-xl p-6 space-y-2">
                  <p className="font-mono-tech text-xs text-[var(--muted)]">
                    {dict.consulting.bizDeliverables}
                  </p>
                  <UnboxedMetadataList items={frameworks.business.deliverables} />
                </div>
              </div>
            </RevealSection>
          </div>
        )}

        {/* TAB 3: PROJECT STRUCTURING (6 PHASES) */}
        {activeTab === 'structuring' && (
          <div className="space-y-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 bg-[var(--surface)] border border-[var(--line)] rounded-xl p-6 space-y-4">
                <p className="font-mono-tech text-xs text-[var(--muted)]">
                  {dict.consulting.structCycleKicker}
                </p>

                <svg
                  viewBox="0 0 320 320"
                  className="w-full max-w-[320px] mx-auto block"
                  role="img"
                  aria-label={dict.consulting.structTitle}
                >
                  <circle
                    cx="160"
                    cy="160"
                    r="116"
                    fill="none"
                    stroke="var(--line-strong)"
                    strokeDasharray="3 5"
                  />
                  {frameworks.structuring.map((f, i) => {
                    const a = -Math.PI / 2 + (i * 2 * Math.PI) / frameworks.structuring.length;
                    const x = 160 + Math.cos(a) * 116;
                    const y = 160 + Math.sin(a) * 116;
                    const active = i === structuringIdx;
                    return (
                      <g
                        key={f.code}
                        onClick={() => setStructuringIdx(i)}
                        className="cursor-pointer"
                      >
                        <circle
                          cx={x}
                          cy={y}
                          r="30"
                          fill={active ? 'var(--ink)' : 'var(--surface)'}
                          stroke={active ? 'var(--ink)' : f.color || 'var(--accent)'}
                          strokeWidth="2"
                        />
                        <text
                          x={x}
                          y={y - 2}
                          textAnchor="middle"
                          fontSize="11"
                          fontWeight="600"
                          fontFamily="IBM Plex Mono, monospace"
                          fill={active ? 'var(--paper)' : 'var(--ink)'}
                        >
                          {f.code}
                        </text>
                        <text
                          x={x}
                          y={y + 12}
                          textAnchor="middle"
                          fontSize="8.5"
                          fontFamily="IBM Plex Sans, sans-serif"
                          fill={active ? 'var(--paper)' : 'var(--muted)'}
                        >
                          {f.title.split(' ')[0]}
                        </text>
                      </g>
                    );
                  })}
                  <text
                    x="160"
                    y="156"
                    textAnchor="middle"
                    fontFamily="Bricolage Grotesque, sans-serif"
                    fontSize="16"
                    fontWeight="600"
                    fill="var(--ink)"
                  >
                    {dict.consulting.structCycleCenterTop}
                  </text>
                  <text
                    x="160"
                    y="175"
                    textAnchor="middle"
                    fontFamily="IBM Plex Mono, monospace"
                    fontSize="10"
                    fill="var(--muted)"
                  >
                    {dict.consulting.structCycleCenterBottom}
                  </text>
                </svg>

                <p className="text-xs text-[var(--muted)] leading-relaxed">
                  {dict.consulting.structCycleNote}
                </p>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <SectionHeader
                  kicker={dict.consulting.structKicker}
                  title={dict.consulting.structTitle}
                  lead={dict.consulting.structLead}
                />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {dict.consulting.structPrinciples.map((pr) => (
                    <div
                      key={pr.n}
                      className="bg-[var(--surface)] border border-[var(--line)] rounded-xl p-5 space-y-1.5"
                    >
                      <p className="font-mono-tech text-xs text-[var(--muted)]">{pr.n}</p>
                      <h3 className="font-display text-sm font-semibold text-[var(--ink)]">
                        {pr.t}
                      </h3>
                      <p className="text-xs text-[var(--ink-2)] leading-relaxed">{pr.d}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <PhaseExplorer
              phases={frameworks.structuring}
              prefix={dict.consulting.phasePrefix}
              activeIndex={structuringIdx}
              onIndexChange={setStructuringIdx}
            />
          </div>
        )}

        {/* TAB 4: FUNDING HUB & CPSI */}
        {activeTab === 'funding' && <FundingCpsiPanel onNavigate={onNavigate} />}
      </div>

      {/* On-Demand Service Scope Modal */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            key="service-scope-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="svc-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-[2px]"
            onClick={() => setActiveServiceId(null)}
          >
            <motion.div
              key={activeService.id}
              initial={{ opacity: 0, y: 14, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.985 }}
              transition={{ duration: 0.26, ease: EDITORIAL_EASE }}
              className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-[var(--surface)] border border-[var(--line)] rounded-xl p-6 sm:p-8 space-y-6 card-elevated"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <p
                    className="font-mono-tech text-xs font-medium"
                    style={{ color: activeService.pillar }}
                  >
                    {dict.consulting.modalKicker} {activeService.n} ·{' '}
                    {dict.consulting.modalKickerSuffix}
                  </p>
                  <h3
                    id="svc-modal-title"
                    className="font-display text-2xl font-semibold text-[var(--ink)]"
                  >
                    {activeService.title}
                  </h3>
                </div>

                <button
                  type="button"
                  aria-label={dict.consulting.modalClose}
                  onClick={() => setActiveServiceId(null)}
                  className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[var(--line)] text-[var(--ink-2)] hover:text-[var(--ink)] hover:border-[var(--ink)] cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[var(--line)]">
                <div className="space-y-1.5">
                  <p className="font-mono-tech text-xs text-[var(--muted)]">
                    {dict.consulting.modalProblem}
                  </p>
                  <p className="text-sm text-[var(--ink-2)] leading-relaxed">
                    {activeService.problem}
                  </p>
                </div>
                <div className="space-y-1.5">
                  <p className="font-mono-tech text-xs text-[var(--muted)]">
                    {dict.consulting.modalObjective}
                  </p>
                  <p className="text-sm text-[var(--ink-2)] leading-relaxed">
                    {activeService.objective} {activeService.approach}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="font-mono-tech text-xs text-[var(--muted)]">
                  {dict.consulting.modalSteps}
                </p>
                <ol className="grid grid-cols-2 sm:grid-cols-3 gap-px bg-[var(--line)] border border-[var(--line)] rounded-lg overflow-hidden">
                  {activeService.steps.map((step, i) => (
                    <li key={step} className="bg-[var(--paper)] p-3 space-y-0.5">
                      <span className="font-mono-tech text-[11px] text-[var(--muted)]">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <p className="text-xs font-semibold text-[var(--ink)]">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <p className="font-mono-tech text-xs text-[var(--muted)]">
                    {dict.consulting.modalDeliverables}
                  </p>
                  <UnboxedMetadataList items={activeService.deliverables} />
                </div>
                <div className="space-y-1.5">
                  <p className="font-mono-tech text-xs text-[var(--muted)]">
                    {dict.consulting.modalAudience}
                  </p>
                  <UnboxedMetadataList items={activeService.audience} />
                </div>
              </div>

              <div className="space-y-1.5">
                <p className="font-mono-tech text-xs text-[var(--muted)]">
                  {dict.consulting.modalBenefits}
                </p>
                <ul className="list-disc pl-4 space-y-1 text-sm text-[var(--ink-2)]">
                  {activeService.benefits.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const target = activeService.methodTarget;
                    setActiveServiceId(null);
                    onNavigate(target);
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-2)] hover:text-[var(--accent)] cursor-pointer"
                >
                  {dict.consulting.modalMethodLink} <ArrowUpRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const sid = activeService.id;
                    setActiveServiceId(null);
                    onNavigate({ section: 'contact', serviceId: sid });
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] text-sm font-medium transition-colors cursor-pointer"
                >
                  {dict.consulting.modalCta}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
