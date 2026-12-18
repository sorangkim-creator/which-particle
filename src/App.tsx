import { useState } from 'react';
import { QUESTIONS } from './data/questions';
import { Language } from './i18n';
import { IntroView } from './components/IntroView';
import { QuizView } from './components/QuizView';
import { AnswerRecord, ResultView } from './components/ResultView';

type ScreenState = 'intro' | 'quiz' | 'result';

export default function App() {
  const [screen, setScreen] = useState<ScreenState>('intro');
  const [language, setLanguage] = useState<Language>('ko');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [records, setRecords] = useState<AnswerRecord[]>([]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStart = () => {
    setScreen('quiz');
    setCurrentIndex(0);
    setSelectedOption(null);
    setRecords([]);
    scrollToTop();
  };

  const handleSelectOption = (option: string) => {
    if (selectedOption !== null) return;
    const currentQuestion = QUESTIONS[currentIndex];
    const isCorrect = currentQuestion.answers.includes(option);

    setSelectedOption(option);
    setRecords((prev) => [
      ...prev,
      {
        question: currentQuestion,
        selectedOption: option,
        isCorrect,
      },
    ]);
  };

  const handleNext = () => {
    if (currentIndex < QUESTIONS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      scrollToTop();
    } else {
      setScreen('result');
      scrollToTop();
    }
  };

  const handleRestart = () => {
    setScreen('intro');
    setCurrentIndex(0);
    setSelectedOption(null);
    setRecords([]);
    scrollToTop();
  };

  if (screen === 'intro') {
    return (
      <IntroView
        totalQuestions={QUESTIONS.length}
        language={language}
        onLanguageChange={setLanguage}
        onStart={handleStart}
      />
    );
  }

  if (screen === 'quiz') {
    const currentQuestion = QUESTIONS[currentIndex];
    return (
      <QuizView
        question={currentQuestion}
        currentIndex={currentIndex}
        totalQuestions={QUESTIONS.length}
        selectedOption={selectedOption}
        language={language}
        onLanguageChange={setLanguage}
        onSelectOption={handleSelectOption}
        onNext={handleNext}
      />
    );
  }

  return (
    <ResultView
      records={records}
      language={language}
      onLanguageChange={setLanguage}
      onRestart={handleRestart}
    />
  );
}
