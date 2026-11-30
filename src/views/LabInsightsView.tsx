import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronDown,
  RotateCcw,
  Search,
} from 'lucide-react';
import {
  LAB_CATEGORIES,
  PM_DEMO,
  type InsightArticle,
  type LabTab,
} from '../data/portfolioData';
import {
  getLocalizedInsights,
  getLocalizedLabItems,
  getLocalizedPmDemo,
} from '../data/localizedContent';
import { useLanguage, type Language } from '../i18n/LanguageContext';
import {
  DemoNotice,
  PageHero,
  SegmentedFilterBar,
  StatusText,
  UnboxedMetadataList,
  type NavigateFn,
} from '../components/SharedUI';
import {
  EDITORIAL_CARD_HOVER,
  StaggerGrid,
  editorialItemVariants,
} from '../components/MotionPrimitives';

const STORAGE_KANBAN_KEY = 'gvs:v2:kanban';

const formatCurrencyCompact = (n: number, lang: Language) => {
  const k = Math.round(n / 1000);
  return lang === 'en'
    ? `BRL ${k.toLocaleString('en-US')}k`
    : `R$ ${k.toLocaleString('pt-BR')} mil`;
};

const normalize = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

function loadKanban(): Record<string, string> {
  const defaults = Object.fromEntries(PM_DEMO.kanban.cards.map((c) => [c.id, c.col]));
  try {
    const raw = localStorage.getItem(STORAGE_KANBAN_KEY);
    if (!raw) return defaults;
    return { ...defaults, ...JSON.parse(raw) };
  } catch {
    return defaults;
  }
}

