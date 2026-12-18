import { useCallback, useEffect, useRef, useState } from 'react';
import { Square, Volume2 } from 'lucide-react';
import { Language, UI_COPY } from '../i18n';

interface DialogueAudioButtonProps {
  lineA: string;
  lineB: string;
  language: Language;
}

type AudioStatus = 'idle' | 'playing' | 'error';

function getKoreanVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return [];
  }
  return window.speechSynthesis
    .getVoices()
    .filter((voice) => voice.lang.toLowerCase().replace('_', '-').startsWith('ko'));
}

function waitForKoreanVoices(): Promise<SpeechSynthesisVoice[]> {
  return new Promise((resolve) => {
    const immediate = getKoreanVoices();
    if (immediate.length > 0 || window.speechSynthesis.getVoices().length > 0) {
      resolve(immediate);
      return;
    }

    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      window.speechSynthesis.removeEventListener('voiceschanged', onVoicesChanged);
      window.clearTimeout(timer);
      resolve(getKoreanVoices());
    };

    const onVoicesChanged = () => finish();
    window.speechSynthesis.addEventListener('voiceschanged', onVoicesChanged);
    const timer = window.setTimeout(finish, 300);
  });
}

export function DialogueAudioButton({
  lineA,
  lineB,
  language,
}: DialogueAudioButtonProps) {
  const [status, setStatus] = useState<AudioStatus>('idle');
  const sessionRef = useRef(0);
  const pauseTimerRef = useRef<number | null>(null);
  const utterancesRef = useRef<SpeechSynthesisUtterance[]>([]);

  const t = UI_COPY[language];

  const stopSpeech = useCallback(() => {
    sessionRef.current += 1;
    if (pauseTimerRef.current !== null) {
      window.clearTimeout(pauseTimerRef.current);
      pauseTimerRef.current = null;
    }
    utterancesRef.current = [];
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
    }
    stopSpeech();
    setStatus('idle');

    return () => {
      stopSpeech();
    };
  }, [lineA, lineB, stopSpeech]);

  const handleTogglePlay = async () => {
    if (status === 'playing') {
      stopSpeech();
      setStatus('idle');
      return;
    }

    if (
      typeof window === 'undefined' ||
      !('speechSynthesis' in window) ||
      typeof SpeechSynthesisUtterance === 'undefined'
    ) {
      setStatus('error');
      return;
    }

    const currentSession = sessionRef.current + 1;
    sessionRef.current = currentSession;

    const koreanVoices = await waitForKoreanVoices();
    if (sessionRef.current !== currentSession) {
      return;
    }

    if (koreanVoices.length === 0) {
      setStatus('error');
      return;
    }

    window.speechSynthesis.cancel();

    const voiceA = koreanVoices[0];
    const hasSecondVoice = koreanVoices.length >= 2;
    const voiceB = hasSecondVoice ? koreanVoices[1] : koreanVoices[0];

    const utteranceA = new SpeechSynthesisUtterance(lineA);
    utteranceA.lang = 'ko-KR';
    utteranceA.voice = voiceA;
    utteranceA.rate = 0.95;
    utteranceA.pitch = 1.0;

    const utteranceB = new SpeechSynthesisUtterance(lineB);
    utteranceB.lang = 'ko-KR';
    utteranceB.voice = voiceB;
    utteranceB.rate = 0.95;
    utteranceB.pitch = hasSecondVoice ? 1.0 : 1.08;

    utterancesRef.current = [utteranceA, utteranceB];

    const handleError = (event: SpeechSynthesisErrorEvent) => {
      if (sessionRef.current !== currentSession) return;
      if (event.error === 'interrupted' || event.error === 'canceled') return;
      stopSpeech();
      setStatus('error');
    };

    utteranceA.onerror = handleError;
    utteranceB.onerror = handleError;

    utteranceA.onend = () => {
      if (sessionRef.current !== currentSession) return;
      pauseTimerRef.current = window.setTimeout(() => {
        if (sessionRef.current !== currentSession) return;
        window.speechSynthesis.speak(utteranceB);
      }, 250);
    };

    utteranceB.onend = () => {
      if (sessionRef.current !== currentSession) return;
      utterancesRef.current = [];
      setStatus('idle');
    };

    setStatus('playing');
    window.speechSynthesis.speak(utteranceA);
  };

  const isPlaying = status === 'playing';

  return (
    <div className="space-y-1.5">
      <button
        type="button"
        onClick={handleTogglePlay}
        aria-label={isPlaying ? t.audioStopAria : t.audioPlayAria}
        className={`min-h-[44px] px-4 py-2 rounded-xl border text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer ${
          isPlaying
            ? 'bg-blue-600 border-blue-600 text-white hover:bg-blue-700'
            : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100 hover:border-slate-300'
        }`}
      >
        {isPlaying ? (
          <>
            <Square className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
            <span>{t.audioStop}</span>
          </>
        ) : (
          <>
            <Volume2 className="w-4 h-4 text-blue-600" aria-hidden="true" />
            <span>{t.audioPlay}</span>
          </>
        )}
      </button>

      {status === 'error' && (
        <p role="alert" className="text-xs text-rose-700">
          {t.audioUnsupported}
        </p>
      )}
    </div>
  );
}
