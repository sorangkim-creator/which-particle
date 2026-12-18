import { ArrowRight, MessageSquareText } from 'lucide-react';
import { Language, UI_COPY } from '../i18n';
import { LanguageToggle } from './LanguageToggle';

interface IntroViewProps {
  totalQuestions: number;
  language: Language;
  onLanguageChange: (language: Language) => void;
  onStart: () => void;
}

export function IntroView({
  totalQuestions,
  language,
  onLanguageChange,
  onStart,
}: IntroViewProps) {
  const t = UI_COPY[language];

  return (
    <div className="min-h-screen flex flex-col">
      <header className="w-full max-w-5xl mx-auto px-4 sm:px-6 pt-5 flex items-center justify-end">
        <LanguageToggle language={language} onChange={onLanguageChange} />
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-8 sm:px-6 lg:px-8">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Hero Title & Primary CTA */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <p className="text-xs sm:text-sm font-semibold text-blue-600 tracking-tight">
                {t.introEyebrow}
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-slate-900 tracking-tight leading-tight text-balance">
                {t.appTitle}
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                {t.introDescription}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-500">
              <span className="tabular-nums">{t.introMetaCount(totalQuestions)}</span>
              <span aria-hidden="true">·</span>
              <span>{t.introMetaFormat}</span>
              <span aria-hidden="true">·</span>
              <span>{t.introMetaNuance}</span>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onStart}
                className="w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white font-semibold text-base inline-flex items-center justify-center gap-2 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{t.startButton}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right: Clean Messenger Preview Card */}
          <div className="lg:col-span-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <MessageSquareText className="w-4 h-4 text-blue-600" />
                  <span>{t.previewTitle}</span>
                </div>
                <span className="text-xs text-slate-400">{t.previewSubtitle}</span>
              </div>

              <div className="space-y-3.5">
                <div className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="w-7 h-7 rounded-lg bg-slate-200 text-slate-700 text-xs font-bold flex items-center justify-center shrink-0"
                  >
                    A
                  </span>
                  <div>
                    <div
                      lang="ko"
                      className="bg-slate-100 text-slate-800 rounded-2xl rounded-tl-sm px-3.5 py-2.5 text-sm leading-relaxed"
                    >
                      이번 주말에 바빠?
                    </div>
                    {language === 'en' && (
                      <p className="text-xs text-slate-500 mt-1 pl-1">
                        Are you busy this weekend?
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start justify-end gap-2.5">
                  <div className="flex flex-col items-end">
                    <div
                      lang="ko"
                      className="bg-blue-50 border border-blue-200/80 text-slate-900 rounded-2xl rounded-tr-sm px-3.5 py-2.5 text-sm leading-relaxed"
                    >
                      토요일
                      <span className="inline-block px-1.5 py-0.5 mx-0.5 rounded bg-white border border-dashed border-blue-500 text-blue-600 font-bold text-xs">
                        __
                      </span>
                      바쁜데 일요일은 괜찮아.
                    </div>
                    {language === 'en' && (
                      <p className="text-xs text-slate-500 mt-1 pr-1 text-right">
                        I&apos;m busy on Saturday, but Sunday is fine.
                      </p>
                    )}
                  </div>
                  <span
                    aria-hidden="true"
                    className="w-7 h-7 rounded-lg bg-blue-600 text-white text-xs font-bold flex items-center justify-center shrink-0"
                  >
                    B
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-xs text-slate-600">
                <div className="rounded-lg bg-slate-50 border border-slate-200/80 p-3">
                  <p className="font-semibold text-slate-800 mb-1">
                    {t.previewLeftTitle}
                  </p>
                  <p>{t.previewLeftDesc}</p>
                </div>
                <div className="rounded-lg bg-emerald-50/70 border border-emerald-200/80 p-3">
                  <p className="font-semibold text-emerald-800 mb-1">
                    {t.previewRightTitle}
                  </p>
                  <p>{t.previewRightDesc}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