function PmoDashboardPanel() {
  const { lang, dict } = useLanguage();
  const isEn = lang === 'en';
  const pmoDict = dict.lab;
  const pmDemo = useMemo(() => getLocalizedPmDemo(lang), [lang]);

  const [statusFilter, setStatusFilter] = useState('all');
  const [pmView, setPmView] = useState<'timeline' | 'kanban' | 'risks' | 'more'>('timeline');
  const [kanbanState, setKanbanState] = useState<Record<string, string>>(loadKanban);
  const [dragCardId, setDragCardId] = useState<string | null>(null);
  const [dragOverCol, setDragOverCol] = useState<string | null>(null);

  const P = pmDemo.projects;
  const totalBudget = P.reduce((s, p) => s + p.budget, 0);
  const totalSpent = P.reduce((s, p) => s + p.spent, 0);
  const riskCount = P.filter((p) => p.status === 'risk' || p.status === 'warn').length;
  const avgProgress = Math.round(P.reduce((s, p) => s + p.progress, 0) / P.length);

  const filteredProjects = P.filter((p) => statusFilter === 'all' || p.status === statusFilter);

  const moveCard = (id: string, canonicalCol: string) => {
    setKanbanState((prev) => {
      const next = { ...prev, [id]: canonicalCol };
      try {
        localStorage.setItem(STORAGE_KANBAN_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const resetKanban = () => {
    const defaults = Object.fromEntries(PM_DEMO.kanban.cards.map((c) => [c.id, c.col]));
    setKanbanState(defaults);
    try {
      localStorage.removeItem(STORAGE_KANBAN_KEY);
    } catch {
      // ignore
    }
  };

  const statusGroups: [string, string, string][] = [
    ['ok', isEn ? 'On track' : 'No prazo', 'var(--ok)'],
    ['warn', isEn ? 'Attention' : 'Atenção', 'var(--warn)'],
    ['risk', isEn ? 'At risk' : 'Em risco', 'var(--risk)'],
    ['info', isEn ? 'Structuring' : 'Em estruturação', 'var(--info)'],
    ['idle', isEn ? 'Planned' : 'Planejado', 'var(--idle)'],
  ];
  const r = 52;
  const C = 2 * Math.PI * r;
  let donutAcc = 0;

  const maxBudget = Math.max(...P.map((p) => p.budget));

  const fundingTotals = useMemo(() => {
    const map: Record<string, number> = {};
    P.forEach((p) => {
      map[p.funding] = (map[p.funding] || 0) + p.budget;
    });
    return Object.entries(map);
  }, [P]);

  const stakeholdersMap = useMemo(() => {
    const map: Record<string, string[]> = {};
    P.forEach((p) => {
      p.stakeholders.forEach((st) => {
        map[st] = [...(map[st] || []), p.id];
      });
    });
    return Object.entries(map).sort((a, b) => b[1].length - a[1].length);
  }, [P]);

  const milestones = useMemo(
    () =>
      P.flatMap((p) => p.milestones.map((ms) => ({ p, ms }))).sort((a, b) => a.ms.m - b.ms.m),
    [P]
  );

  const fundColors = ['var(--p1)', 'var(--p2)', 'var(--p3)', 'var(--p4)', 'var(--idle)'];

  return (
    <div className="space-y-10">
      <DemoNotice title={pmoDict.pmoDemoTitle} text={pmoDict.pmoDemoText} />

      {/* 4 KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[var(--surface)] border border-[var(--line)] rounded-lg p-5 space-y-1">
          <p className="font-mono-tech text-xs text-[var(--muted)]">{pmoDict.kpiActive}</p>
          <p className="font-display text-3xl font-semibold text-[var(--ink)] tabular-nums">
            {P.length}
          </p>
          <p className="text-xs text-[var(--ink-2)]">
            {P.filter((p) => p.status === 'ok').length} {pmoDict.kpiOnTrack}
          </p>
        </div>

        <div className="bg-[var(--surface)] border border-[var(--line)] rounded-lg p-5 space-y-2">
          <p className="font-mono-tech text-xs text-[var(--muted)]">{pmoDict.kpiProgress}</p>
          <p className="font-display text-3xl font-semibold text-[var(--ink)] tabular-nums">
            {avgProgress}%
          </p>
          <div className="h-1.5 rounded-sm bg-[var(--surface-2)] overflow-hidden">
            <div className="h-full bg-[var(--accent)]" style={{ width: `${avgProgress}%` }} />
          </div>
        </div>

        <div className="bg-[var(--surface)] border border-[var(--line)] rounded-lg p-5 space-y-1">
          <p className="font-mono-tech text-xs text-[var(--muted)]">{pmoDict.kpiBudget}</p>
          <p className="font-display text-3xl font-semibold text-[var(--ink)] tabular-nums">
            {Math.round((totalSpent / totalBudget) * 100)}%
          </p>
          <p className="text-xs text-[var(--ink-2)] tabular-nums">
            {formatCurrencyCompact(totalSpent, lang)} {pmoDict.kpiOf}{' '}
            {formatCurrencyCompact(totalBudget, lang)}
          </p>
        </div>

        <div className="bg-[var(--surface)] border border-[var(--line)] rounded-lg p-5 space-y-1">
          <p className="font-mono-tech text-xs text-[var(--muted)]">{pmoDict.kpiAttention}</p>
          <p className="font-display text-3xl font-semibold text-[var(--risk)] tabular-nums">
            {riskCount}
          </p>
          <p className="text-xs text-[var(--ink-2)]">{pmoDict.kpiAttentionSub}</p>
        </div>
      </div>

      {/* Charts Row: Status Donut + Planned vs Executed Budget */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[var(--surface)] border border-[var(--line)] rounded-lg p-6 space-y-4">
          <p className="font-mono-tech text-xs text-[var(--muted)]">{pmoDict.statusDist}</p>
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <svg
              viewBox="0 0 140 140"
              className="w-40 h-40 shrink-0"
              role="img"
              aria-label={pmoDict.statusDist}
            >
              {statusGroups.map(([key, , color]) => {
                const count = P.filter((p) => p.status === key).length;
                if (!count) return null;
                const len = (count / P.length) * C;
                const offset = -donutAcc;
                donutAcc += len;
                return (
                  <circle
                    key={key}
                    r={r}
                    cx="70"
                    cy="70"
                    fill="none"
                    stroke={color}
                    strokeWidth="20"
                    strokeDasharray={`${len - 2} ${C - len + 2}`}
                    strokeDashoffset={offset}
                    transform="rotate(-90 70 70)"
                  />
                );
              })}
              <text
                x="70"
                y="68"
                textAnchor="middle"
                fill="var(--ink)"
                fontSize="24"
                fontFamily="Bricolage Grotesque, sans-serif"
                fontWeight="600"
              >
                {P.length}
              </text>
              <text
                x="70"
                y="84"
                textAnchor="middle"
                fill="var(--muted)"
                fontSize="10"
                fontFamily="IBM Plex Mono, monospace"
              >
                {pmoDict.projectsWord}
              </text>
            </svg>

            <ul className="space-y-2 text-sm flex-1 w-full">
              {statusGroups.map(([key, label, color]) => {
                const count = P.filter((p) => p.status === key).length;
                if (!count) return null;
                return (
                  <li key={key} className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-2 text-[var(--ink-2)]">
                      <span
                        className="w-2.5 h-2.5 rounded-[2px] shrink-0"
                        style={{ backgroundColor: color }}
                      />
                      {label}
                    </span>
                    <span className="font-mono-tech font-medium text-[var(--ink)] tabular-nums">
                      {count}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="bg-[var(--surface)] border border-[var(--line)] rounded-lg p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <p className="font-mono-tech text-xs text-[var(--muted)]">{pmoDict.budgetChart}</p>
            <div className="flex items-center gap-3 text-xs text-[var(--muted)]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-[2px] bg-[var(--surface-2)] border border-[var(--line-strong)]" />
                {pmoDict.planned}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-[2px] bg-[var(--accent)]" />
                {pmoDict.executed}
              </span>
            </div>
          </div>

          <div className="space-y-3">
            {P.map((p) => {
              const planPct = (p.budget / maxBudget) * 100;
              const spentPct = (p.spent / maxBudget) * 100;
              const execRate = Math.round((p.spent / p.budget) * 100);
              return (
                <div
                  key={p.id}
                  className="grid grid-cols-[54px_1fr_44px] items-center gap-3 text-xs"
                >
                  <span className="font-mono-tech text-[var(--ink-2)]">{p.id}</span>
                  <div className="relative h-5 rounded-sm bg-transparent">
                    <div
                      className="absolute inset-y-0 left-0 rounded-sm bg-[var(--surface-2)] border border-[var(--line-strong)]"
                      style={{ width: `${planPct}%` }}
                    />
                    <div
                      className="absolute top-1 bottom-1 left-0 rounded-[2px] bg-[var(--accent)]"
                      style={{ width: `${spentPct}%` }}
                    />
                  </div>
                  <span className="font-mono-tech text-right text-[var(--muted)] tabular-nums">
                    {execRate}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Filterable Portfolio Table */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="font-mono-tech text-xs text-[var(--muted)]">{pmoDict.portfolioTable}</p>
          <SegmentedFilterBar
            ariaLabel={pmoDict.filterStatus}
            active={statusFilter}
            onChange={setStatusFilter}
            options={[
              { value: 'all', label: dict.shared.all },
              ...statusGroups.map(([value, label]) => ({ value, label })),
            ]}
          />
        </div>

        <div className="overflow-x-auto bg-[var(--surface)] border border-[var(--line)] rounded-lg">
          <table className="w-full text-left border-collapse text-sm min-w-[820px]">
            <thead>
              <tr className="border-b border-[var(--line)] bg-[var(--surface-2)]/70 font-mono-tech text-xs text-[var(--muted)]">
                <th className="py-3 px-4 font-medium">ID</th>
                <th className="py-3 px-4 font-medium">{isEn ? 'Project' : 'Projeto'}</th>
                <th className="py-3 px-4 font-medium">{isEn ? 'Pillar' : 'Eixo'}</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 px-4 font-medium">{isEn ? 'Progress' : 'Progresso'}</th>
                <th className="py-3 px-4 font-medium text-right">
                  {isEn ? 'Budget' : 'Orçamento'}
                </th>
                <th className="py-3 px-4 font-medium text-right">{pmoDict.executed}</th>
                <th className="py-3 px-4 font-medium">{isEn ? 'KPI' : 'Indicador'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line)]">
              {filteredProjects.map((p) => (
                <tr key={p.id} className="hover:bg-[var(--surface-2)]/40 transition-colors">
                  <td className="py-3 px-4 font-mono-tech text-xs text-[var(--muted)]">{p.id}</td>
                  <td className="py-3 px-4">
                    <p className="font-medium text-[var(--ink)]">{p.name}</p>
                    <p className="text-xs text-[var(--muted)]">{p.owner}</p>
                  </td>
                  <td className="py-3 px-4 text-[var(--ink-2)] whitespace-nowrap">{p.pillar}</td>
                  <td className="py-3 px-4">
                    <StatusText tone={p.status} label={p.statusLabel} />
                  </td>
                  <td className="py-3 px-4 min-w-[120px]">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 rounded-sm bg-[var(--surface-2)] overflow-hidden">
                        <div
                          className="h-full"
                          style={{
                            width: `${p.progress}%`,
                            backgroundColor:
                              p.status === 'ok'
                                ? 'var(--ok)'
                                : p.status === 'warn'
                                  ? 'var(--warn)'
                                  : p.status === 'risk'
                                    ? 'var(--risk)'
                                    : p.status === 'info'
                                      ? 'var(--info)'
                                      : 'var(--idle)',
                          }}
                        />
                      </div>
                      <span className="font-mono-tech text-xs tabular-nums text-[var(--ink-2)]">
                        {p.progress}%
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right font-mono-tech tabular-nums text-[var(--ink-2)] whitespace-nowrap">
                    {formatCurrencyCompact(p.budget, lang)}
                  </td>
                  <td className="py-3 px-4 text-right font-mono-tech tabular-nums text-[var(--ink-2)] whitespace-nowrap">
                    {formatCurrencyCompact(p.spent, lang)}
                  </td>
                  <td className="py-3 px-4 text-[var(--ink-2)]">{p.indicator}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detailed Views Switcher: Timeline, Kanban, Risks, More */}
      <div className="space-y-6 pt-4 border-t border-[var(--line)]">
        <div
          role="tablist"
          aria-label={isEn ? 'Analytical portfolio views' : 'Visões analíticas do portfólio'}
          className="flex flex-wrap gap-1.5"
        >
          {(
            [
              { id: 'timeline', label: pmoDict.viewTimeline },
              { id: 'kanban', label: pmoDict.viewKanban },
              { id: 'risks', label: pmoDict.viewRisks },
              { id: 'more', label: pmoDict.viewMore },
            ] as const
          ).map((t) => {
            const active = pmView === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setPmView(t.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[var(--ink)] text-[var(--paper)] border-[var(--ink)]'
                    : 'bg-[var(--surface)] text-[var(--ink-2)] border-[var(--line)] hover:border-[var(--ink)] hover:text-[var(--ink)]'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Gantt & Milestones */}
        {pmView === 'timeline' && (
          <div className="space-y-6">
            <div className="overflow-x-auto bg-[var(--surface)] border border-[var(--line)] rounded-lg">
              <div className="min-w-[760px]">
                <div className="grid grid-cols-[220px_repeat(12,minmax(0,1fr))] border-b border-[var(--line)] bg-[var(--surface-2)]/70 font-mono-tech text-xs text-[var(--muted)]">
                  <div className="py-2.5 px-3">{isEn ? 'Project' : 'Projeto'}</div>
                  {pmDemo.months.map((m) => (
                    <div key={m} className="py-2.5 text-center border-l border-[var(--line)]">
                      {m}
                    </div>
                  ))}
                </div>
                {P.map((p) => (
                  <div
                    key={p.id}
                    className="grid grid-cols-[220px_repeat(12,minmax(0,1fr))] border-b last:border-b-0 border-[var(--line)] items-center"
                  >
                    <div
                      className="py-3 px-3 text-xs font-medium text-[var(--ink)] truncate"
                      title={p.name}
                    >
                      <span className="font-mono-tech text-[var(--muted)] mr-1.5">{p.id}</span>
                      {p.name}
                    </div>
                    <div
                      className="py-2 px-1"
                      style={{ gridColumn: `${p.start + 1} / ${p.end + 2}` }}
                    >
                      <div
                        className="h-4 rounded-[3px]"
                        title={`${p.name} · ${p.progress}%`}
                        style={{
                          backgroundColor:
                            p.status === 'ok'
                              ? 'var(--ok)'
                              : p.status === 'warn'
                                ? 'var(--warn)'
                                : p.status === 'risk'
                                  ? 'var(--risk)'
                                  : p.status === 'info'
                                    ? 'var(--info)'
                                    : 'var(--idle)',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[var(--surface)] border border-[var(--line)] rounded-lg p-6 space-y-3">
              <p className="font-mono-tech text-xs text-[var(--muted)]">{pmoDict.milestonesTitle}</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
                {milestones.map(({ p, ms }) => (
                  <li
                    key={`${p.id}-${ms.t}`}
                    className="p-3 rounded-md bg-[var(--paper)] border border-[var(--line)] space-y-0.5"
                  >
                    <p className="font-mono-tech text-xs text-[var(--accent)]">
                      {pmDemo.months[ms.m - 1]} · {p.id}
                    </p>
                    <p className="font-medium text-[var(--ink)]">{ms.t}</p>
                    <p className="text-xs text-[var(--muted)]">{p.name}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Kanban */}
        {pmView === 'kanban' && (
          <div className="space-y-4">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={resetKanban}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-[var(--line-strong)] bg-[var(--surface)] text-[var(--ink-2)] hover:border-[var(--ink)] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {pmoDict.kanbanReset}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {pmDemo.kanban.columns.map((canonicalCol) => {
                const colLabel = pmDemo.kanban.columnLabels[canonicalCol] || canonicalCol;
                const cards = pmDemo.kanban.cards.filter((c) => kanbanState[c.id] === canonicalCol);
                const isOver = dragOverCol === canonicalCol;
                return (
                  <section
                    key={canonicalCol}
                    aria-label={colLabel}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragOverCol(canonicalCol);
                    }}
                    onDragLeave={() => setDragOverCol(null)}
                    onDrop={(e) => {
                      e.preventDefault();
                      if (dragCardId) moveCard(dragCardId, canonicalCol);
                      setDragCardId(null);
                      setDragOverCol(null);
                    }}
                    className={`rounded-lg p-3.5 space-y-3 bg-[var(--surface-2)] border min-h-[200px] ${
                      isOver ? 'border-dashed border-[var(--accent)]' : 'border-[var(--line)]'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono-tech text-xs text-[var(--ink-2)]">
                      <span className="font-medium">{colLabel}</span>
                      <span className="tabular-nums text-[var(--muted)]">{cards.length}</span>
                    </div>

                    {cards.map((c) => (
                      <article
                        key={c.id}
                        draggable
                        onDragStart={() => setDragCardId(c.id)}
                        onDragEnd={() => {
                          setDragCardId(null);
                          setDragOverCol(null);
                        }}
                        className="bg-[var(--surface)] border border-[var(--line)] rounded-md p-3.5 space-y-2 cursor-grab active:cursor-grabbing"
                      >
                        <p className="text-sm text-[var(--ink)] leading-snug">{c.t}</p>
                        <div className="flex items-center justify-between text-xs font-mono-tech text-[var(--muted)]">
                          <span>{c.p}</span>
                          <span>
                            {isEn ? 'Due' : 'Prazo'}: {c.due}
                          </span>
                        </div>
                        <label htmlFor={`kb-${c.id}`} className="sr-only">
                          {isEn ? 'Move task' : 'Mover tarefa'} {c.t}
                        </label>
                        <select
                          id={`kb-${c.id}`}
                          value={canonicalCol}
                          onChange={(e) => moveCard(c.id, e.target.value)}
                          className="w-full h-8 px-2 text-xs rounded bg-[var(--paper)] border border-[var(--line)] text-[var(--ink)]"
                        >
                          {pmDemo.kanban.columns.map((opt) => (
                            <option key={opt} value={opt}>
                              {pmDemo.kanban.columnLabels[opt] || opt}
                            </option>
                          ))}
                        </select>
                      </article>
                    ))}
                  </section>
                );
              })}
            </div>
          </div>
        )}

        {/* Risk Matrix */}
        {pmView === 'risks' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 bg-[var(--surface)] border border-[var(--line)] rounded-lg p-6">
              <p className="font-mono-tech text-xs text-[var(--muted)] mb-4">
                {pmoDict.risksTitle}
              </p>
              <svg
                viewBox="-6 -4 324 322"
                className="w-full max-w-[330px] mx-auto block"
                role="img"
                aria-label={pmoDict.viewRisks}
              >
                {[1, 2, 3, 4, 5].map((pr) =>
                  [1, 2, 3, 4, 5].map((im) => {
                    const sc = pr * im;
                    const fill =
                      sc >= 15
                        ? 'var(--risk-soft)'
                        : sc >= 8
                          ? 'var(--warn-soft)'
                          : 'var(--ok-soft)';
                    return (
                      <rect
                        key={`${pr}-${im}`}
                        x={34 + (im - 1) * 56}
                        y={(5 - pr) * 56}
                        width="54"
                        height="54"
                        rx="4"
                        fill={fill}
                      />
                    );
                  })
                )}
                {pmDemo.risks.map((rk, i) => {
                  const same = pmDemo.risks.filter(
                    (x, j) => j < i && x.prob === rk.prob && x.impact === rk.impact
                  ).length;
                  const cx = 34 + (rk.impact - 1) * 56 + 27 + same * 14;
                  const cy = (5 - rk.prob) * 56 + 27;
                  return (
                    <g key={rk.id}>
                      <circle cx={cx} cy={cy} r="13" fill="var(--ink)" />
                      <text
                        x={cx}
                        y={cy + 3.5}
                        textAnchor="middle"
                        fill="var(--paper)"
                        fontSize="10"
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        {rk.id}
                      </text>
                    </g>
                  );
                })}
                {[1, 2, 3, 4, 5].map((k) => (
                  <g key={k}>
                    <text
                      x={34 + (k - 1) * 56 + 27}
                      y={294}
                      textAnchor="middle"
                      fill="var(--muted)"
                      fontSize="11"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {k}
                    </text>
                    <text
                      x={22}
                      y={(5 - k) * 56 + 31}
                      textAnchor="end"
                      fill="var(--muted)"
                      fontSize="11"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {k}
                    </text>
                  </g>
                ))}
                <text
                  x={174}
                  y={312}
                  textAnchor="middle"
                  fill="var(--ink-2)"
                  fontSize="11"
                  fontFamily="IBM Plex Sans, sans-serif"
                >
                  {isEn ? 'Impact' : 'Impacto'}
                </text>
                <text
                  x={8}
                  y={140}
                  textAnchor="middle"
                  fill="var(--ink-2)"
                  fontSize="11"
                  fontFamily="IBM Plex Sans, sans-serif"
                  transform="rotate(-90 8 140)"
                >
                  {isEn ? 'Probability' : 'Probabilidade'}
                </text>
              </svg>
            </div>

            <div className="lg:col-span-7 overflow-x-auto bg-[var(--surface)] border border-[var(--line)] rounded-lg">
              <table className="w-full text-left border-collapse text-sm min-w-[540px]">
                <thead>
                  <tr className="border-b border-[var(--line)] bg-[var(--surface-2)]/70 font-mono-tech text-xs text-[var(--muted)]">
                    <th className="py-3 px-4 font-medium">ID</th>
                    <th className="py-3 px-4 font-medium">{isEn ? 'Risk' : 'Risco'}</th>
                    <th className="py-3 px-4 font-medium">{isEn ? 'Project' : 'Projeto'}</th>
                    <th className="py-3 px-4 font-medium text-right">P×I</th>
                    <th className="py-3 px-4 font-medium">{isEn ? 'Response' : 'Resposta'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--line)]">
                  {[...pmDemo.risks]
                    .sort((a, b) => b.prob * b.impact - a.prob * a.impact)
                    .map((rk) => {
                      const score = rk.prob * rk.impact;
                      const tone = score >= 15 ? 'risk' : score >= 8 ? 'warn' : 'ok';
                      return (
                        <tr key={rk.id}>
                          <td className="py-3 px-4 font-mono-tech text-xs text-[var(--muted)]">
                            {rk.id}
                          </td>
                          <td className="py-3 px-4 font-medium text-[var(--ink)]">{rk.risk}</td>
                          <td className="py-3 px-4 font-mono-tech text-xs text-[var(--ink-2)]">
                            {rk.p}
                          </td>
                          <td className="py-3 px-4 text-right font-mono-tech tabular-nums">
                            <StatusText tone={tone} label={String(score)} />
                          </td>
                          <td className="py-3 px-4 text-[var(--ink-2)]">{rk.response}</td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Deliverables, Funding & Stakeholders */}
        {pmView === 'more' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-[var(--surface)] border border-[var(--line)] rounded-lg p-6 space-y-3">
              <p className="font-mono-tech text-xs text-[var(--muted)]">
                {pmoDict.deliverablesTitle}
              </p>
              <ul className="divide-y divide-[var(--line)] text-sm">
                {pmDemo.deliverables.map((d) => (
                  <li key={`${d.p}-${d.d}`} className="py-3 flex items-center justify-between gap-3">
                    <span>
                      <span className="font-mono-tech text-xs text-[var(--muted)] mr-2">{d.p}</span>
                      <span className="text-[var(--ink)]">{d.d}</span>
                    </span>
                    <StatusText tone={d.status} label={d.label} />
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6">
              <div className="bg-[var(--surface)] border border-[var(--line)] rounded-lg p-6 space-y-4">
                <p className="font-mono-tech text-xs text-[var(--muted)]">
                  {pmoDict.fundingBreakdown}
                </p>
                <div className="flex h-3 rounded-sm overflow-hidden gap-0.5">
                  {fundingTotals.map(([k, v], i) => (
                    <div
                      key={k}
                      title={k}
                      style={{
                        width: `${(v / totalBudget) * 100}%`,
                        backgroundColor: fundColors[i % fundColors.length],
                      }}
                    />
                  ))}
                </div>
                <ul className="space-y-2 text-xs">
                  {fundingTotals.map(([k, v], i) => (
                    <li key={k} className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-2 text-[var(--ink-2)]">
                        <span
                          className="w-2.5 h-2.5 rounded-[2px]"
                          style={{ backgroundColor: fundColors[i % fundColors.length] }}
                        />
                        {k}
                      </span>
                      <span className="font-mono-tech tabular-nums text-[var(--ink)]">
                        {formatCurrencyCompact(v, lang)} ({Math.round((v / totalBudget) * 100)}%)
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[var(--surface)] border border-[var(--line)] rounded-lg p-5 space-y-3">
                  <p className="font-mono-tech text-xs text-[var(--muted)]">
                    {pmoDict.stakeholdersTitle}
                  </p>
                  <ul className="divide-y divide-[var(--line)] text-xs">
                    {stakeholdersMap.slice(0, 8).map(([st, pids]) => (
                      <li key={st} className="py-2 flex items-center justify-between gap-2">
                        <span className="text-[var(--ink-2)]">{st}</span>
                        <span className="font-mono-tech text-[var(--muted)]">
                          {pids.join(' ')}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[var(--surface)] border border-[var(--line)] rounded-lg p-5 space-y-3">
                  <p className="font-mono-tech text-xs text-[var(--muted)]">
                    {isEn ? 'Key indicators' : 'Indicadores-chave'}
                  </p>
                  <ul className="divide-y divide-[var(--line)] text-xs">
                    {P.map((p) => (
                      <li key={p.id} className="py-2 flex items-center justify-between gap-2">
                        <span className="text-[var(--ink-2)]">{p.indicator}</span>
                        <span className="font-mono-tech text-[var(--muted)] shrink-0">{p.id}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function LabInsightsView({
  activeTab,
  onTabChange,
  selectedArticleId,
  onSelectArticle,
  onNavigate,
}: {
  activeTab: LabTab;
  onTabChange: (tab: LabTab) => void;
  selectedArticleId: string | null;
  onSelectArticle: (id: string | null) => void;
  onNavigate: NavigateFn;
}) {
  const { lang, dict } = useLanguage();
  const isEn = lang === 'en';
  const labDict = dict.lab;

  const labItems = useMemo(() => getLocalizedLabItems(lang), [lang]);
  const { themes: insightThemes, articles: insights } = useMemo(
    () => getLocalizedInsights(lang),
    [lang]
  );

  // Lab Filters
  const [labCat, setLabCat] = useState('all');
  const [labKind, setLabKind] = useState('all');
  const [labSearch, setLabSearch] = useState('');
  const [openLabDetail, setOpenLabDetail] = useState<Record<string, string>>({});

  // Insights Filters
  const [insTheme, setInsTheme] = useState('all');
  const [insSearch, setInsSearch] = useState('');

  const labTabs: { id: LabTab; label: string; meta: string }[] = [
    { id: 'pmo', label: labDict.tabPmo, meta: labDict.tabPmoMeta },
    { id: 'experiments', label: labDict.tabExp, meta: labDict.tabExpMeta },
    { id: 'insights', label: labDict.tabInsights, meta: labDict.tabInsightsMeta },
  ];

  const activeArticle: InsightArticle | null = useMemo(
    () => (selectedArticleId ? insights.find((a) => a.id === selectedArticleId) || null : null),
    [selectedArticleId, insights]
  );

  const filteredLab = useMemo(() => {
    const q = normalize(labSearch);
    return labItems.filter((item) => {
      const cOk = labCat === 'all' || item.categories.includes(labCat);
      const kOk = labKind === 'all' || item.kind === labKind;
      const qOk =
        !q ||
        normalize([item.title, item.problem, item.solution, item.tech.join(' ')].join(' ')).includes(
          q
        );
      return cOk && kOk && qOk;
    });
  }, [labItems, labCat, labKind, labSearch]);

  const filteredInsights = useMemo(() => {
    const q = normalize(insSearch);
    return insights.filter((a) => {
      const tOk = insTheme === 'all' || a.themes.includes(insTheme);
      const qOk =
        !q ||
        normalize([a.title, a.excerpt, a.body.map((b) => b.p).join(' ')].join(' ')).includes(q);
      return tOk && qOk;
    });
  }, [insights, insTheme, insSearch]);

  // Article Reader View
  if (activeTab === 'insights' && activeArticle) {
    return (
      <div>
        <PageHero
          trail={[
            { label: dict.nav.home, onClick: () => onNavigate({ section: 'home' }) },
            { label: dict.nav.lab, onClick: () => onSelectArticle(null) },
            { label: activeArticle.category },
          ]}
          kicker={`${activeArticle.category} · ${activeArticle.readMin} ${labDict.minRead} · ${
            activeArticle.status === 'rascunho' ? labDict.statusDraft : activeArticle.date
          }`}
          title={activeArticle.title}
          lead={activeArticle.excerpt}
          actions={
            <button
              type="button"
              onClick={() => onSelectArticle(null)}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:underline cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              {labDict.backArticles}
            </button>
          }
        />

        <article className="max-w-[760px] mx-auto px-4 sm:px-8 py-14 space-y-8">
          {activeArticle.status === 'rascunho' && (
            <DemoNotice
              title={isEn ? 'Editorial technical note.' : 'Rascunho editorial.'}
              text={
                isEn
                  ? 'Structured base essay prepared for progressive expansion and publication.'
                  : 'Texto-base estruturado para revisão do autor antes da publicação definitiva.'
              }
            />
          )}

          <UnboxedMetadataList items={activeArticle.themes} />

          <div className="space-y-8 pt-2">
            {activeArticle.body.map((sec) => (
              <section key={sec.h} className="space-y-2.5">
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-[var(--ink)]">
                  {sec.h}
                </h2>
                <p className="text-base text-[var(--ink-2)] leading-relaxed">{sec.p}</p>
              </section>
            ))}
          </div>
        </article>
      </div>
    );
  }

  return (
    <div>
      <PageHero
        trail={[
          { label: dict.nav.home, onClick: () => onNavigate({ section: 'home' }) },
          { label: dict.nav.lab },
        ]}
        kicker={labDict.kicker}
        title={labDict.title}
        lead={labDict.lead}
        actions={
          <div
            role="tablist"
            aria-label={labDict.tabsAria}
            className="flex flex-wrap items-center gap-1.5 pt-2"
          >
            {labTabs.map((t) => {
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    onSelectArticle(null);
                    onTabChange(t.id);
                  }}
                  className={`px-4 py-2.5 text-sm font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
        {/* TAB 1: PMO DASHBOARD */}
        {activeTab === 'pmo' && <PmoDashboardPanel />}

        {/* TAB 2: INNOVATION LAB */}
        {activeTab === 'experiments' && (
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="relative w-full max-w-sm">
                  <Search
                    className="w-4 h-4 text-[var(--muted)] absolute left-3 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <label htmlFor="lab-search" className="sr-only">
                    {isEn ? 'Search experiment or technology' : 'Buscar experimento ou tecnologia'}
                  </label>
                  <input
                    id="lab-search"
                    type="search"
                    value={labSearch}
                    onChange={(e) => setLabSearch(e.target.value)}
                    placeholder={isEn ? 'Search experiment or technology' : 'Buscar experimento ou tecnologia'}
                    className="w-full h-11 pl-10 pr-4 text-sm rounded-md bg-[var(--surface)] border border-[var(--line-strong)] text-[var(--ink)]"
                  />
                </div>
                <p className="font-mono-tech text-xs text-[var(--muted)] tabular-nums">
                  {filteredLab.length}{' '}
                  {isEn
                    ? filteredLab.length === 1
                      ? 'experiment'
                      : 'experiments'
                    : filteredLab.length === 1
                      ? 'experimento'
                      : 'experimentos'}
                </p>
              </div>

              <div className="space-y-2">
                <SegmentedFilterBar
                  ariaLabel={labDict.labFilterAria}
                  active={labKind}
                  onChange={setLabKind}
                  options={[
                    { value: 'all', label: dict.shared.all },
                    { value: 'realizado', label: labDict.labKindDone },
                    { value: 'protótipo', label: labDict.labKindProto },
                  ]}
                />
                <SegmentedFilterBar
                  ariaLabel={isEn ? 'Filter Lab by category' : 'Filtrar por categoria do Lab'}
                  active={labCat}
                  onChange={setLabCat}
                  options={[
                    { value: 'all', label: dict.shared.all },
                    ...LAB_CATEGORIES.filter((c) =>
                      labItems.some((i) => i.categories.includes(c))
                    ).map((c) => ({ value: c, label: c })),
                  ]}
                />
              </div>
            </div>

            <StaggerGrid
              key={`${labKind}-${labCat}`}
              mode="mount"
              stagger={0.055}
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
            >
              {filteredLab.map((item) => {
                const activeAcc = openLabDetail[item.id] ?? 'problem';
                const setAcc = (k: string) =>
                  setOpenLabDetail((prev) => ({
                    ...prev,
                    [item.id]: prev[item.id] === k ? '' : k,
                  }));

                return (
                  <motion.article
                    key={item.id}
                    variants={editorialItemVariants}
                    className="bg-[var(--surface)] border border-[var(--line)] rounded-lg p-6 flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3 text-xs">
                        <StatusText
                          tone={item.kind === 'realizado' ? 'ok' : 'warn'}
                          label={
                            item.kind === 'realizado'
                              ? labDict.labKindDone
                              : labDict.labKindProto
                          }
                        />
                        <span className="font-mono-tech text-[var(--muted)] truncate">
                          {item.categories.join(' · ')}
                        </span>
                      </div>

                      <h3 className="font-display text-lg font-semibold text-[var(--ink)]">
                        {item.title}
                      </h3>

                      <div className="border-t border-[var(--line)] divide-y divide-[var(--line)]">
                        {[
                          { id: 'problem', label: labDict.labProblem, v: item.problem },
                          {
                            id: 'hypothesis',
                            label: labDict.labHypothesis,
                            v: item.hypothesis,
                          },
                          { id: 'solution', label: labDict.labSolution, v: item.solution },
                          {
                            id: 'process',
                            label: labDict.labProcess,
                            v: item.process.map((step, i) => `${i + 1}. ${step}`).join(' · '),
                          },
                          {
                            id: 'results',
                            label: `${labDict.labResults} & ${labDict.labLearnings}`,
                            v: `${labDict.labResults}: ${item.results} ${labDict.labLearnings}: ${item.learnings}`,
                          },
                        ].map((row) => {
                          const open = activeAcc === row.id;
                          return (
                            <div key={row.id}>
                              <button
                                type="button"
                                aria-expanded={open}
                                onClick={() => setAcc(row.id)}
                                className="w-full py-3 flex items-center justify-between text-left text-sm font-medium text-[var(--ink)] hover:text-[var(--accent)] cursor-pointer"
                              >
                                <span>{row.label}</span>
                                <ChevronDown
                                  className={`w-4 h-4 text-[var(--muted)] transition-transform ${
                                    open ? 'rotate-180' : ''
                                  }`}
                                />
                              </button>
                              {open && (
                                <p className="pb-3 text-sm text-[var(--ink-2)] leading-relaxed">
                                  {row.v}
                                </p>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-4">
                      <span className="font-mono-tech text-xs text-[var(--muted)]">
                        {item.tech.join(' · ')}
                      </span>

                      {item.prototype &&
                        (item.prototype.externalUrl ? (
                          <a
                            href={item.prototype.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent)] hover:underline whitespace-nowrap shrink-0"
                          >
                            {item.prototype.label} <ArrowUpRight className="w-4 h-4" />
                          </a>
                        ) : item.prototype.target ? (
                          <button
                            type="button"
                            onClick={() => onNavigate(item.prototype!.target!)}
                            className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent)] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            {item.prototype.label} <ArrowUpRight className="w-4 h-4" />
                          </button>
                        ) : null)}
                    </div>
                  </motion.article>
                );
              })}
            </StaggerGrid>
          </div>
        )}

        {/* TAB 3: INSIGHTS */}
        {activeTab === 'insights' && (
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="relative w-full max-w-sm">
                  <Search
                    className="w-4 h-4 text-[var(--muted)] absolute left-3 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <label htmlFor="insights-search" className="sr-only">
                    {isEn ? 'Search insights' : 'Buscar insights'}
                  </label>
                  <input
                    id="insights-search"
                    type="search"
                    value={insSearch}
                    onChange={(e) => setInsSearch(e.target.value)}
                    placeholder={isEn ? 'Search by theme or title' : 'Buscar por tema ou título'}
                    className="w-full h-11 pl-10 pr-4 text-sm rounded-md bg-[var(--surface)] border border-[var(--line-strong)] text-[var(--ink)]"
                  />
                </div>
                <p className="font-mono-tech text-xs text-[var(--muted)] tabular-nums">
                  {filteredInsights.length}{' '}
                  {isEn
                    ? filteredInsights.length === 1
                      ? 'article'
                      : 'articles'
                    : filteredInsights.length === 1
                      ? 'artigo'
                      : 'artigos'}
                </p>
              </div>

              <SegmentedFilterBar
                ariaLabel={labDict.insightsFilterAria}
                active={insTheme}
                onChange={setInsTheme}
                options={[
                  { value: 'all', label: dict.shared.all },
                  ...insightThemes.map((t) => ({ value: t, label: t })),
                ]}
              />
            </div>

            <StaggerGrid
              key={insTheme}
              mode="mount"
              stagger={0.06}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {filteredInsights.map((art) => (
                <motion.article
                  key={art.id}
                  variants={editorialItemVariants}
                  whileHover={EDITORIAL_CARD_HOVER}
                  onClick={() => onSelectArticle(art.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectArticle(art.id);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  className="group bg-[var(--surface)] border border-[var(--line)] hover:border-[var(--ink)] rounded-lg p-6 flex flex-col justify-between gap-5 transition-[border-color,box-shadow] duration-200 hover:shadow-[0_12px_28px_-14px_rgba(20,20,19,0.16)] cursor-pointer"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono-tech text-[var(--muted)]">
                        {art.category} · {art.readMin} min
                      </span>
                      <StatusText
                        tone={art.status === 'rascunho' ? 'warn' : 'ok'}
                        label={
                          art.status === 'rascunho'
                            ? labDict.statusDraft
                            : art.date || labDict.statusPublished
                        }
                      />
                    </div>

                    <h3 className="font-display text-lg font-semibold text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors leading-snug">
                      {art.title}
                    </h3>
                    <p className="text-sm text-[var(--ink-2)] leading-relaxed">{art.excerpt}</p>
                  </div>

                  <div className="pt-4 border-t border-[var(--line)] flex items-center justify-between gap-2">
                    <span className="text-xs text-[var(--muted)] truncate">
                      {art.themes.join(' · ')}
                    </span>
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent)] whitespace-nowrap shrink-0">
                      {labDict.readArticle} <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </motion.article>
              ))}
            </StaggerGrid>
          </div>
        )}
      </div>
    </div>
  );
}
