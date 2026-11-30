import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, FileText } from 'lucide-react';
import { ASSETS, PROFILE } from '../data/portfolioData';
import {
  getLocalizedProjects,
  getLocalizedServices,
  getProfileMetrics,
  getProfilePillars,
} from '../data/localizedContent';
import { useLanguage } from '../i18n/LanguageContext';
import { ProjectCard, SectionHeader, type NavigateFn } from '../components/SharedUI';
import {
  EDITORIAL_CARD_HOVER,
  RevealBlock,
  StaggerGrid,
  editorialItemVariants,
  editorialSubtleItemVariants,
} from '../components/MotionPrimitives';

export function HomeView({ onNavigate }: { onNavigate: NavigateFn }) {
  const [imgError, setImgError] = useState(false);
  const { lang, dict } = useLanguage();

  const metrics = getProfileMetrics(lang);
  const pillars = getProfilePillars(lang);
  const projects = getLocalizedProjects(lang);
  const services = getLocalizedServices(lang);

  const featuredProjects = projects.filter((p) => p.featured).slice(0, 6);

  return (
    <div>
      {/* 1. Editorial Split Hero — Strong Typographic Left + Full-Height Framed Portrait Right */}
      <section className="border-b border-[var(--line)] bg-editorial-grid">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Left Column: Editorial Hierarchy */}
            <RevealBlock
              mode="mount"
              y={16}
              className="lg:col-span-7 flex flex-col justify-between gap-10"
            >
              <div className="space-y-6">
                <p className="font-mono-tech text-xs text-[var(--accent)] font-medium">
                  {PROFILE.name} · {PROFILE.location}
                </p>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.6rem] font-semibold text-[var(--ink)] leading-[1.05] max-w-[16ch]">
                  {dict.home.headlinePart1}{' '}
                  <span className="text-[var(--accent)]">{dict.home.headlineAccent}</span>{' '}
                  {dict.home.headlinePart2}
                </h1>

                <p className="text-base sm:text-[17px] text-[var(--ink-2)] leading-relaxed max-w-[58ch]">
                  {dict.home.subheadline}
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate({ section: 'projects' })}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {dict.home.ctaProjects}
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate({ section: 'uxui' })}
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg bg-[var(--surface)] border border-[var(--line-strong)] text-[var(--ink)] hover:border-[var(--ink)] text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {dict.home.ctaUxUi}
                  </button>

                  <a
                    href={PROFILE.links.cv}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-medium text-[var(--ink-2)] hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0"
                  >
                    <FileText className="w-4 h-4" />
                    {dict.home.ctaCv}
                  </a>
                </div>

                <div className="pt-5 border-t border-[var(--line)] flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-mono-tech text-[var(--muted)]">
                  {dict.home.tags.map((tag, idx) => (
                    <React.Fragment key={tag}>
                      {idx > 0 && <span aria-hidden="true">·</span>}
                      <span>{tag}</span>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </RevealBlock>

            {/* Right Column: Full-Height Editorial Portrait Frame */}
            <RevealBlock
              mode="mount"
              delay={0.1}
              y={18}
              className="lg:col-span-5 flex flex-col"
            >
              <div className="flex-1 bg-[var(--surface)] border border-[var(--line)] rounded-xl overflow-hidden flex flex-col card-elevated">
                <div className="relative flex-1 min-h-[340px] sm:min-h-[400px] bg-[var(--surface-2)] overflow-hidden">
                  {!imgError ? (
                    <img
                      src={ASSETS.profilePhoto}
                      alt={dict.a11y.portraitAlt}
                      loading="eager"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-6 text-center">
                      <span className="font-display text-4xl font-semibold text-[var(--ink)]">
                        GV
                      </span>
                      <span className="font-mono-tech text-xs text-[var(--muted)]">
                        {PROFILE.name}
                      </span>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/35 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white flex items-end justify-between gap-4">
                    <div>
                      <p className="font-mono-tech text-[11px] text-white/75">
                        {dict.home.currentRoleLabel}
                      </p>
                      <p className="font-display text-base font-semibold leading-snug">
                        {dict.home.currentRoleOrg}
                      </p>
                    </div>
                    <span className="font-mono-tech text-[11px] text-white/80 whitespace-nowrap shrink-0">
                      {dict.home.currentRolePeriod}
                    </span>
                  </div>
                </div>

                <div className="p-4 sm:px-5 bg-[var(--surface)] border-t border-[var(--line)] flex items-center justify-between gap-4 text-xs">
                  <span className="font-mono-tech text-[var(--muted)] truncate">
                    {dict.home.portraitCaption}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate({ section: 'trajectory' })}
                    className="inline-flex items-center gap-1 font-medium text-[var(--accent)] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {dict.home.portraitLink} <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* 2. Full-Width Proof Metrics Strip */}
      <section aria-labelledby="metrics-heading" className="border-b border-[var(--line)] bg-[var(--surface)]">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-8 py-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
            <div>
              <p className="font-mono-tech text-xs text-[var(--muted)]">
                {dict.home.metricsKicker}
              </p>
              <h2
                id="metrics-heading"
                className="font-display text-2xl font-semibold text-[var(--ink)] mt-1"
              >
                {dict.home.metricsTitle}
              </h2>
            </div>
            <p className="text-xs text-[var(--muted)] max-w-[38ch]">{dict.home.metricsNote}</p>
          </div>

          <StaggerGrid
            stagger={0.05}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-[var(--line)]"
          >
            {metrics.map((m, idx) => (
              <motion.div
                key={m.label}
                variants={editorialSubtleItemVariants}
                className={`py-6 border-b border-[var(--line)] flex flex-col justify-between gap-2 ${
                  idx % 3 !== 0 ? 'lg:pl-7 lg:border-l lg:border-[var(--line)]' : ''
                } ${idx % 3 !== 2 ? 'lg:pr-7' : ''} ${
                  idx % 2 === 1
                    ? 'sm:pl-7 sm:border-l sm:border-[var(--line)] lg:border-l'
                    : 'sm:pr-7'
                }`}
              >
                <div className="space-y-1.5">
                  <p className="font-display text-3xl sm:text-[2.5rem] font-semibold text-[var(--ink)] tabular-nums leading-none">
                    {m.value}
                  </p>
                  <p className="text-sm text-[var(--ink-2)] leading-snug max-w-[34ch]">
                    {m.label}
                  </p>
                </div>
                <p className="font-mono-tech text-[11px] text-[var(--muted)] pt-1">
                  {dict.home.sourcePrefix}: {m.source}
                </p>
              </motion.div>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. Four Strategic Pillars (UX/UI First) */}
      <section aria-labelledby="pillars-heading" className="max-w-[1180px] mx-auto px-4 sm:px-8 py-18">
        <SectionHeader
          kicker={dict.home.pillarsKicker}
          title={dict.home.pillarsTitle}
          lead={dict.home.pillarsLead}
        />

        <StaggerGrid stagger={0.06} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((pillar) => (
            <motion.button
              key={pillar.code}
              type="button"
              variants={editorialItemVariants}
              whileHover={EDITORIAL_CARD_HOVER}
              onClick={() => onNavigate(pillar.target)}
              className="group relative bg-[var(--surface)] border border-[var(--line)] hover:border-[var(--ink)] rounded-xl p-6 text-left flex flex-col justify-between gap-6 transition-[border-color,box-shadow] duration-200 hover:shadow-[0_12px_28px_-14px_rgba(20,20,19,0.16)] cursor-pointer overflow-hidden"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px]"
                style={{ backgroundColor: pillar.color }}
              />
              <div className="space-y-3 pt-1">
                <span
                  className="font-mono-tech text-xs font-medium"
                  style={{ color: pillar.color }}
                >
                  {pillar.code}
                </span>
                <h3 className="font-display text-lg font-semibold text-[var(--ink)]">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[var(--ink-2)] leading-relaxed">{pillar.text}</p>
              </div>

              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)]">
                {dict.home.explore}
                <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </motion.button>
          ))}
        </StaggerGrid>

        {/* UX/UI Strategic Spotlight Strip */}
        <RevealBlock delay={0.08} className="mt-8 bg-[var(--surface)] border border-[var(--line)] rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono-tech text-xs font-medium" style={{ color: 'var(--p4)' }}>
              {dict.home.uxSpotlightKicker}
            </p>
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[var(--ink)]">
              {dict.home.uxSpotlightTitle}
            </h3>
            <p className="text-sm text-[var(--ink-2)] leading-relaxed">
              {dict.home.uxSpotlightLead}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ section: 'uxui' })}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[var(--ink)] text-[var(--paper)] hover:opacity-90 text-sm font-medium transition-opacity whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-center"
          >
            {dict.home.uxSpotlightCta}
            <ArrowRight className="w-4 h-4" />
          </button>
        </RevealBlock>
      </section>

      {/* 4. Featured Cases */}
      <section
        aria-labelledby="featured-heading"
        className="border-y border-[var(--line)] bg-[var(--surface)]"
      >
        <div className="max-w-[1180px] mx-auto px-4 sm:px-8 py-18">
          <SectionHeader
            kicker={dict.home.casesKicker}
            title={dict.home.casesTitle}
            lead={dict.home.casesLead}
            right={
              <button
                type="button"
                onClick={() => onNavigate({ section: 'projects' })}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                {dict.home.casesAllCta}
                <ArrowRight className="w-4 h-4" />
              </button>
            }
          />

          <StaggerGrid
            stagger={0.06}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {featuredProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                useVariants
                onSelect={(id) => onNavigate({ section: 'projects', caseId: id })}
              />
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 5. Compact Executive Consulting Summary (Top 6 + CTA to all 12) + CTA Band */}
      <section aria-labelledby="services-preview-heading" className="max-w-[1180px] mx-auto px-4 sm:px-8 py-18">
        <SectionHeader
          kicker={dict.home.servicesKicker}
          title={dict.home.servicesTitle}
          lead={dict.home.servicesLead}
          right={
            <button
              type="button"
              onClick={() => onNavigate({ section: 'consulting', consultingTab: 'services' })}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              {dict.home.servicesAllCta}
              <ArrowRight className="w-4 h-4" />
            </button>
          }
        />

        <StaggerGrid
          stagger={0.05}
          className="bg-[var(--surface)] border border-[var(--line)] rounded-xl divide-y divide-[var(--line)] overflow-hidden"
        >
          {services.slice(0, 6).map((svc) => (
            <motion.button
              key={svc.id}
              type="button"
              variants={editorialSubtleItemVariants}
              onClick={() => onNavigate({ section: 'consulting', consultingTab: 'services' })}
              className="group w-full px-6 py-4 sm:py-5 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-6 hover:bg-[var(--surface-2)]/60 transition-colors cursor-pointer"
            >
              <div className="flex items-baseline gap-4 min-w-0">
                <span
                  className="font-mono-tech text-xs font-medium shrink-0 tabular-nums"
                  style={{ color: svc.pillar }}
                >
                  {svc.n}
                </span>
                <span className="font-display text-base sm:text-lg font-semibold text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                  {svc.title}
                </span>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4 pl-9 sm:pl-0">
                <span className="text-sm text-[var(--ink-2)] sm:text-right">{svc.short}</span>
                <ArrowUpRight className="w-4 h-4 text-[var(--muted)] group-hover:text-[var(--accent)] shrink-0 transition-colors" />
              </div>
            </motion.button>
          ))}
        </StaggerGrid>

        {/* Executive CTA Band */}
        <RevealBlock
          delay={0.08}
          className="mt-16 rounded-xl bg-[var(--ink)] text-[var(--paper)] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
        >
          <div className="space-y-2.5 max-w-xl">
            <p className="font-mono-tech text-xs text-[var(--paper)]/70">
              {dict.home.ctaBandKicker}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--paper)]">
              {dict.home.ctaBandTitle}
            </h2>
            <p className="text-sm sm:text-base text-[var(--paper)]/80 leading-relaxed">
              {dict.home.ctaBandLead}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate({ section: 'contact' })}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {dict.home.ctaBandPrimary}
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                onNavigate({ section: 'consulting', consultingTab: 'diagnostic' })
              }
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[var(--paper)]/30 text-[var(--paper)] hover:border-[var(--paper)] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {dict.home.ctaBandSecondary}
            </button>
          </div>
        </RevealBlock>
      </section>
    </div>
  );
}
