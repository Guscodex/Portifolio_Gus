import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, ArrowUpRight, FileText } from 'lucide-react';
import { ASSETS, EXPERIENCES, PROFILE } from '../data/portfolioData';
import {
  getLocalizedAbout,
  getLocalizedExperiences,
  getLocalizedProjects,
} from '../data/localizedContent';
import { useLanguage } from '../i18n/LanguageContext';
import {
  PageHero,
  SectionHeader,
  UnboxedMetadataList,
  type NavigateFn,
} from '../components/SharedUI';
import { StaggerGrid, editorialItemVariants } from '../components/MotionPrimitives';

export function TrajectoryView({ onNavigate }: { onNavigate: NavigateFn }) {
  const { lang, dict } = useLanguage();
  const tr = dict.trajectory;

  const experiences = useMemo(() => getLocalizedExperiences(lang), [lang]);
  const about = useMemo(() => getLocalizedAbout(lang), [lang]);
  const projects = useMemo(() => getLocalizedProjects(lang), [lang]);

  const [openExp, setOpenExp] = useState<Set<string>>(
    () => new Set([EXPERIENCES[0].id, EXPERIENCES[1].id])
  );
  const [openCompIdx, setOpenCompIdx] = useState<number>(0);
  const [imgError, setImgError] = useState(false);

  const toggleExp = (id: string) => {
    setOpenExp((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const expandAll = () => setOpenExp(new Set(experiences.map((e) => e.id)));
  const collapseAll = () => setOpenExp(new Set());

  return (
    <div>
      <PageHero
        trail={[
          { label: dict.nav.home, onClick: () => onNavigate({ section: 'home' }) },
          { label: dict.nav.trajectory },
        ]}
        kicker={tr.kicker}
        title={tr.title}
        lead={tr.lead}
        actions={
          <>
            <a
              href={PROFILE.links.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[var(--ink)] text-[var(--paper)] hover:opacity-90 text-sm font-medium transition-opacity whitespace-nowrap shrink-0"
            >
              <FileText className="w-4 h-4" />
              {tr.ctaCv}
            </a>
            <button
              type="button"
              onClick={() => onNavigate({ section: 'projects' })}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md border border-[var(--line-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--ink)] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {tr.ctaCases}
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </>
        }
      />

      {/* Section 1: Interactive Career Timeline */}
      <section className="max-w-[1180px] mx-auto px-4 sm:px-8 py-16">
        <SectionHeader
          kicker={tr.expKicker}
          title={tr.expTitle}
          lead={tr.expLead}
          right={
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={expandAll}
                className="px-3 py-2 text-xs font-medium rounded-md border border-[var(--line-strong)] bg-[var(--surface)] text-[var(--ink-2)] hover:border-[var(--ink)] hover:text-[var(--ink)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {tr.expandAll}
              </button>
              <button
                type="button"
                onClick={collapseAll}
                className="px-3 py-2 text-xs font-medium rounded-md border border-[var(--line-strong)] bg-[var(--surface)] text-[var(--ink-2)] hover:border-[var(--ink)] hover:text-[var(--ink)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {tr.collapseAll}
              </button>
            </div>
          }
        />

        <StaggerGrid
          as="ol"
          stagger={0.07}
          className="relative space-y-5 before:content-[''] before:absolute before:left-[7px] before:top-3 before:bottom-3 before:w-px before:bg-[var(--line-strong)]"
        >
          {experiences.map((exp) => {
            const isOpen = openExp.has(exp.id);
            const isCurrent = !exp.end;
            const linkedProjects = exp.projects
              .map((pid) => projects.find((p) => p.id === pid))
              .filter(Boolean);

            return (
              <motion.li key={exp.id} variants={editorialItemVariants} className="relative pl-8">
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-6 w-[15px] h-[15px] rounded-full border-2 ${
                    isCurrent
                      ? 'bg-[var(--accent)] border-[var(--accent)]'
                      : 'bg-[var(--paper)] border-[var(--ink)]'
                  }`}
                />

                <article className="bg-[var(--surface)] border border-[var(--line)] rounded-lg overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleExp(exp.id)}
                    className="w-full p-5 sm:p-6 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[var(--surface-2)]/60 transition-colors cursor-pointer"
                  >
                    <div className="space-y-1">
                      <p className="font-mono-tech text-xs text-[var(--muted)]">
                        {exp.period} · {exp.sector}
                      </p>
                      <h3 className="font-display text-lg sm:text-xl font-semibold text-[var(--ink)]">
                        {exp.role}
                      </h3>
                      <p className="text-sm text-[var(--ink-2)]">{exp.org}</p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--accent)] whitespace-nowrap shrink-0">
                      {isOpen ? tr.collapse : tr.viewDetails}
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 pt-5 border-t border-[var(--line)] space-y-6">
                      <div className="space-y-1.5">
                        <h4 className="font-mono-tech text-xs text-[var(--muted)]">
                          {tr.context}
                        </h4>
                        <p className="text-sm text-[var(--ink-2)] leading-relaxed max-w-[70ch]">
                          {exp.context}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <h4 className="font-mono-tech text-xs text-[var(--muted)]">
                            {tr.responsibilities}
                          </h4>
                          <ul className="space-y-1.5 list-disc pl-4 text-sm text-[var(--ink-2)]">
                            {exp.responsibilities.map((r) => (
                              <li key={r}>{r}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="space-y-2">
                          <h4 className="font-mono-tech text-xs text-[var(--muted)]">
                            {tr.results}
                          </h4>
                          {exp.results.length > 0 ? (
                            <ul className="space-y-2 text-sm text-[var(--ink)]">
                              {exp.results.map((r) => (
                                <li key={r} className="flex items-start gap-2">
                                  <span
                                    className="text-[var(--ok)] font-semibold"
                                    aria-hidden="true"
                                  >
                                    ↗
                                  </span>
                                  <span>{r}</span>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="text-sm text-[var(--muted)]">{tr.noResults}</p>
                          )}
                        </div>
                      </div>

                      {linkedProjects.length > 0 && (
                        <div className="space-y-2 pt-4 border-t border-[var(--line)]">
                          <h4 className="font-mono-tech text-xs text-[var(--muted)]">
                            {tr.linkedCases}
                          </h4>
                          <div className="flex flex-wrap gap-x-5 gap-y-2">
                            {linkedProjects.map((proj) =>
                              proj ? (
                                <button
                                  key={proj.id}
                                  type="button"
                                  onClick={() =>
                                    onNavigate({ section: 'projects', caseId: proj.id })
                                  }
                                  className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent)] hover:underline cursor-pointer"
                                >
                                  <span className="font-mono-tech text-xs">{proj.code}</span>
                                  <span>{proj.title}</span>
                                  <ArrowUpRight className="w-3.5 h-3.5" />
                                </button>
                              ) : null
                            )}
                          </div>
                        </div>
                      )}

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[var(--line)]">
                        <div className="space-y-1.5">
                          <h4 className="font-mono-tech text-xs text-[var(--muted)]">
                            {tr.competencies}
                          </h4>
                          <UnboxedMetadataList items={exp.competencies} />
                        </div>

                        {(exp.methodologies.length > 0 || exp.technologies.length > 0) && (
                          <div className="space-y-1.5">
                            <h4 className="font-mono-tech text-xs text-[var(--muted)]">
                              {tr.methodsTech}
                            </h4>
                            <UnboxedMetadataList
                              items={[...exp.methodologies, ...exp.technologies]}
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </article>
              </motion.li>
            );
          })}
        </StaggerGrid>
      </section>

      {/* Section 2: Narrative Arc & Professional Vision */}
      <section className="border-y border-[var(--line)] bg-[var(--surface)]">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
              <div className="space-y-2">
                <p className="font-mono-tech text-xs text-[var(--muted)]">{tr.narrativeKicker}</p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink)]">
                  {tr.narrativeTitle}
                </h2>
              </div>

              <div className="w-44 aspect-square rounded-lg overflow-hidden border border-[var(--line)] bg-[var(--surface-2)] flex items-center justify-center">
                {!imgError ? (
                  <img
                    src={ASSETS.profilePhoto}
                    alt={
                      lang === 'en'
                        ? 'Portrait of Gustavo Vilela Santos'
                        : 'Retrato de Gustavo Vilela Santos'
                    }
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <span className="font-display text-2xl font-semibold text-[var(--ink)]">GV</span>
                )}
              </div>

              <div className="space-y-2 pt-2 border-t border-[var(--line)]">
                <p className="font-mono-tech text-xs text-[var(--muted)]">{tr.visionLabel}</p>
                <p className="text-[15px] text-[var(--ink)] leading-relaxed">{about.vision}</p>
              </div>

              <div className="space-y-1.5">
                <p className="font-mono-tech text-xs text-[var(--muted)]">{tr.interestsLabel}</p>
                <UnboxedMetadataList items={about.interests} />
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[var(--line)] border-t border-[var(--line)]">
              {about.narrative.map((step, i) => (
                <div key={step.phase} className="py-6 space-y-2">
                  <p className="font-mono-tech text-xs text-[var(--muted)]">
                    0{i + 1}. {step.phase}
                  </p>
                  <h3 className="font-display text-xl font-semibold text-[var(--ink)]">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[var(--ink-2)] leading-relaxed">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Education, Certifications & Recognitions */}
      <section className="max-w-[1180px] mx-auto px-4 sm:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-4">
            <p className="font-mono-tech text-xs text-[var(--muted)]">{tr.eduKicker}</p>
            <h2 className="font-display text-2xl font-semibold text-[var(--ink)]">
              {tr.eduTitle}
            </h2>
            <ul className="divide-y divide-[var(--line)] border-t border-[var(--line)]">
              {about.education.map((ed) => (
                <li key={ed.title} className="py-4 flex items-baseline justify-between gap-4">
                  <div>
                    <p className="text-sm sm:text-[15px] font-medium text-[var(--ink)]">
                      {ed.title}
                    </p>
                    <p className="text-xs text-[var(--muted)] mt-0.5">{ed.org}</p>
                  </div>
                  <span className="font-mono-tech text-xs text-[var(--muted)] whitespace-nowrap shrink-0 tabular-nums">
                    {ed.period}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-10">
            <div className="space-y-4">
              <p className="font-mono-tech text-xs text-[var(--muted)]">{tr.certKicker}</p>
              <ul className="divide-y divide-[var(--line)] border-t border-[var(--line)]">
                {about.certifications.map((c) => (
                  <li
                    key={c.title}
                    className="py-3.5 flex items-baseline justify-between gap-4 text-sm"
                  >
                    <span>
                      <strong className="font-medium text-[var(--ink)]">{c.title}</strong>
                      <span className="text-[var(--muted)]"> · {c.org}</span>
                    </span>
                    <span className="font-mono-tech text-xs text-[var(--muted)] tabular-nums shrink-0">
                      {c.year}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <p className="font-mono-tech text-xs text-[var(--muted)]">{tr.recogKicker}</p>
              <ul className="divide-y divide-[var(--line)] border-t border-[var(--line)]">
                {about.recognitions.map((r) => (
                  <li
                    key={`${r.title}-${r.context}`}
                    className="py-3.5 flex items-baseline justify-between gap-4 text-sm"
                  >
                    <span>
                      <strong className="font-medium text-[var(--ink)]">{r.title}</strong>
                      <span className="text-[var(--ink-2)]"> · {r.context}</span>
                    </span>
                    <span className="font-mono-tech text-xs text-[var(--muted)] tabular-nums shrink-0">
                      {r.year}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Competencies, Methodologies & Tech Stack */}
      <section className="border-t border-[var(--line)] bg-[var(--surface)]">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <p className="font-mono-tech text-xs text-[var(--muted)]">{tr.compKicker}</p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink)]">
                  {tr.compTitle}
                </h2>
              </div>

              <div className="space-y-2 pt-2 border-t border-[var(--line)]">
                <p className="font-mono-tech text-xs text-[var(--muted)]">{tr.langsLabel}</p>
                <ul className="space-y-1 text-sm text-[var(--ink-2)]">
                  {about.languages.map((item) => (
                    <li key={item.name}>
                      <strong className="font-medium text-[var(--ink)]">{item.name}</strong> ·{' '}
                      {item.level}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <div className="border-t border-[var(--line)] divide-y divide-[var(--line)]">
                {about.competencies.map((group, idx) => {
                  const open = openCompIdx === idx;
                  return (
                    <div key={group.group}>
                      <button
                        type="button"
                        aria-expanded={open}
                        onClick={() => setOpenCompIdx(open ? -1 : idx)}
                        className="w-full py-4 flex items-center justify-between gap-4 text-left font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                      >
                        <span>{group.group}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-[var(--muted)] transition-transform duration-150 ${
                            open ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {open && (
                        <div className="pb-4">
                          <UnboxedMetadataList items={group.items} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-2">
                <div className="space-y-2">
                  <p className="font-mono-tech text-xs text-[var(--muted)]">{tr.methodsLabel}</p>
                  <UnboxedMetadataList items={about.methodologies} />
                </div>
                <div className="space-y-2">
                  <p className="font-mono-tech text-xs text-[var(--muted)]">{tr.techLabel}</p>
                  <UnboxedMetadataList items={about.technologies} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
