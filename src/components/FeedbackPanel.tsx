import { useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronUp, XCircle } from 'lucide-react';
import { ParticleQuestion } from '../data/questions';
import { Language, UI_COPY } from '../i18n';

interface FeedbackPanelProps {
  question: ParticleQuestion;
  selectedOption: string;
  language: Language;
}

export function FeedbackPanel({
  question,
  selectedOption,
  language,
}: FeedbackPanelProps) {
  const [showOtherOptions, setShowOtherOptions] = useState(false);

  const t = UI_COPY[language];
  const meaningsMap = language === 'en' ? question.meaningsEn : question.meanings;
  const multiNote =
    language === 'en' ? question.multiAnswerNoteEn : question.multiAnswerNote;

  const isCorrect = question.answers.includes(selectedOption);
  const hasMultipleAnswers = question.answers.length > 1;
  const otherOptions = question.options.filter(
    (opt) => opt !== selectedOption && !question.answers.includes(opt),
  );

  return (
    <div className="space-y-4 transition-opacity duration-200">
      {/* Result Status Banner */}
      <div
        role="status"
        aria-live="polite"
        className={`flex items-start gap-3 rounded-xl border p-4 ${
          isCorrect
            ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
            : 'bg-rose-50 border-rose-200 text-rose-950'
        }`}
      >
        {isCorrect ? (
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
        ) : (
          <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
        )}
        <div className="space-y-0.5">
          <p className="text-sm sm:text-base font-bold">
            {isCorrect ? t.bannerCorrectTitle : t.bannerWrongTitle}
          </p>
          <p className="text-xs sm:text-sm text-slate-700">
            {hasMultipleAnswers
              ? t.bannerMultipleSub(question.answers)
              : isCorrect
                ? t.bannerSingleCorrectSub(selectedOption)
                : t.bannerWrongSub(selectedOption, question.answers[0])}
          </p>
        </div>
      </div>

      {/* Side-by-Side Comparison: Selected vs Correct */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Left: User Selection Meaning */}
        <div
          className={`rounded-xl border p-4 bg-white ${
            isCorrect ? 'border-emerald-200' : 'border-rose-200'
          }`}
        >
          <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-slate-100">
            <span className="text-xs font-semibold text-slate-500">
              {t.myChoiceHeading}
            </span>
            <span
              lang="ko"
              className={`text-sm font-bold ${
                isCorrect ? 'text-emerald-700' : 'text-rose-700'
              }`}
            >
              {selectedOption}
            </span>
          </div>
          <p className="text-sm sm:text-[15px] text-slate-800 leading-relaxed">
            {meaningsMap[selectedOption]}
          </p>
          <p
            className={`mt-2.5 text-xs font-semibold ${
              isCorrect ? 'text-emerald-700' : 'text-rose-700'
            }`}
          >
            {isCorrect ? t.fitsContext : t.clashesContext}
          </p>
        </div>

        {/* Right: Correct Answer(s) Meaning */}
        <div className="rounded-xl border border-emerald-200 bg-white p-4">
          <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-slate-100">
            <span className="text-xs font-semibold text-slate-500">
              {hasMultipleAnswers ? t.correctParticlesHeading : t.correctParticleHeading}
            </span>
            <span lang="ko" className="text-sm font-bold text-emerald-700">
              {question.answers.join(' · ')}
            </span>
          </div>

          <ul className="space-y-2.5">
            {question.answers.map((ans) => {
              const isUserPick = ans === selectedOption;
              return (
                <li key={ans} className="text-sm text-slate-800 leading-relaxed">
                  <span className="font-bold text-slate-900 mr-1.5">
                    <span lang="ko">{ans}</span>
                    {hasMultipleAnswers && isUserPick ? t.myPickInline : ''}:
                  </span>
                  <span>{meaningsMap[ans]}</span>
                </li>
              );
            })}
          </ul>

          {hasMultipleAnswers && multiNote && (
            <p className="mt-3 pt-2.5 border-t border-slate-100 text-xs text-slate-600 leading-relaxed">
              {multiNote}
            </p>
          )}
        </div>
      </div>

      {/* Expandable Remaining Options */}
      {otherOptions.length > 0 && (
        <div className="rounded-xl border border-slate-200 bg-white">
          <button
            type="button"
            onClick={() => setShowOtherOptions((prev) => !prev)}
            className="w-full min-h-[44px] px-4 py-2.5 flex items-center justify-between text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 cursor-pointer"
            aria-expanded={showOtherOptions}
          >
            <span>{t.otherOptionsToggle(otherOptions)}</span>
            {showOtherOptions ? (
              <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
            )}
          </button>

          {showOtherOptions && (
            <ul className="px-4 pb-3.5 pt-1 space-y-2 border-t border-slate-100">
              {otherOptions.map((opt) => (
                <li key={opt} className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  <span lang="ko" className="font-bold text-slate-800 mr-1.5">
                    {opt}:
                  </span>
                  <span>{meaningsMap[opt]}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
