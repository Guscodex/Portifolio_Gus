import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, CheckSquare } from 'lucide-react';
import type { NavIntent, PhaseItem, ProjectCase } from '../data/portfolioData';
import { useLanguage } from '../i18n/LanguageContext';
import {
  EDITORIAL_CARD_HOVER,
  EDITORIAL_EASE,
  EDITORIAL_VIEWPORT,
  editorialItemVariants,
} from './MotionPrimitives';

export function StatusText({
  tone,
  label,
}: {
  tone: 'ok' | 'warn' | 'risk' | 'info' | 'idle';
  label: string;
}) {
  const colorMap: Record<typeof tone, string> = {
    ok: 'text-[var(--ok)]',
    warn: 'text-[var(--warn)]',
    risk: 'text-[var(--risk)]',
    info: 'text-[var(--info)]',
    idle: 'text-[var(--idle)]',
  };
  return (
    <span className={`text-xs font-medium whitespace-nowrap ${colorMap[tone]}`}>
      {label}
    </span>
  );
}

export function DemoNotice({ title, text }: { title: string; text: string }) {
  return (
    <div
      role="note"
      className="flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-3 border border-dashed border-[var(--line-strong)] bg-[var(--surface-2)]/70 rounded-lg px-5 py-3.5 text-sm text-[var(--ink-2)]"
    >
      <strong className="font-semibold text-[var(--ink)] shrink-0">{title}</strong>
      <span>{text}</span>
    </div>
  );
}

export function SectionHeader({
  kicker,
  title,
  lead,
  right,
}: {
  kicker: string;
  title: string;
  lead?: string;
  right?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
      <div className="max-w-2xl space-y-2.5">
        <p className="font-mono-tech text-xs text-[var(--muted)]">{kicker}</p>
        <h2 className="font-display text-2xl sm:text-[2rem] font-semibold text-[var(--ink)] leading-[1.12]">
          {title}
        </h2>
        {lead && (
          <p className="text-[15px] text-[var(--ink-2)] leading-relaxed max-w-[62ch]">
            {lead}
          </p>
        )}
      </div>
      {right && <div className="shrink-0">{right}</div>}
    </div>
  );
}

