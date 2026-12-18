import { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { ParticleQuestion } from '../data/questions';
import { Language, UI_COPY } from '../i18n';
import { DialogueAudioButton } from './DialogueAudioButton';
import { LanguageToggle } from './LanguageToggle';

export interface AnswerRecord {
  question: ParticleQuestion;
  selectedOption: string;
  isCorrect: boolean;
}

interface ResultViewProps {
  records: AnswerRecord[];
  language: Language;
  onLanguageChange: (language: Language) => void;
  onRestart: () => void;
}

export function ResultView({
  records,
  language,
  onLanguageChange,
  onRestart,
}: ResultViewProps) {
  const t = UI_COPY[language];
  const totalCount = records.length;
  const correctCount = records.filter((r) => r.isCorrect).length;
  const wrongCount = totalCount - correctCount;
  const accuracy = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

  const [filter, setFilter] = useState<'all' | 'wrong'>('all');
  const [expandedIds, setExpandedIds] = useState<Record<number, boolean>>(() => {
    const initial: Record<number, boolean> = {};
    records.forEach((rec) => {
      if (!rec.isCorrect) {
        initial[rec.question.id] = true;
      }
    });
    return initial;
  });

  const filteredRecords =
    filter === 'wrong' ? records.filter((r) => !r.isCorrect) : records;

  const toggleExpand = (id: number) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const getSummaryMessage = () => {
    if (correctCount === totalCount) {
      return t.summaryAllCorrect;
    }
    if (correctCount >= Math.ceil(totalCount * 0.7)) {
      return t.summaryGood;
    }
    return t.summaryKeepGoing;
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <span className="text-sm sm:text-base font-bold text-slate-900 whitespace-nowrap truncate">
            {t.appTitle}
          </span>
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs sm:text-sm text-slate-500 whitespace-nowrap">
              {t.resultsHeader}
            </span>
            <LanguageToggle language={language} onChange={onLanguageChange} />
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-6 sm:px-6 sm:py-8 space-y-6">
        {/* Score Summary Card */}
        <section
          aria-label={t.resultsScoreAria}
          className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6"
        >
          <div className="space-y-2">
            <p className="text-xs sm:text-sm font-semibold text-blue-600">
              {t.resultsCompleted}
            </p>
            <div className="flex items-baseline gap-3">
              <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tabular-nums">
                {correctCount} / {totalCount}
              </h1>
              <span className="text-sm sm:text-base font-semibold text-slate-500 tabular-nums">
                {t.accuracyLabel(accuracy)}
              </span>
            </div>
            <p className="text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed">
              {getSummaryMessage()}
            </p>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={onRestart}
              className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white font-semibold text-base inline-flex items-center justify-center gap-2 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{t.restartButton}</span>
            </button>
          </div>
        </section>

        {/* Question-by-Question Review */}
        <section aria-label={t.reviewAria} className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900">{t.reviewTitle}</h2>
              <p className="text-xs sm:text-sm text-slate-500">
                {t.reviewSubtitle}
              </p>
            </div>

            {wrongCount > 0 && (
              <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start">
                <button
                  type="button"
                  onClick={() => setFilter('all')}
                  className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filter === 'all'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t.filterAll} <span className="tabular-nums">{totalCount}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFilter('wrong')}
                  className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filter === 'wrong'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t.filterWrong} <span className="tabular-nums">{wrongCount}</span>
                </button>
              </div>
            )}
          </div>

          <div className="space-y-3">
            {filteredRecords.map((record) => {
              const { question, selectedOption, isCorrect } = record;
              const isExpanded = Boolean(expandedIds[question.id]);
              const questionIdx = records.findIndex(
                (r) => r.question.id === question.id,
              );
              const parts = question.dialogueB.split('__');
              const hasMultiple = question.answers.length > 1;
              const meaningsMap =
                language === 'en' ? question.meaningsEn : question.meanings;
              const multiNote =
                language === 'en'
                  ? question.multiAnswerNoteEn
                  : question.multiAnswerNote;

              return (
                <article
                  key={question.id}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleExpand(question.id)}
                    aria-expanded={isExpanded}
                    className="w-full min-h-[60px] p-4 sm:p-5 text-left flex items-start justify-between gap-4 hover:bg-slate-50/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600 cursor-pointer"
                  >
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                        <span className="font-bold text-slate-700 tabular-nums">
                          {t.questionLabel(questionIdx + 1)}
                        </span>
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 font-semibold ${
                            isCorrect ? 'text-emerald-700' : 'text-rose-700'
                          }`}
                        >
                          {isCorrect ? (
                            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          ) : (
                            <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                          <span>{isCorrect ? t.correctTag : t.wrongTag}</span>
                        </span>
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>
                        <span className="text-slate-600">
                          {t.myPickSummary}{' '}
                          <strong lang="ko" className="text-slate-900">
                            {selectedOption}
                          </strong>
                          {!isCorrect && (
                            <>
                              {' '}
                              / {t.correctSummary}{' '}
                              <strong lang="ko" className="text-emerald-700">
                                {question.answers.join(', ')}
                              </strong>
                            </>
                          )}
                        </span>
                      </div>

                      <p
                        lang="ko"
                        className="text-sm sm:text-base font-semibold text-slate-900 leading-snug"
                      >
                        {parts[0]}
                        <span
                          className={
                            isCorrect ? 'text-emerald-700' : 'text-rose-700'
                          }
                        >
                          [{selectedOption}]
                        </span>
                        {parts[1] ?? ''}
                      </p>
                    </div>

                    <div className="shrink-0 mt-1 text-slate-400">
                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5" />
                      ) : (
                        <ChevronDown className="w-5 h-5" />
                      )}
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="px-4 pb-5 pt-3 sm:px-5 border-t border-slate-100 space-y-4 bg-slate-50/40">
                      {/* Full Dialogue + Listen */}
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                        <div className="space-y-2 text-sm">
                          <div>
                            <p lang="ko" className="text-slate-600">
                              <span className="font-bold text-slate-800 mr-1.5">
                                A:
                              </span>
                              {question.dialogueA}
                            </p>
                            {language === 'en' && (
                              <p className="text-xs text-slate-500 mt-0.5 pl-5">
                                {question.dialogueAEn}
                              </p>
                            )}
                          </div>
                          <div>
                            <p lang="ko" className="text-slate-800">
                              <span className="font-bold text-blue-700 mr-1.5">
                                B:
                              </span>
                              {parts[0]}
                              <strong className="text-emerald-700">
                                {question.answers.join(' / ')}
                              </strong>
                              {parts[1] ?? ''}
                            </p>
                            {language === 'en' && (
                              <p className="text-xs text-slate-500 mt-0.5 pl-5">
                                {question.dialogueBEn}
                              </p>
                            )}
                          </div>
                        </div>

                        <DialogueAudioButton
                          lineA={question.dialogueA}
                          lineB={`${parts[0]}${isCorrect ? selectedOption : question.answers[0]}${parts[1] ?? ''}`}
                          language={language}
                        />
                      </div>

                      {/* Side-by-side Meaning Comparison */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div
                          className={`rounded-xl border bg-white p-3.5 ${
                            isCorrect ? 'border-emerald-200' : 'border-rose-200'
                          }`}
                        >
                          <p className="text-xs font-semibold text-slate-500 mb-1">
                            {t.myChoiceHeading} (
                            <span lang="ko">{selectedOption}</span>)
                          </p>
                          <p className="text-sm text-slate-800 leading-relaxed">
                            {meaningsMap[selectedOption]}
                          </p>
                        </div>

                        <div className="rounded-xl border border-emerald-200 bg-white p-3.5">
                          <p className="text-xs font-semibold text-slate-500 mb-1">
                            {hasMultiple
                              ? t.correctParticlesHeading
                              : t.correctParticleHeading}{' '}
                            (<span lang="ko">{question.answers.join(', ')}</span>)
                          </p>
                          <ul className="space-y-1.5">
                            {question.answers.map((ans) => (
                              <li
                                key={ans}
                                className="text-sm text-slate-800 leading-relaxed"
                              >
                                <strong lang="ko" className="text-slate-900 mr-1">
                                  {ans}:
                                </strong>
                                {meaningsMap[ans]}
                              </li>
                            ))}
                          </ul>
                          {hasMultiple && multiNote && (
                            <p className="mt-2 pt-2 border-t border-slate-100 text-xs text-slate-600 leading-relaxed">
                              {multiNote}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
