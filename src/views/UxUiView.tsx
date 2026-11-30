import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Check, Layers } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  getUxUiCaseStudies,
  getUxUiPillars,
  getUxUiProcess,
  type UxUiCaseStudy,
} from '../data/uxuiData';
import { PageHero, SectionHeader, type NavigateFn } from '../components/SharedUI';
import {
  StaggerGrid,
  editorialItemVariants,
  editorialSubtleItemVariants,
} from '../components/MotionPrimitives';

const DIMENSION_LABELS: {
  key: keyof UxUiCaseStudy['dimensions'];
  pt: string;
  en: string;
}[] = [
  { key: 'context', pt: '01. Contexto', en: '01. Context' },
  { key: 'problem', pt: '02. Problema', en: '02. Problem' },
  { key: 'objective', pt: '03. Objetivo', en: '03. Objective' },
  { key: 'audience', pt: '04. Público', en: '04. Audience' },
  { key: 'process', pt: '05. Processo', en: '05. Process' },
  { key: 'research', pt: '06. Pesquisa', en: '06. Research' },
  { key: 'insights', pt: '07. Insights', en: '07. Insights' },
  { key: 'ideation', pt: '08. Ideação', en: '08. Ideation' },
  { key: 'wireframes', pt: '09. Wireframes', en: '09. Wireframes' },
  { key: 'prototyping', pt: '10. Prototipagem', en: '10. Prototyping' },
  { key: 'designSystem', pt: '11. Design System', en: '11. Design System' },
  { key: 'finalInterface', pt: '12. Interface final', en: '12. Final Interface' },
  { key: 'validation', pt: '13. Validação', en: '13. Validation' },
  { key: 'results', pt: '14. Resultados', en: '14. Results' },
  { key: 'learnings', pt: '15. Aprendizados', en: '15. Learnings' },
];