export function PageHero({
  trail,
  kicker,
  title,
  lead,
  note,
  actions,
}: {
  trail: { label: string; onClick?: () => void }[];
  kicker: string;
  title: string;
  lead: string;
  note?: string;
  actions?: React.ReactNode;
}) {
  const { dict } = useLanguage();
  return (
    <section className="relative border-b border-[var(--line)] bg-editorial-grid overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
        className="max-w-[1180px] mx-auto px-4 sm:px-8 py-14 sm:py-20 space-y-6"
      >
        <nav
          aria-label={dict.a11y.breadcrumb}
          className="flex flex-wrap items-center gap-2 font-mono-tech text-xs text-[var(--muted)]"
        >
          {trail.map((item, i) => (
            <React.Fragment key={item.label}>
              {i > 0 && <span aria-hidden="true">/</span>}
              {item.onClick ? (
                <button
                  type="button"
                  onClick={item.onClick}
                  className="hover:text-[var(--accent)] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ) : (
                <span className="text-[var(--ink-2)]">{item.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        <div className="max-w-3xl space-y-3.5">
          <p className="font-mono-tech text-xs text-[var(--accent)] font-medium">{kicker}</p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.95rem] font-semibold text-[var(--ink)] leading-[1.08]">
            {title}
          </h1>
          <p className="text-base sm:text-[17px] text-[var(--ink-2)] leading-relaxed max-w-[64ch]">
            {lead}
          </p>
          {note && <p className="font-mono-tech text-xs text-[var(--muted)] pt-1">{note}</p>}
        </div>

        {actions && <div className="pt-2 flex flex-wrap items-center gap-3">{actions}</div>}
      </motion.div>
    </section>
  );
}

export function ProjectCard({
  project,
  onSelect,
  index = 0,
  animateMode = 'view',
  useVariants = false,
}: {
  project: ProjectCase;
  onSelect: (id: string) => void;
  index?: number;
  animateMode?: 'view' | 'mount';
  useVariants?: boolean;
}) {
  const { dict } = useLanguage();
  const outcome = project.outcomes[0];
  const heroMetric = project.metrics[0];
  const delay = Math.min(index, 6) * 0.05;

  const motionProps = useVariants
    ? {
        variants: editorialItemVariants,
      }
    : animateMode === 'mount'
      ? {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.44, delay, ease: EDITORIAL_EASE },
        }
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: EDITORIAL_VIEWPORT,
          transition: { duration: 0.48, delay, ease: EDITORIAL_EASE },
        };

  return (
    <motion.article
      {...motionProps}
      whileHover={EDITORIAL_CARD_HOVER}
      onClick={() => onSelect(project.id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project.id);
        }
      }}
      role="button"
      tabIndex={0}
      className="group flex flex-col justify-between bg-[var(--surface)] border border-[var(--line)] hover:border-[var(--ink)] rounded-xl p-6 sm:p-7 transition-[border-color,box-shadow] duration-200 hover:shadow-[0_12px_28px_-14px_rgba(20,20,19,0.16)] cursor-pointer text-left"
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2 text-xs font-mono-tech text-[var(--muted)]">
          <span>
            {project.code} · {project.period}
          </span>
          <span className="text-[var(--accent)] truncate max-w-[55%] text-right font-medium">
            {project.categories[0]}
          </span>
        </div>

        <div className="space-y-2.5">
          <h3 className="font-display text-lg sm:text-[1.18rem] font-semibold text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors leading-snug">
            {project.title}
          </h3>
          <p className="text-sm text-[var(--ink-2)] leading-relaxed">{project.summary}</p>
        </div>

        {heroMetric && (
          <div className="pt-3 border-t border-[var(--line)] flex items-baseline gap-2.5">
            <span className="font-display text-2xl font-semibold text-[var(--ink)] tabular-nums">
              {heroMetric.value}
            </span>
            <span className="text-xs text-[var(--muted)] leading-snug">{heroMetric.label}</span>
          </div>
        )}

        <dl className="space-y-2 pt-3 border-t border-[var(--line)] text-sm">
          <div className="grid grid-cols-[76px_1fr] gap-2">
            <dt className="font-mono-tech text-xs text-[var(--muted)] pt-0.5">
              {dict.shared.context}
            </dt>
            <dd className="text-[var(--ink-2)]">{project.org}</dd>
          </div>
          {outcome && (
            <div className="grid grid-cols-[76px_1fr] gap-2">
              <dt className="font-mono-tech text-xs text-[var(--muted)] pt-0.5">
                {dict.shared.outcome}
              </dt>
              <dd className="text-[var(--ink)] font-medium leading-snug">{outcome}</dd>
            </div>
          )}
        </dl>
      </div>

      <div className="mt-6 pt-4 border-t border-[var(--line)] flex items-center justify-between gap-3">
        <span className="text-xs text-[var(--muted)] truncate">
          {project.categories.slice(1).join(' · ') || project.org}
        </span>
        <span className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent)] whitespace-nowrap shrink-0">
          {dict.shared.viewCase}
          <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </motion.article>
  );
}

