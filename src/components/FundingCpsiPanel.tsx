import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, RotateCcw, Search, X } from 'lucide-react';
import { FUNDING_DATA, type FundingOpportunity } from '../data/portfolioData';
import {
  getLocalizedCpsiDemo,
  getLocalizedFrameworks,
  getLocalizedFunding,
} from '../data/localizedContent';
import { useLanguage } from '../i18n/LanguageContext';
import {
  DemoNotice,
  PhaseExplorer,
  SectionHeader,
  SegmentedFilterBar,
  StatusText,
  type NavigateFn,
} from './SharedUI';

const STORAGE_PIPELINE_KEY = 'gvs:v2:pipeline';

function loadPipeline(): Record<string, string> {
  const defaults = Object.fromEntries(FUNDING_DATA.items.map((o) => [o.id, o.stage]));
  try {
    const raw = localStorage.getItem(STORAGE_PIPELINE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Record<string, string>;
    return Object.fromEntries(
      FUNDING_DATA.items.map((o) => [
        o.id,
        FUNDING_DATA.pipelineStages.includes(parsed[o.id]) ? parsed[o.id] : o.stage,
      ])
    );
  } catch {
    return defaults;
  }
}

const normalize = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

export function FundingCpsiPanel({ onNavigate }: { onNavigate: NavigateFn }) {
  const { lang, dict } = useLanguage();
  const f = dict.funding;

  const funding = useMemo(() => getLocalizedFunding(lang), [lang]);
  const frameworks = useMemo(() => getLocalizedFrameworks(lang), [lang]);
  const cpsiDemo = useMemo(() => getLocalizedCpsiDemo(lang), [lang]);

  const typeLabel = useMemo(
    () => Object.fromEntries(funding.instrumentTypes.map((t) => [t.id, t.label])),
    [funding]
  );

  // Funding Intelligence Filters & Modal
  const [instFilter, setInstFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [searchQ, setSearchQ] = useState('');
  const [selectedOppId, setSelectedOppId] = useState<string | null>(null);

  // Fit Checker State
  const [fitInstrumentId, setFitInstrumentId] = useState(FUNDING_DATA.items[0].id);
  const [fitChecked, setFitChecked] = useState<Record<string, boolean>>({});

  // Pipeline State (keyed by canonical stage names so PT <-> EN preserves card positions)
  const [pipelinePos, setPipelinePos] = useState<Record<string, string>>(loadPipeline);
  const [dragOppId, setDragOppId] = useState<string | null>(null);
  const [dragOverStage, setDragOverStage] = useState<string | null>(null);

  const selectedOpp: FundingOpportunity | null = useMemo(
    () => (selectedOppId ? funding.items.find((o) => o.id === selectedOppId) || null : null),
    [selectedOppId, funding]
  );

  useEffect(() => {
    if (!selectedOpp) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedOppId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedOpp]);

  const institutions = useMemo(
    () => Array.from(new Set(funding.items.map((o) => o.institution))),
    [funding]
  );

  const filteredOpps = useMemo(() => {
    const q = normalize(searchQ);
    return funding.items.filter((o) => {
      const iOk = instFilter === 'all' || o.institution === instFilter;
      const tOk = typeFilter === 'all' || o.type === typeFilter;
      const qOk =
        !q ||
        normalize(
          [o.program, o.institution, o.objective, o.audience, o.sectors.join(' ')].join(' ')
        ).includes(q);
      return iOk && tOk && qOk;
    });
  }, [funding, instFilter, typeFilter, searchQ]);

  const activeFitOpp =
    funding.items.find((o) => o.id === fitInstrumentId) || funding.items[0];
  const activeQuestions = funding.fitQuestions.filter(
    (q) => !q.only || q.only === activeFitOpp.type
  );
  const totalWeight = activeQuestions.reduce((acc, q) => acc + q.w, 0);
  const checkedWeight = activeQuestions
    .filter((q) => fitChecked[q.id])
    .reduce((acc, q) => acc + q.w, 0);
  const fitPct = totalWeight ? Math.round((checkedWeight / totalWeight) * 100) : 0;
  const fitTone: 'ok' | 'warn' | 'risk' =
    fitPct >= 75 ? 'ok' : fitPct >= 45 ? 'warn' : 'risk';
  const fitMessage = fitPct >= 75 ? f.fitGood : fitPct >= 45 ? f.fitMid : f.fitLow;
  const missingFitItems = activeQuestions.filter((q) => !fitChecked[q.id]);

  const moveOpp = (id: string, canonicalStage: string) => {
    setPipelinePos((prev) => {
      const next = { ...prev, [id]: canonicalStage };
      try {
        localStorage.setItem(STORAGE_PIPELINE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const resetPipeline = () => {
    const defaults = Object.fromEntries(FUNDING_DATA.items.map((o) => [o.id, o.stage]));
    setPipelinePos(defaults);
    try {
      localStorage.removeItem(STORAGE_PIPELINE_KEY);
    } catch {
      // ignore
    }
  };

  const stages = funding.pipelineStages;
  const countFromStage = (minIdx: number) =>
    funding.items.filter((o) => stages.indexOf(pipelinePos[o.id]) >= minIdx).length;
  const avgFitRaw = (
    funding.items.reduce((s, o) => s + o.fit, 0) / funding.items.length
  ).toFixed(1);
  const avgFit = lang === 'pt-BR' ? avgFitRaw.replace('.', ',') : avgFitRaw;

  const cpsiMaxStageCount = Math.max(
    1,
    ...frameworks.cpsi.map(
      (_, idx) => cpsiDemo.challenges.filter((c) => c.stage === idx + 1).length
    )
  );

  const isEn = lang === 'en';

  return (
    <div className="space-y-20">
      <DemoNotice title={f.demoTitle} text={f.demoText} />

      {/* 1. Instrumentos de Fomento */}
      <section className="space-y-8">
        <SectionHeader
          kicker={f.mapKicker}
          title={f.mapTitle}
          lead={f.mapLead}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {funding.instrumentTypes.map((t) => (
            <article
              key={t.id}
              className="bg-[var(--surface)] border border-[var(--line)] rounded-lg p-5 space-y-2"
            >
              <p className="font-mono-tech text-xs text-[var(--muted)]">{t.id}</p>
              <h3 className="font-display text-base font-semibold text-[var(--ink)]">{t.label}</h3>
              <p className="text-sm text-[var(--ink-2)] leading-relaxed">{t.desc}</p>
            </article>
          ))}
        </div>

        <div className="overflow-x-auto bg-[var(--surface)] border border-[var(--line)] rounded-lg">
          <table className="w-full text-left border-collapse text-sm min-w-[720px]">
            <thead>
              <tr className="border-b border-[var(--line)] bg-[var(--surface-2)]/70 font-mono-tech text-xs text-[var(--muted)]">
                <th className="py-3 px-4 font-medium">{f.tblSource}</th>
                <th className="py-3 px-4 font-medium">{f.tblMain}</th>
                <th className="py-3 px-4 font-medium">{f.tblAlso}</th>
                <th className="py-3 px-4 font-medium">{f.tblDesc}</th>
                <th className="py-3 px-4 font-medium">{f.tblOfficial}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line)]">
              {funding.sources.map((s) => (
                <tr key={s.name} className="hover:bg-[var(--surface-2)]/40 transition-colors">
                  <td className="py-3.5 px-4 font-medium text-[var(--ink)] whitespace-nowrap">
                    {s.name}
                  </td>
                  <td className="py-3.5 px-4 text-[var(--ink-2)] whitespace-nowrap">
                    {typeLabel[s.type]}
                  </td>
                  <td className="py-3.5 px-4 text-[var(--muted)]">
                    {s.also.map((a) => typeLabel[a]).join(', ') || '—'}
                  </td>
                  <td className="py-3.5 px-4 text-[var(--ink-2)]">{s.desc}</td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    {s.url ? (
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline font-medium"
                      >
                        {f.tblSite} <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <span className="text-[var(--muted)]">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 2. Funding Intelligence & Fit Checker */}
      <section className="space-y-8 pt-10 border-t border-[var(--line)]">
        <SectionHeader kicker={f.intelKicker} title={f.intelTitle} lead={f.intelLead} />

        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="relative w-full max-w-sm">
              <Search
                className="w-4 h-4 text-[var(--muted)] absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <label htmlFor="funding-search" className="sr-only">
                {f.searchLabel}
              </label>
              <input
                id="funding-search"
                type="search"
                value={searchQ}
                onChange={(e) => setSearchQ(e.target.value)}
                placeholder={f.searchPlaceholder}
                className="w-full h-11 pl-10 pr-4 text-sm rounded-md bg-[var(--surface)] border border-[var(--line-strong)] text-[var(--ink)] placeholder:text-[var(--muted)]"
              />
            </div>

            <p className="font-mono-tech text-xs text-[var(--muted)] tabular-nums">
              {filteredOpps.length} {filteredOpps.length === 1 ? f.oppOne : f.oppMany}
            </p>
          </div>

          <div className="space-y-2">
            <SegmentedFilterBar
              ariaLabel={f.filterInst}
              active={instFilter}
              onChange={setInstFilter}
              options={[
                { value: 'all', label: f.allInst },
                ...institutions.map((inst) => ({ value: inst, label: inst })),
              ]}
            />
            <SegmentedFilterBar
              ariaLabel={f.filterType}
              active={typeFilter}
              onChange={setTypeFilter}
              options={[
                { value: 'all', label: f.allTypes },
                ...funding.instrumentTypes
                  .filter((t) => funding.items.some((o) => o.type === t.id))
                  .map((t) => ({ value: t.id, label: t.label })),
              ]}
            />
          </div>
        </div>

        {filteredOpps.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredOpps.map((o) => (
              <article
                key={o.id}
                className="bg-[var(--surface)] border border-[var(--line)] rounded-lg p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono-tech text-[var(--muted)]">
                    <span>{o.institution}</span>
                    <span>{o.modality}</span>
                  </div>
                  <h3 className="font-display text-base font-semibold text-[var(--ink)] leading-snug">
                    {o.program}
                  </h3>
                  <p className="text-sm text-[var(--ink-2)] leading-relaxed">{o.objective}</p>

                  <dl className="pt-3 border-t border-[var(--line)] space-y-1.5 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[var(--muted)]">{f.deadlineLabel}</dt>
                      <dd className="text-[var(--ink-2)] text-right">{o.deadline}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[var(--muted)]">Status</dt>
                      <dd>
                        <StatusText tone="info" label={o.status} />
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[var(--muted)]">
                        {isEn ? 'Fit (simulated)' : 'Aderência (simulada)'}
                      </dt>
                      <dd className="font-mono-tech text-[var(--ink)] tabular-nums">
                        {o.fit}/5
                      </dd>
                    </div>
                  </dl>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedOppId(o.id)}
                  className="w-full py-2.5 px-3 text-xs font-medium rounded-md border border-[var(--line-strong)] text-[var(--ink)] hover:border-[var(--ink)] hover:bg-[var(--surface-2)]/60 transition-colors cursor-pointer"
                >
                  {f.openSheet}
                </button>
              </article>
            ))}
          </div>
        ) : (
          <div className="border border-dashed border-[var(--line-strong)] rounded-lg p-10 text-center text-sm text-[var(--muted)]">
            {isEn
              ? 'No funding opportunities match this filter.'
              : 'Nenhuma oportunidade encontrada para este filtro.'}
          </div>
        )}

        {/* Interactive Fit Checker */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
          <div className="lg:col-span-5 space-y-3">
            <p className="font-mono-tech text-xs text-[var(--warn)]">
              {isEn ? 'Screening tool' : 'Ferramenta de triagem'}
            </p>
            <h3 className="font-display text-2xl font-semibold text-[var(--ink)]">
              {f.fitTitle}
            </h3>
            <p className="text-sm text-[var(--ink-2)] leading-relaxed">
              {isEn
                ? 'Pick an instrument and check the criteria your project already meets. The tool weights each item and flags pending gaps before proposal drafting.'
                : 'Escolha um instrumento e marque o que o projeto já atende. A ferramenta pondera os critérios e lista o que precisa ser estruturado antes da redação da proposta.'}
            </p>
          </div>

          <div className="lg:col-span-7 bg-[var(--surface)] border border-[var(--line)] rounded-lg p-6 space-y-6">
            <div className="space-y-1.5">
              <label htmlFor="fit-inst-select" className="text-sm font-medium text-[var(--ink)]">
                {f.fitSelectLabel}
              </label>
              <select
                id="fit-inst-select"
                value={fitInstrumentId}
                onChange={(e) => setFitInstrumentId(e.target.value)}
                className="w-full h-11 px-3 text-sm rounded-md bg-[var(--paper)] border border-[var(--line-strong)] text-[var(--ink)]"
              >
                {funding.items.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.institution} · {o.program}
                  </option>
                ))}
              </select>
            </div>

            <fieldset className="space-y-3">
              <legend className="sr-only">{f.fitTitle}</legend>
              {activeQuestions.map((q) => (
                <label
                  key={q.id}
                  className="flex items-start gap-3 text-sm text-[var(--ink-2)] cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={!!fitChecked[q.id]}
                    onChange={(e) =>
                      setFitChecked((prev) => ({ ...prev, [q.id]: e.target.checked }))
                    }
                    className="mt-1 w-4 h-4 accent-[var(--accent)] shrink-0"
                  />
                  <span>
                    {q.q}{' '}
                    <span className="font-mono-tech text-xs text-[var(--muted)]">
                      ({isEn ? 'weight' : 'peso'} {q.w})
                    </span>
                  </span>
                </label>
              ))}
            </fieldset>

            <div className="pt-5 border-t border-[var(--line)] space-y-4" aria-live="polite">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <p className="font-mono-tech text-xs text-[var(--muted)]">{f.fitLabel}</p>
                  <p className="font-display text-3xl font-semibold text-[var(--ink)] tabular-nums mt-1">
                    {fitPct}%
                  </p>
                </div>
                <StatusText tone={fitTone} label={fitMessage} />
              </div>

              <div className="h-2 rounded-sm bg-[var(--surface-2)] overflow-hidden">
                <div
                  className="h-full transition-all duration-150"
                  style={{
                    width: `${fitPct}%`,
                    backgroundColor:
                      fitTone === 'ok'
                        ? 'var(--ok)'
                        : fitTone === 'warn'
                          ? 'var(--warn)'
                          : 'var(--risk)',
                  }}
                />
              </div>

              {missingFitItems.length > 0 ? (
                <div className="space-y-1.5">
                  <p className="font-mono-tech text-xs text-[var(--muted)]">{f.fitMissing}</p>
                  <ul className="list-disc pl-4 space-y-1 text-xs text-[var(--ink-2)]">
                    {missingFitItems.map((m) => (
                      <li key={m.id}>{m.q}</li>
                    ))}
                  </ul>
                </div>
              ) : (
                <p className="text-xs text-[var(--ok)] font-medium">{f.fitAllClear}</p>
              )}

              <p className="font-mono-tech text-[11px] text-[var(--muted)]">
                {isEn
                  ? 'Generic screening only. Does not replace reading the official call guidelines.'
                  : 'Triagem genérica. Não substitui a leitura das regras específicas de cada edital.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Funding Pipeline */}
      <section className="space-y-6 pt-10 border-t border-[var(--line)]">
        <SectionHeader
          kicker={f.pipeKicker}
          title={f.pipeTitle}
          lead={f.pipeLead}
          right={
            <button
              type="button"
              onClick={resetPipeline}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md border border-[var(--line-strong)] bg-[var(--surface)] text-[var(--ink-2)] hover:border-[var(--ink)] hover:text-[var(--ink)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {f.pipeReset}
            </button>
          }
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[var(--surface)] border border-[var(--line)] rounded-lg p-4 space-y-1">
            <p className="font-mono-tech text-xs text-[var(--muted)]">{f.pipeTotal}</p>
            <p className="font-display text-2xl font-semibold text-[var(--ink)] tabular-nums">
              {funding.items.length}
            </p>
            <p className="text-xs text-[var(--ink-2)]">
              {isEn ? 'in demo pipeline' : 'no pipeline demonstrativo'}
            </p>
          </div>
          <div className="bg-[var(--surface)] border border-[var(--line)] rounded-lg p-4 space-y-1">
            <p className="font-mono-tech text-xs text-[var(--muted)]">
              {f.pipeStructuring}
            </p>
            <p className="font-display text-2xl font-semibold text-[var(--ink)] tabular-nums">
              {countFromStage(3)}
            </p>
            <p className="text-xs text-[var(--ink-2)]">
              {isEn ? 'stage 04 onward' : 'etapa 04 em diante'}
            </p>
          </div>
          <div className="bg-[var(--surface)] border border-[var(--line)] rounded-lg p-4 space-y-1">
            <p className="font-mono-tech text-xs text-[var(--muted)]">
              {f.pipeSubmitted}
            </p>
            <p className="font-display text-2xl font-semibold text-[var(--ink)] tabular-nums">
              {countFromStage(5)}
            </p>
            <p className="text-xs text-[var(--ink-2)]">
              {isEn ? 'stage 06 onward' : 'etapa 06 em diante'}
            </p>
          </div>
          <div className="bg-[var(--surface)] border border-[var(--line)] rounded-lg p-4 space-y-1">
            <p className="font-mono-tech text-xs text-[var(--muted)]">{f.pipeAvgFit}</p>
            <p className="font-display text-2xl font-semibold text-[var(--ink)] tabular-nums">
              {avgFit}
            </p>
            <p className="text-xs text-[var(--ink-2)]">
              {isEn ? 'simulated score' : 'escala 1 a 5 (simulada)'}
            </p>
          </div>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-4">
          {stages.map((canonicalStage, si) => {
            const label = funding.stageLabels[canonicalStage] || canonicalStage;
            const stageItems = funding.items.filter((o) => pipelinePos[o.id] === canonicalStage);
            const isOver = dragOverStage === canonicalStage;
            return (
              <section
                key={canonicalStage}
                aria-label={label}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOverStage(canonicalStage);
                }}
                onDragLeave={() => setDragOverStage(null)}
                onDrop={(e) => {
                  e.preventDefault();
                  if (dragOppId) moveOpp(dragOppId, canonicalStage);
                  setDragOppId(null);
                  setDragOverStage(null);
                }}
                className={`w-[230px] shrink-0 rounded-lg p-3 space-y-2.5 bg-[var(--surface-2)] border transition-colors ${
                  isOver ? 'border-dashed border-[var(--accent)]' : 'border-[var(--line)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 pb-1 text-xs font-mono-tech text-[var(--ink-2)]">
                  <span className="truncate font-medium">
                    {String(si + 1).padStart(2, '0')} {label}
                  </span>
                  <span className="tabular-nums text-[var(--muted)]">{stageItems.length}</span>
                </div>

                {stageItems.length === 0 ? (
                  <p className="text-xs text-[var(--muted)] py-4 text-center">
                    {isEn ? 'Empty' : 'Vazio'}
                  </p>
                ) : (
                  stageItems.map((o) => (
                    <article
                      key={o.id}
                      draggable
                      onDragStart={() => setDragOppId(o.id)}
                      onDragEnd={() => {
                        setDragOppId(null);
                        setDragOverStage(null);
                      }}
                      className="bg-[var(--surface)] border border-[var(--line)] rounded-md p-3 space-y-2 cursor-grab active:cursor-grabbing"
                    >
                      <p className="text-xs font-semibold text-[var(--ink)] leading-snug">
                        {o.program}
                      </p>
                      <div className="flex items-center justify-between text-[11px] font-mono-tech text-[var(--muted)]">
                        <span>{o.institution}</span>
                        <span className="tabular-nums">Fit {o.fit}/5</span>
                      </div>
                      <label htmlFor={`pipe-${o.id}`} className="sr-only">
                        {f.moveStage} {o.program}
                      </label>
                      <select
                        id={`pipe-${o.id}`}
                        value={canonicalStage}
                        onChange={(e) => moveOpp(o.id, e.target.value)}
                        className="w-full h-8 px-2 text-xs rounded bg-[var(--paper)] border border-[var(--line)] text-[var(--ink)]"
                      >
                        {stages.map((st) => (
                          <option key={st} value={st}>
                            {funding.stageLabels[st] || st}
                          </option>
                        ))}
                      </select>
                    </article>
                  ))
                )}
              </section>
            );
          })}
        </div>
      </section>

      {/* 4. FINEP Structuring */}
      <section className="space-y-6 pt-10 border-t border-[var(--line)]">
        <SectionHeader kicker={f.finepKicker} title={f.finepTitle} lead={f.finepLead} />
        <PhaseExplorer phases={frameworks.finep} prefix={isEn ? 'Block' : 'Bloco'} />
        <p className="font-mono-tech text-xs text-[var(--muted)]">
          {isEn
            ? 'This portfolio has no official affiliation with FINEP. Always check finep.gov.br for current guidelines.'
            : 'Este portfólio não possui vínculo com a FINEP. Consulte finep.gov.br para regras vigentes.'}
        </p>
      </section>

      {/* 5. CPSI & Inovação Pública */}
      <section id="cpsi-section" className="space-y-10 pt-10 border-t border-[var(--line)]">
        <SectionHeader kicker={f.cpsiKicker} title={f.cpsiTitle} lead={f.cpsiLead} />

        {/* Legal Reference */}
        <div className="space-y-3">
          <p className="font-mono-tech text-xs text-[var(--muted)]">{f.cpsiLegal}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {frameworks.legal.map((l) => (
              <article
                key={l.t}
                className="bg-[var(--surface)] border border-[var(--line)] rounded-lg p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <h3 className="font-display text-base font-semibold text-[var(--ink)]">{l.t}</h3>
                  <p className="text-sm text-[var(--ink-2)] leading-relaxed">{l.d}</p>
                </div>
                <a
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent)] hover:underline"
                >
                  {isEn ? 'Legal text' : 'Texto legal'} <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </article>
            ))}
          </div>
        </div>

        {/* 7-Stage CPSI Explorer */}
        <PhaseExplorer phases={frameworks.cpsi} prefix={f.cpsiStagePrefix} />

        {/* Demo Public Challenge Tracker */}
        <div className="space-y-6 pt-4">
          <div className="space-y-2">
            <p className="font-mono-tech text-xs text-[var(--muted)]">
              {isEn ? 'Demo dashboard' : 'Painel demonstrativo'} · {cpsiDemo.org}
            </p>
            <h3 className="font-display text-xl font-semibold text-[var(--ink)]">
              {f.cpsiTrackerTitle}
            </h3>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-[var(--surface)] border border-[var(--line)] rounded-lg p-4 space-y-1">
              <p className="font-mono-tech text-xs text-[var(--muted)]">
                {isEn ? 'Challenges' : 'Desafios'}
              </p>
              <p className="font-display text-2xl font-semibold text-[var(--ink)] tabular-nums">
                {cpsiDemo.challenges.length}
              </p>
              <p className="text-xs text-[var(--ink-2)]">{cpsiDemo.org}</p>
            </div>
            <div className="bg-[var(--surface)] border border-[var(--line)] rounded-lg p-4 space-y-1">
              <p className="font-mono-tech text-xs text-[var(--muted)]">
                {isEn ? 'In experimentation' : 'Em experimentação'}
              </p>
              <p className="font-display text-2xl font-semibold text-[var(--ink)] tabular-nums">
                {cpsiDemo.challenges.filter((c) => c.stage === 6).length}
              </p>
              <p className="text-xs text-[var(--ink-2)]">
                {isEn ? 'Active PoCs' : 'PoC em andamento'}
              </p>
            </div>
            <div className="bg-[var(--surface)] border border-[var(--line)] rounded-lg p-4 space-y-1">
              <p className="font-mono-tech text-xs text-[var(--muted)]">
                {isEn ? 'Proposals received' : 'Propostas recebidas'}
              </p>
              <p className="font-display text-2xl font-semibold text-[var(--ink)] tabular-nums">
                {cpsiDemo.challenges.reduce((s, c) => s + (c.proposals || 0), 0)}
              </p>
              <p className="text-xs text-[var(--ink-2)]">
                {isEn ? 'completed selections' : 'seleções concluídas'}
              </p>
            </div>
            <div className="bg-[var(--surface)] border border-[var(--line)] rounded-lg p-4 space-y-1">
              <p className="font-mono-tech text-xs text-[var(--muted)]">
                {isEn ? 'Scaling evaluation' : 'Avaliação de escala'}
              </p>
              <p className="font-display text-2xl font-semibold text-[var(--ink)] tabular-nums">
                {cpsiDemo.challenges.filter((c) => c.stage === 7).length}
              </p>
              <p className="text-xs text-[var(--ink-2)]">
                {isEn ? 'continuity decision' : 'decisão de continuidade'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-[var(--surface)] border border-[var(--line)] rounded-lg p-6 space-y-3">
              <p className="font-mono-tech text-xs text-[var(--muted)]">
                {isEn ? 'Challenges by stage' : 'Desafios por etapa'}
              </p>
              <div className="space-y-2.5">
                {frameworks.cpsi.map((st, idx) => {
                  const n = cpsiDemo.challenges.filter((c) => c.stage === idx + 1).length;
                  return (
                    <div key={st.code} className="flex items-center gap-3 text-sm">
                      <span className="font-mono-tech text-xs text-[var(--muted)] w-7">
                        {st.code}
                      </span>
                      <span className="w-44 shrink-0 text-xs text-[var(--ink-2)] truncate">
                        {st.title}
                      </span>
                      <div className="flex-1 h-2.5 rounded-sm bg-[var(--surface-2)] overflow-hidden">
                        <div
                          className="h-full"
                          style={{
                            width: `${(n / cpsiMaxStageCount) * 100}%`,
                            backgroundColor: 'var(--p3)',
                          }}
                        />
                      </div>
                      <span className="font-mono-tech text-xs tabular-nums w-5 text-right text-[var(--ink)]">
                        {n}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-[var(--surface)] border border-[var(--line)] rounded-lg p-6 space-y-3">
              <p className="font-mono-tech text-xs text-[var(--muted)]">
                {isEn ? 'Tracker governance' : 'Governança do painel'}
              </p>
              <p className="text-sm text-[var(--ink-2)] leading-relaxed">
                {isEn
                  ? 'Each challenge moves through all seven stages of the framework. Status highlights technical or legal bottlenecks in real time, while baseline metrics and KPIs are required before opening selection.'
                  : 'Cada desafio avança pelas sete etapas do framework. O status evidencia gargalos técnicos ou jurídicos em tempo real, enquanto indicador e linha de base são exigidos antes da abertura de seleção.'}
              </p>
              <p className="text-sm text-[var(--ink-2)] leading-relaxed">
                {isEn
                  ? 'In real institutional rollouts, every stage logs documentary evidence and legal opinions to build a full audit trail for external oversight.'
                  : 'Em implantações institucionais, cada etapa registra evidências documentais e pareceres para trilha de auditoria e controle externo.'}
              </p>
            </div>
          </div>

          <div className="overflow-x-auto bg-[var(--surface)] border border-[var(--line)] rounded-lg">
            <table className="w-full text-left border-collapse text-sm min-w-[780px]">
              <thead>
                <tr className="border-b border-[var(--line)] bg-[var(--surface-2)]/70 font-mono-tech text-xs text-[var(--muted)]">
                  <th className="py-3 px-4 font-medium">ID</th>
                  <th className="py-3 px-4 font-medium">{isEn ? 'Challenge' : 'Desafio'}</th>
                  <th className="py-3 px-4 font-medium">{isEn ? 'Area' : 'Área'}</th>
                  <th className="py-3 px-4 font-medium">{f.cpsiStagePrefix}</th>
                  <th className="py-3 px-4 font-medium">Status</th>
                  <th className="py-3 px-4 font-medium text-right">
                    {isEn ? 'Proposals' : 'Propostas'}
                  </th>
                  <th className="py-3 px-4 font-medium">{isEn ? 'Indicator' : 'Indicador'}</th>
                  <th className="py-3 px-4 font-medium">{isEn ? 'Term' : 'Vigência'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--line)]">
                {cpsiDemo.challenges.map((c) => (
                  <tr key={c.id} className="hover:bg-[var(--surface-2)]/40 transition-colors">
                    <td className="py-3 px-4 font-mono-tech text-xs text-[var(--muted)]">{c.id}</td>
                    <td className="py-3 px-4 font-medium text-[var(--ink)]">{c.title}</td>
                    <td className="py-3 px-4 text-[var(--ink-2)] whitespace-nowrap">{c.area}</td>
                    <td className="py-3 px-4 font-mono-tech text-xs whitespace-nowrap text-[var(--ink-2)]">
                      E{c.stage} · {c.stageLabel}
                    </td>
                    <td className="py-3 px-4">
                      <StatusText tone={c.status} label={c.statusLabel} />
                    </td>
                    <td className="py-3 px-4 text-right font-mono-tech tabular-nums text-[var(--ink-2)]">
                      {c.proposals ?? '—'}
                    </td>
                    <td className="py-3 px-4 text-[var(--ink-2)]">{c.kpi}</td>
                    <td className="py-3 px-4 text-[var(--ink-2)] whitespace-nowrap">{c.months}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Opportunity Detail Modal */}
      {selectedOpp && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="opp-modal-heading"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-[2px]"
          onClick={() => setSelectedOppId(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-[var(--surface)] border border-[var(--line)] rounded-lg p-6 sm:p-8 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="font-mono-tech text-xs text-[var(--muted)]">
                  {isEn ? 'Reference brief' : 'Ficha de referência'} · {selectedOpp.institution} ·{' '}
                  {selectedOpp.modality}
                </p>
                <h3
                  id="opp-modal-heading"
                  className="font-display text-xl sm:text-2xl font-semibold text-[var(--ink)]"
                >
                  {selectedOpp.program}
                </h3>
              </div>
              <button
                type="button"
                aria-label={dict.shared.close}
                onClick={() => setSelectedOppId(null)}
                className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-[var(--line)] text-[var(--ink-2)] hover:text-[var(--ink)] hover:border-[var(--ink)] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="border-t border-[var(--line)] divide-y divide-[var(--line)] text-sm">
              {[
                [f.modalAudience, selectedOpp.audience],
                [isEn ? 'Objective' : 'Objetivo', selectedOpp.objective],
                [f.modalEligibility, selectedOpp.eligibility],
                [f.modalSectors, selectedOpp.sectors.join(', ')],
                [f.modalRequirements, selectedOpp.requirements.join('; ')],
                [f.deadlineLabel, selectedOpp.deadline],
                [f.valuesLabel, selectedOpp.values],
                [f.modalCounterpart, selectedOpp.counterpart],
                [f.modalDocuments, selectedOpp.documents.join('; ')],
                ['Status', selectedOpp.status],
              ].map(([label, val]) => (
                <div key={label} className="py-3 grid grid-cols-1 sm:grid-cols-[155px_1fr] gap-1.5">
                  <span className="font-mono-tech text-xs text-[var(--muted)]">{label}</span>
                  <span className="text-[var(--ink-2)]">{val}</span>
                </div>
              ))}

              <div className="py-3 grid grid-cols-1 sm:grid-cols-[155px_1fr] gap-1.5">
                <span className="font-mono-tech text-xs text-[var(--muted)]">
                  {f.modalOfficialLink}
                </span>
                <a
                  href={selectedOpp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline break-all"
                >
                  {selectedOpp.url} <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                </a>
              </div>

              {selectedOpp.relatedProjects.length > 0 && (
                <div className="py-3 grid grid-cols-1 sm:grid-cols-[155px_1fr] gap-1.5">
                  <span className="font-mono-tech text-xs text-[var(--muted)]">
                    {isEn ? 'Related cases' : 'Cases relacionados'}
                  </span>
                  <div className="flex flex-wrap gap-3">
                    {selectedOpp.relatedProjects.map((pid) => (
                      <button
                        key={pid}
                        type="button"
                        onClick={() => {
                          setSelectedOppId(null);
                          onNavigate({ section: 'projects', caseId: pid });
                        }}
                        className="text-[var(--accent)] hover:underline font-medium cursor-pointer"
                      >
                        {isEn ? `Open case (${pid})` : `Abrir case (${pid})`}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono-tech text-[11px] text-[var(--muted)] max-w-md">
                {isEn
                  ? 'Rules change per call. Always verify the official guidelines before committing.'
                  : 'Regras mudam a cada chamada. Consulte sempre o edital ou a página oficial antes de qualquer decisão.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedOppId(null);
                  onNavigate({ section: 'contact', serviceId: 'funding-strategy' });
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[var(--ink)] text-[var(--paper)] hover:opacity-90 text-xs font-medium transition-opacity cursor-pointer"
              >
                {f.modalDiscuss}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