export function UxUiView({ onNavigate }: { onNavigate: NavigateFn }) {
  const { lang, dict } = useLanguage();
  const pillars = getUxUiPillars(lang);
  const processSteps = getUxUiProcess(lang);
  const cases = getUxUiCaseStudies(lang);
  const dimensionLabels = DIMENSION_LABELS.map((d) => ({
    key: d.key,
    label: lang === 'en' ? d.en : d.pt,
  }));

  const [selectedCaseIdx, setSelectedCaseIdx] = useState(0);
  const [specimenToggle, setSpecimenToggle] = useState<'primary' | 'secondary'>('primary');
  const [specimenInput, setSpecimenInput] = useState('');
  const [specimenConfirmed, setSpecimenConfirmed] = useState(false);

  const activeCase = cases[selectedCaseIdx] || cases[0];

  const colorTokens = [
    { token: '--paper', role: '60% Canvas', sample: 'var(--paper)' },
    { token: '--surface', role: '30% Surface', sample: 'var(--surface)' },
    { token: '--ink', role: 'Primary Ink', sample: 'var(--ink)' },
    { token: '--accent', role: '10% Accent', sample: 'var(--accent)' },
    { token: '--ok', role: 'Semantic OK', sample: 'var(--ok)' },
    { token: '--p4', role: 'UX/UI Pillar', sample: 'var(--p4)' },
  ];

  return (
    <div>
      <PageHero
        trail={[
          { label: dict.nav.home, onClick: () => onNavigate({ section: 'home' }) },
          { label: dict.nav.uxui },
        ]}
        kicker={dict.uxui.kicker}
        title={dict.uxui.title}
        lead={dict.uxui.lead}
        actions={
          <>
            <button
              type="button"
              onClick={() => onNavigate({ section: 'projects' })}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {dict.uxui.ctaCases}
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ section: 'contact', serviceId: 'ux-ui-design' })}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[var(--surface)] border border-[var(--line-strong)] text-[var(--ink)] hover:border-[var(--ink)] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {dict.uxui.ctaContact}
            </button>
          </>
        }
      />

      {/* 1. Three Strategic Pillars: UX | UI | Product & Strategic Design */}
      <section className="max-w-[1180px] mx-auto px-4 sm:px-8 py-16">
        <SectionHeader
          kicker={dict.uxui.pillarsKicker}
          title={dict.uxui.pillarsTitle}
          lead={dict.uxui.pillarsLead}
        />

        <StaggerGrid stagger={0.07} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {pillars.map((pillar) => (
            <motion.article
              key={pillar.code}
              variants={editorialItemVariants}
              className="relative bg-[var(--surface)] border border-[var(--line)] rounded-xl p-6 sm:p-7 flex flex-col justify-between gap-6 overflow-hidden"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px]"
                style={{ backgroundColor: pillar.accent }}
              />

              <div className="space-y-4 pt-1">
                <div className="flex items-center justify-between gap-2 font-mono-tech text-xs">
                  <span style={{ color: pillar.accent }} className="font-medium">
                    {pillar.code}
                  </span>
                  <span className="text-[var(--muted)]">{pillar.subtitle}</span>
                </div>

                <h3 className="font-display text-xl font-semibold text-[var(--ink)]">
                  {pillar.title}
                </h3>

                <p className="text-sm text-[var(--ink-2)] leading-relaxed">{pillar.summary}</p>

                <div className="pt-4 border-t border-[var(--line)]">
                  <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-y-2 text-sm text-[var(--ink)]">
                    {pillar.competencies.map((item) => (
                      <li
                        key={item}
                        className="flex items-baseline gap-2.5 text-[13.5px] text-[var(--ink-2)]"
                      >
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-[1px] shrink-0 translate-y-[-1px]"
                          style={{ backgroundColor: pillar.accent }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          ))}
        </StaggerGrid>
      </section>

      {/* 2. End-to-End UX/UI Design Process */}
      <section className="border-y border-[var(--line)] bg-[var(--surface)]">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-8 py-16">
          <SectionHeader
            kicker={dict.uxui.processKicker}
            title={dict.uxui.processTitle}
            lead={dict.uxui.processLead}
          />

          <StaggerGrid
            as="ol"
            stagger={0.05}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-px bg-[var(--line)] border border-[var(--line)] rounded-xl overflow-hidden"
          >
            {processSteps.map((step) => (
              <motion.li
                key={step.code}
                variants={editorialSubtleItemVariants}
                className="bg-[var(--paper)] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <span className="font-mono-tech text-xs text-[var(--accent)] font-medium">
                    {step.code}
                  </span>
                  <h3 className="font-display text-base font-semibold text-[var(--ink)]">
                    {step.title}
                  </h3>
                  <p className="text-xs text-[var(--ink-2)] leading-relaxed">{step.summary}</p>
                </div>

                <p className="pt-3 border-t border-[var(--line)] font-mono-tech text-[11px] text-[var(--muted)] leading-relaxed">
                  {step.outputs.join(' · ')}
                </p>
              </motion.li>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. Live Design System Specimen */}
      <section className="max-w-[1180px] mx-auto px-4 sm:px-8 py-16">
        <SectionHeader
          kicker={dict.uxui.systemKicker}
          title={dict.uxui.systemTitle}
          lead={dict.uxui.systemLead}
        />

        <StaggerGrid stagger={0.07} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Palette Tokens */}
          <motion.div
            variants={editorialItemVariants}
            className="lg:col-span-5 bg-[var(--surface)] border border-[var(--line)] rounded-xl p-6 space-y-4"
          >
            <p className="font-mono-tech text-xs text-[var(--muted)]">{dict.uxui.systemColors}</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {colorTokens.map((c) => (
                <div
                  key={c.token}
                  className="border border-[var(--line)] rounded-lg overflow-hidden bg-[var(--paper)]"
                >
                  <div
                    className="h-12 border-b border-[var(--line)]"
                    style={{ backgroundColor: c.sample }}
                  />
                  <div className="p-2.5 space-y-0.5">
                    <p className="font-mono-tech text-[11px] font-medium text-[var(--ink)]">
                      {c.token}
                    </p>
                    <p className="text-[11px] text-[var(--muted)]">{c.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Typography Scale */}
          <motion.div
            variants={editorialItemVariants}
            className="lg:col-span-4 bg-[var(--surface)] border border-[var(--line)] rounded-xl p-6 space-y-4"
          >
            <p className="font-mono-tech text-xs text-[var(--muted)]">{dict.uxui.systemType}</p>
            <div className="divide-y divide-[var(--line)]">
              <div className="pb-3 space-y-0.5">
                <p className="font-mono-tech text-[11px] text-[var(--muted)]">
                  Display · Bricolage Grotesque
                </p>
                <p className="font-display text-2xl font-semibold text-[var(--ink)]">
                  Editorial Precision
                </p>
              </div>
              <div className="py-3 space-y-0.5">
                <p className="font-mono-tech text-[11px] text-[var(--muted)]">
                  Body · IBM Plex Sans (15–16px)
                </p>
                <p className="text-sm text-[var(--ink-2)] leading-relaxed">
                  Readable 65ch measure with balanced line height and clear contrast.
                </p>
              </div>
              <div className="pt-3 space-y-0.5">
                <p className="font-mono-tech text-[11px] text-[var(--muted)]">
                  Data · IBM Plex Mono (tabular)
                </p>
                <p className="font-mono-tech text-sm text-[var(--ink)] tabular-nums">
                  01 · 1,229 · 94.5% · WCAG AA
                </p>
              </div>
            </div>
          </motion.div>

          {/* Interactive States Playground */}
          <motion.div
            variants={editorialItemVariants}
            className="lg:col-span-3 bg-[var(--surface)] border border-[var(--line)] rounded-xl p-6 flex flex-col justify-between gap-4"
          >
            <p className="font-mono-tech text-xs text-[var(--muted)]">{dict.uxui.systemStates}</p>
            <div className="space-y-3">
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setSpecimenToggle('primary')}
                  className={`flex-1 py-2 px-3 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    specimenToggle === 'primary'
                      ? 'bg-[var(--ink)] text-[var(--paper)]'
                      : 'bg-[var(--paper)] border border-[var(--line)] text-[var(--ink-2)]'
                  }`}
                >
                  {dict.uxui.systemPrimaryBtn}
                </button>
                <button
                  type="button"
                  onClick={() => setSpecimenToggle('secondary')}
                  className={`flex-1 py-2 px-3 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    specimenToggle === 'secondary'
                      ? 'bg-[var(--ink)] text-[var(--paper)]'
                      : 'bg-[var(--paper)] border border-[var(--line)] text-[var(--ink-2)]'
                  }`}
                >
                  {dict.uxui.systemSecondaryBtn}
                </button>
              </div>

              <input
                type="text"
                aria-label={dict.uxui.systemInteractiveLabel}
                value={specimenInput}
                onChange={(e) => setSpecimenInput(e.target.value)}
                placeholder={dict.uxui.systemInputPlaceholder}
                className="w-full h-10 px-3 text-xs rounded-lg bg-[var(--paper)] border border-[var(--line-strong)] text-[var(--ink)] placeholder:text-[var(--muted)]"
              />

              <button
                type="button"
                onClick={() => {
                  setSpecimenConfirmed(true);
                  setTimeout(() => setSpecimenConfirmed(false), 1800);
                }}
                className="w-full py-2.5 px-4 rounded-lg bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] text-xs font-medium transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {specimenConfirmed ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    {dict.uxui.systemFeedback}
                  </>
                ) : (
                  dict.uxui.systemPrimaryBtn
                )}
              </button>
            </div>
          </motion.div>
        </StaggerGrid>
      </section>

      {/* 4. 15-Dimension UX/UI Case Study Explorer */}
      <section className="border-t border-[var(--line)] bg-[var(--surface)]">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-8 py-16 space-y-8">
          <SectionHeader
            kicker={dict.uxui.casesKicker}
            title={dict.uxui.casesTitle}
            lead={dict.uxui.casesLead}
          />

          {/* Case Selector Tabs */}
          <div
            role="tablist"
            aria-label={dict.uxui.casesTitle}
            className="grid grid-cols-1 md:grid-cols-3 gap-3"
          >
            {cases.map((c, idx) => {
              const active = idx === selectedCaseIdx;
              return (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCaseIdx(idx)}
                  className={`p-5 rounded-xl border text-left transition-all duration-150 cursor-pointer space-y-1.5 ${
                    active
                      ? 'bg-[var(--ink)] text-[var(--paper)] border-[var(--ink)]'
                      : 'bg-[var(--paper)] text-[var(--ink)] border-[var(--line)] hover:border-[var(--ink)]'
                  }`}
                >
                  <p
                    className={`font-mono-tech text-xs ${
                      active ? 'text-[var(--paper)]/70' : 'text-[var(--muted)]'
                    }`}
                  >
                    {c.code} · {c.period}
                  </p>
                  <p className="font-display text-base font-semibold leading-snug">{c.title}</p>
                  <p
                    className={`text-xs ${
                      active ? 'text-[var(--paper)]/80' : 'text-[var(--ink-2)]'
                    }`}
                  >
                    {c.org}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active 15-Dimension Case Breakdown */}
          <article className="bg-[var(--paper)] border border-[var(--line)] rounded-xl p-6 sm:p-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[var(--line)]">
              <div className="space-y-1">
                <p className="font-mono-tech text-xs text-[var(--accent)]">
                  {activeCase.code} · {activeCase.org} · {activeCase.period}
                </p>
                <h3 className="font-display text-2xl font-semibold text-[var(--ink)]">
                  {activeCase.title}
                </h3>
                <p className="font-mono-tech text-xs text-[var(--muted)]">{activeCase.source}</p>
              </div>

              {activeCase.linkedProjectId && (
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ section: 'projects', caseId: activeCase.linkedProjectId })
                  }
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {dict.uxui.openFullCase}
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              )}
            </div>

            <dl className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {dimensionLabels.map((dim) => (
                <div
                  key={dim.key}
                  className="bg-[var(--surface)] border border-[var(--line)] rounded-lg p-5 space-y-2"
                >
                  <dt className="font-mono-tech text-xs font-medium text-[var(--accent)]">
                    {dim.label}
                  </dt>
                  <dd className="text-sm text-[var(--ink-2)] leading-relaxed">
                    {activeCase.dimensions[dim.key]}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Prepared Visual Documentation Slots */}
            <div className="pt-6 border-t border-[var(--line)] space-y-4">
              <div className="space-y-1">
                <p className="font-mono-tech text-xs text-[var(--muted)]">
                  {dict.uxui.visualGalleryLabel}
                </p>
                <p className="text-xs text-[var(--ink-2)]">{dict.uxui.visualGalleryNote}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {activeCase.visualSlots.map((slot) => (
                  <div
                    key={slot.id}
                    className="border border-dashed border-[var(--line-strong)] bg-[var(--surface)] rounded-lg p-5 flex flex-col justify-between gap-4 min-h-[140px]"
                  >
                    <div className="flex items-center justify-between text-xs font-mono-tech text-[var(--muted)]">
                      <span>{slot.artifactType}</span>
                      <Layers className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="space-y-1">
                      <p className="font-display text-sm font-semibold text-[var(--ink)]">
                        {slot.label}
                      </p>
                      <p className="text-xs text-[var(--muted)] leading-relaxed">{slot.caption}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
