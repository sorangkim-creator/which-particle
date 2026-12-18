import { ArrowRight, Check, X } from 'lucide-react';
import { ParticleQuestion } from '../data/questions';
import { Language, UI_COPY } from '../i18n';
import { DialogueCard } from './DialogueCard';
import { FeedbackPanel } from './FeedbackPanel';
import { LanguageToggle } from './LanguageToggle';

interface QuizViewProps {
  question: ParticleQuestion;
  currentIndex: number;
  totalQuestions: number;
  selectedOption: string | null;
  language: Language;
  onLanguageChange: (language: Language) => void;
  onSelectOption: (option: string) => void;
  onNext: () => void;
}

export function QuizView({
  question,
  currentIndex,
  totalQuestions,
  selectedOption,
  language,
  onLanguageChange,
  onSelectOption,
  onNext,
}: QuizViewProps) {
  const t = UI_COPY[language];
  const hasAnswered = selectedOption !== null;
  const isLastQuestion = currentIndex === totalQuestions - 1;
  const progressPercent = Math.round(((currentIndex + 1) / totalQuestions) * 100);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Compact Top Bar */}
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <span className="text-sm sm:text-base font-bold text-slate-900 whitespace-nowrap truncate">
            {t.appTitle}
          </span>
          <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-500 whitespace-nowrap shrink-0">
            <span className="tabular-nums font-semibold text-slate-800">
              {currentIndex + 1} / {totalQuestions}
            </span>
            <LanguageToggle language={language} onChange={onLanguageChange} />
          </div>
        </div>
        {/* Progress Bar */}
        <div className="h-1 w-full bg-slate-100">
          <div
            className="h-full bg-blue-600 transition-all duration-200"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </header>

      {/* Main Quiz Workspace */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-6 sm:px-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Messenger Dialogue Card */}
          <div className="lg:col-span-5 space-y-3">
            <DialogueCard
              question={question}
              questionNumber={currentIndex + 1}
              selectedOption={selectedOption}
              language={language}
            />
            <p className="text-xs sm:text-sm text-slate-500 px-1">
              {hasAnswered ? t.hintAfterAnswer : t.hintBeforeAnswer}
            </p>
          </div>

          {/* Right Column: 4 Options + Feedback + Next CTA */}
          <div className="lg:col-span-7 space-y-5">
            <section
              aria-label={t.optionsSectionAria}
              className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4"
            >
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="font-semibold text-slate-700">
                  {t.optionsTitle}
                </span>
                <span>{hasAnswered ? t.optionsDone : t.optionsPrompt}</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {question.options.map((option) => {
                  const isSelected = selectedOption === option;
                  const isCorrectOption = question.answers.includes(option);

                  let buttonStyle =
                    'bg-white border-slate-200 text-slate-900 hover:border-blue-400 hover:bg-blue-50/40 cursor-pointer';
                  let statusText: string | null = null;

                  if (hasAnswered) {
                    if (isSelected && isCorrectOption) {
                      buttonStyle =
                        'bg-emerald-50 border-emerald-500 text-emerald-950 cursor-default';
                      statusText = t.statusMyPickCorrect;
                    } else if (isSelected && !isCorrectOption) {
                      buttonStyle =
                        'bg-rose-50 border-rose-400 text-rose-950 cursor-default';
                      statusText = t.statusMyPick;
                    } else if (!isSelected && isCorrectOption) {
                      buttonStyle =
                        'bg-emerald-50/50 border-emerald-300 text-emerald-900 cursor-default';
                      statusText = t.statusCorrect;
                    } else {
                      buttonStyle =
                        'bg-slate-50 border-slate-200 text-slate-400 opacity-70 cursor-default';
                    }
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={hasAnswered}
                      onClick={() => onSelectOption(option)}
                      className={`min-h-[56px] px-4 py-3 rounded-xl border text-left transition-all duration-150 active:scale-[0.98] disabled:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 flex items-center justify-between gap-2 ${buttonStyle}`}
                    >
                      <div className="min-w-0">
                        <span
                          lang="ko"
                          className="text-lg sm:text-xl font-bold block leading-snug"
                        >
                          {option}
                        </span>
                        {statusText && (
                          <span className="text-[11px] font-semibold block mt-0.5 whitespace-nowrap">
                            {statusText}
                          </span>
                        )}
                      </div>

                      {hasAnswered && isCorrectOption && (
                        <Check
                          className="w-5 h-5 text-emerald-600 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      {hasAnswered && isSelected && !isCorrectOption && (
                        <X
                          className="w-5 h-5 text-rose-600 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Immediate Feedback & Comparison */}
            {hasAnswered && selectedOption && (
              <div className="space-y-4">
                <FeedbackPanel
                  question={question}
                  selectedOption={selectedOption}
                  language={language}
                />

                <div className="flex justify-end pt-1">
                  <button
                    type="button"
                    onClick={onNext}
                    className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white font-semibold text-base inline-flex items-center justify-center gap-2 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>{isLastQuestion ? t.seeResults : t.nextQuestion}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
