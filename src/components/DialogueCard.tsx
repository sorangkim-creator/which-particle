import { ParticleQuestion } from '../data/questions';
import { Language, UI_COPY } from '../i18n';
import { DialogueAudioButton } from './DialogueAudioButton';

interface DialogueCardProps {
  question: ParticleQuestion;
  questionNumber: number;
  selectedOption: string | null;
  language: Language;
}

export function DialogueCard({
  question,
  questionNumber,
  selectedOption,
  language,
}: DialogueCardProps) {
  const t = UI_COPY[language];
  const parts = question.dialogueB.split('__');
  const hasAnswered = selectedOption !== null;
  const isCorrect = hasAnswered && question.answers.includes(selectedOption);

  const spokenParticle = isCorrect ? selectedOption : question.answers[0];
  const completedLineB = `${parts[0]}${spokenParticle}${parts[1] ?? ''}`;

  const blankClasses = !hasAnswered
    ? 'inline-flex items-center justify-center min-w-[3rem] px-2.5 py-0.5 mx-0.5 rounded-lg border border-dashed border-blue-500 bg-white text-blue-600 font-bold'
    : isCorrect
      ? 'inline-flex items-center justify-center min-w-[2.25rem] px-2 py-0.5 mx-0.5 rounded-lg border border-emerald-300 bg-emerald-100 text-emerald-900 font-bold'
      : 'inline-flex items-center justify-center min-w-[2.25rem] px-2 py-0.5 mx-0.5 rounded-lg border border-rose-300 bg-rose-100 text-rose-900 font-bold';

  return (
    <section
      aria-label={t.dialogueSectionAria(questionNumber)}
      className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6"
    >
      <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-100 text-xs text-slate-500">
        <span className="font-semibold text-slate-700">{t.dialogueCardTitle}</span>
        <span className="tabular-nums">{t.questionLabel(questionNumber)}</span>
      </div>

      <div className="space-y-4">
        {/* Speaker A */}
        <div className="flex items-start gap-3">
          <div
            aria-hidden="true"
            className="w-8 h-8 rounded-xl bg-slate-200 text-slate-700 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5"
          >
            A
          </div>
          <div className="max-w-[85%]">
            <p className="text-xs text-slate-500 mb-1">{t.speakerA}</p>
            <div
              lang="ko"
              className="bg-slate-100 text-slate-800 rounded-2xl rounded-tl-sm px-4 py-3 text-[15px] sm:text-base leading-relaxed"
            >
              {question.dialogueA}
            </div>
            {language === 'en' && (
              <p className="text-xs text-slate-500 mt-1.5 pl-1 leading-relaxed">
                {question.dialogueAEn}
              </p>
            )}
          </div>
        </div>

        {/* Speaker B */}
        <div className="flex items-start justify-end gap-3">
          <div className="max-w-[85%] flex flex-col items-end">
            <p className="text-xs text-slate-500 mb-1">{t.speakerB}</p>
            <div
              lang="ko"
              className="bg-blue-50 border border-blue-200/80 text-slate-900 rounded-2xl rounded-tr-sm px-4 py-3 text-[15px] sm:text-base leading-relaxed"
            >
              <span>{parts[0]}</span>
              <span className={blankClasses}>
                {hasAnswered ? selectedOption : '__'}
              </span>
              <span>{parts[1] ?? ''}</span>
            </div>
            {language === 'en' && (
              <p className="text-xs text-slate-500 mt-1.5 pr-1 text-right leading-relaxed">
                {question.dialogueBEn}
              </p>
            )}
          </div>
          <div
            aria-hidden="true"
            className="w-8 h-8 rounded-xl bg-blue-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5"
          >
            B
          </div>
        </div>
      </div>

      {hasAnswered && (
        <div className="mt-5 pt-4 border-t border-slate-100 space-y-3">
          {!isCorrect && (
            <p className="text-sm text-slate-600">
              <span className="font-semibold text-slate-800">
                {t.naturalSentenceLabel}{' '}
              </span>
              <span lang="ko">
                {parts[0]}
                <strong className="text-emerald-700 font-bold">
                  {question.answers.join(' / ')}
                </strong>
                {parts[1] ?? ''}
              </span>
            </p>
          )}
          <DialogueAudioButton
            lineA={question.dialogueA}
            lineB={completedLineB}
            language={language}
          />
        </div>
      )}
    </section>
  );
}