export function PhaseExplorer({
  phases,
  prefix = 'Etapa',
  activeIndex: controlledIndex,
  onIndexChange,
}: {
  phases: PhaseItem[];
  prefix?: string;
  activeIndex?: number;
  onIndexChange?: (idx: number) => void;
}) {
  const { dict } = useLanguage();
  const [internalIndex, setInternalIndex] = useState(0);
  const idx = controlledIndex !== undefined ? controlledIndex : internalIndex;
  const setIdx = (next: number) => {
    setInternalIndex(next);
    onIndexChange?.(next);
  };

  const current = phases[idx] || phases[0];

  return (
    <div className="space-y-5">
      <div
        role="tablist"
        aria-label={`${prefix}s`}
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px bg-[var(--line)] border border-[var(--line)] rounded-xl overflow-hidden"
      >
        {phases.map((p, i) => {
          const active = i === idx;
          return (
            <button
              key={p.title}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setIdx(i)}
              className={`p-4 text-left transition-colors duration-150 cursor-pointer flex flex-col gap-1.5 min-w-0 ${
                active
                  ? 'bg-[var(--ink)] text-[var(--paper)]'
                  : 'bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-2)]'
              }`}
            >
              <span
                className={`font-mono-tech text-xs ${
                  active ? 'text-[var(--paper)]/70' : 'text-[var(--muted)]'
                }`}
              >
                {p.code || String(i + 1).padStart(2, '0')}
              </span>
              <span className="font-display text-sm font-semibold leading-snug">
                {p.title}
              </span>
            </button>
          );
        })}
      </div>

      <motion.div
        key={idx}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
        role="tabpanel"
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-[var(--surface)] border border-[var(--line)] rounded-xl p-6 sm:p-8"
      >
        <div className="lg:col-span-5 space-y-4">
          <p className="font-mono-tech text-xs text-[var(--muted)]">
            {prefix} {idx + 1} {dict.shared.of} {phases.length}
          </p>
          <h3 className="font-display text-2xl font-semibold text-[var(--ink)]">
            {current.title}
          </h3>
          {current.summary && (
            <p className="text-[15px] text-[var(--ink-2)] leading-relaxed">{current.summary}</p>
          )}
          {current.outputs && current.outputs.length > 0 && (
            <div className="pt-2 space-y-1.5">
              <p className="font-mono-tech text-xs text-[var(--muted)]">
                {dict.shared.deliverables}
              </p>
              <p className="text-sm font-medium text-[var(--accent)]">
                {current.outputs.join(' · ')}
              </p>
            </div>
          )}
          {current.note && (
            <p className="font-mono-tech text-xs text-[var(--muted)] pt-3 border-t border-[var(--line)] leading-relaxed">
              {current.note}
            </p>
          )}
        </div>

        <div className="lg:col-span-7">
          <p className="font-mono-tech text-xs text-[var(--muted)] mb-3">
            {dict.shared.checklist}
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 border-t border-[var(--line)]">
            {current.items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 py-3 pr-4 border-b border-[var(--line)] text-sm text-[var(--ink-2)]"
              >
                <CheckSquare
                  className="w-4 h-4 text-[var(--muted)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  );
}

export function UnboxedMetadataList({ items }: { items: string[] }) {
  return (
    <p className="text-sm text-[var(--ink-2)] leading-relaxed">
      {items.map((item, idx) => (
        <React.Fragment key={item}>
          {idx > 0 && (
            <span aria-hidden="true" className="mx-2 text-[var(--line-strong)]">
              ·
            </span>
          )}
          <span>{item}</span>
        </React.Fragment>
      ))}
    </p>
  );
}

export function SegmentedFilterBar({
  options,
  active,
  onChange,
  counts,
  ariaLabel,
}: {
  options: { value: string; label: string }[];
  active: string;
  onChange: (value: string) => void;
  counts?: Record<string, number>;
  ariaLabel: string;
}) {
  return (
    <div role="group" aria-label={ariaLabel} className="flex flex-wrap items-center gap-1.5">
      {options.map((opt) => {
        const isSelected = opt.value === active;
        const count = counts?.[opt.value];
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onChange(opt.value)}
            className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              isSelected
                ? 'bg-[var(--ink)] text-[var(--paper)] border-[var(--ink)]'
                : 'bg-[var(--surface)] text-[var(--ink-2)] border-[var(--line)] hover:border-[var(--ink)] hover:text-[var(--ink)]'
            }`}
          >
            {opt.label}
            {count !== undefined && (
              <span className="ml-1.5 font-mono-tech tabular-nums opacity-65">{count}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export type NavigateFn = (intent: NavIntent) => void;
