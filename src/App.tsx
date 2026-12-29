import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Game2TabId, PageId, PersistedProgress } from './types';
import { APP_IDENTITY, MEDIA_ASSETS } from './data/curriculum';
import {
  playClickSound,
  playPopSound,
  playRemoveSound,
  playSuccessSound,
  playVictoryFanfare,
  playWrongSound,
} from './utils/sound';
import { ConfettiBurst } from './components/Illustrations';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { InstructionsPage } from './components/InstructionsPage';
import { LearnPage } from './components/LearnPage';
import { GameOnePage } from './components/GameOnePage';
import { GameTwoPage } from './components/GameTwoPage';
import { QuizPage } from './components/QuizPage';
import { ResultPage } from './components/ResultPage';

const STORAGE_KEY = 'petualangan_angka_ceria_v1';

const INITIAL_PROGRESS: PersistedProgress = {
  studentName: '',
  soundEnabled: true,
  visitedLearnModules: [1],
  game1CompletedLevels: [],
  game1Stars: 0,
  game2OrderCompleted: [],
  game2BeforeAfterAnswers: {},
  game2MissingAnswers: {},
  quizAnswers: {},
  quizCurrentIndex: 0,
  quizSubmitted: false,
};

function loadProgress(): PersistedProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<PersistedProgress>;
    return {
      ...INITIAL_PROGRESS,
      ...parsed,
    };
  } catch {
    return INITIAL_PROGRESS;
  }
}

export default function App() {
  const [page, setPage] = useState<PageId>('home');
  const [progress, setProgress] = useState<PersistedProgress>(loadProgress);
  const [confettiActive, setConfettiActive] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const triggerConfetti = useCallback(() => {
    setConfettiActive(true);
    window.setTimeout(() => {
      setConfettiActive(false);
    }, 2200);
  }, []);

  const navigate = useCallback(
    (target: PageId) => {
      playClickSound(progress.soundEnabled);
      setPage(target);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [progress.soundEnabled]
  );

  const totalStars = useMemo(() => {
    const g1 = progress.game1CompletedLevels.length * 3;
    const g2a = progress.game2OrderCompleted.length * 2;
    const g2b = Object.values(progress.game2BeforeAfterAnswers).filter((a) => a.correct).length;
    const g2c = Object.values(progress.game2MissingAnswers).filter((a) => a.correct).length;
    return g1 + g2a + g2b + g2c;
  }, [
    progress.game1CompletedLevels,
    progress.game2OrderCompleted,
    progress.game2BeforeAfterAnswers,
    progress.game2MissingAnswers,
  ]);

  const hasSavedProgress = useMemo(() => {
    return (
      Boolean(progress.studentName) &&
      (progress.game1CompletedLevels.length > 0 ||
        progress.game2OrderCompleted.length > 0 ||
        Object.keys(progress.game2BeforeAfterAnswers).length > 0 ||
        Object.keys(progress.game2MissingAnswers).length > 0 ||
        Object.keys(progress.quizAnswers).length > 0)
    );
  }, [progress]);

  const handleStartAdventure = (name: string) => {
    playSuccessSound(progress.soundEnabled);
    setProgress((prev) => ({ ...prev, studentName: name }));
    setPage('instructions');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResume = () => {
    playClickSound(progress.soundEnabled);
    if (progress.quizSubmitted) {
      setPage('results');
    } else if (Object.keys(progress.quizAnswers).length > 0) {
      setPage('quiz');
    } else if (
      progress.game2OrderCompleted.length > 0 ||
      Object.keys(progress.game2BeforeAfterAnswers).length > 0 ||
      Object.keys(progress.game2MissingAnswers).length > 0
    ) {
      setPage('game2');
    } else if (progress.game1CompletedLevels.length > 0) {
      setPage('game1');
    } else {
      setPage('learn');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetAll = () => {
    playRemoveSound(progress.soundEnabled);
    setProgress({ ...INITIAL_PROGRESS, soundEnabled: progress.soundEnabled });
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const handleVisitLearnModule = (moduleId: number) => {
    setProgress((prev) =>
      prev.visitedLearnModules.includes(moduleId)
        ? prev
        : { ...prev, visitedLearnModules: [...prev.visitedLearnModules, moduleId] }
    );
  };

  const handleCompleteGame1Level = (level: number) => {
    setProgress((prev) =>
      prev.game1CompletedLevels.includes(level)
        ? prev
        : {
            ...prev,
            game1CompletedLevels: [...prev.game1CompletedLevels, level],
            game1Stars: (prev.game1CompletedLevels.length + 1) * 3,
          }
    );
  };

  const handleCompleteGame2Order = (idx: number) => {
    setProgress((prev) =>
      prev.game2OrderCompleted.includes(idx)
        ? prev
        : { ...prev, game2OrderCompleted: [...prev.game2OrderCompleted, idx] }
    );
  };

  const handleAnswerBeforeAfter = (id: string, selected: number, correct: boolean) => {
    setProgress((prev) => ({
      ...prev,
      game2BeforeAfterAnswers: {
        ...prev.game2BeforeAfterAnswers,
        [id]: { selected, correct },
      },
    }));
  };

  const handleAnswerMissing = (id: string, selected: number, correct: boolean) => {
    setProgress((prev) => ({
      ...prev,
      game2MissingAnswers: {
        ...prev.game2MissingAnswers,
        [id]: { selected, correct },
      },
    }));
  };

  const handleResetSubgame = (tab: Game2TabId) => {
    setProgress((prev) => {
      if (tab === 'terbesar') return { ...prev, game2OrderCompleted: [] };
      if (tab === 'sebelum_sesudah') return { ...prev, game2BeforeAfterAnswers: {} };
      return { ...prev, game2MissingAnswers: {} };
    });
  };

  const handleSelectQuizAnswer = (questionId: number, optionId: string) => {
    setProgress((prev) => ({
      ...prev,
      quizAnswers: { ...prev.quizAnswers, [questionId]: optionId },
    }));
  };

  const handleSubmitQuiz = () => {
    playVictoryFanfare(progress.soundEnabled);
    triggerConfetti();
    setProgress((prev) => ({ ...prev, quizSubmitted: true }));
    setPage('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetryQuiz = () => {
    playClickSound(progress.soundEnabled);
    setProgress((prev) => ({
      ...prev,
      quizAnswers: {},
      quizCurrentIndex: 0,
      quizSubmitted: false,
    }));
    setPage('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      {/* Sunny playground park backdrop */}
      <div
        className="fixed inset-0 -z-10 bg-gradient-to-b from-sky-200 via-sky-100 to-emerald-100 bg-cover bg-bottom bg-no-repeat"
        style={{ backgroundImage: `url(${MEDIA_ASSETS.parkBg})` }}
        aria-hidden="true"
      />
      <div
        className="fixed inset-0 -z-10 bg-white/25 backdrop-blur-[1px]"
        aria-hidden="true"
      />

      <ConfettiBurst active={confettiActive} />

      <Header
        currentPage={page}
        studentName={progress.studentName}
        soundEnabled={progress.soundEnabled}
        totalStars={totalStars}
        onNavigate={navigate}
        onToggleSound={() =>
          setProgress((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))
        }
      />

      <main className="flex-1 flex flex-col justify-center pb-8">
        {page === 'home' && (
          <HomePage
            studentName={progress.studentName}
            hasSavedProgress={hasSavedProgress}
            onStartAdventure={handleStartAdventure}
            onResume={handleResume}
            onResetAll={handleResetAll}
          />
        )}

        {page === 'instructions' && (
          <InstructionsPage
            studentName={progress.studentName}
            onBack={() => navigate('home')}
            onStartLearn={() => navigate('learn')}
          />
        )}

        {page === 'learn' && (
          <LearnPage
            visitedModules={progress.visitedLearnModules}
            onVisitModule={handleVisitLearnModule}
            onPlayClick={() => playClickSound(progress.soundEnabled)}
            onBack={() => navigate('instructions')}
            onGoToGame1={() => navigate('game1')}
          />
        )}

        {page === 'game1' && (
          <GameOnePage
            completedLevels={progress.game1CompletedLevels}
            onCompleteLevel={handleCompleteGame1Level}
            onPlayPop={(i) => playPopSound(progress.soundEnabled, i)}
            onPlayRemove={() => playRemoveSound(progress.soundEnabled)}
            onPlayClick={() => playClickSound(progress.soundEnabled)}
            onPlaySuccess={() => playSuccessSound(progress.soundEnabled)}
            onPlayWrong={() => playWrongSound(progress.soundEnabled)}
            onTriggerConfetti={triggerConfetti}
            onBack={() => navigate('learn')}
            onGoToGame2={() => navigate('game2')}
          />
        )}

        {page === 'game2' && (
          <GameTwoPage
            orderCompleted={progress.game2OrderCompleted}
            beforeAfterAnswers={progress.game2BeforeAfterAnswers}
            missingAnswers={progress.game2MissingAnswers}
            onCompleteOrder={handleCompleteGame2Order}
            onAnswerBeforeAfter={handleAnswerBeforeAfter}
            onAnswerMissing={handleAnswerMissing}
            onResetSubgame={handleResetSubgame}
            onPlayPop={(i) => playPopSound(progress.soundEnabled, i)}
            onPlayClick={() => playClickSound(progress.soundEnabled)}
            onPlayRemove={() => playRemoveSound(progress.soundEnabled)}
            onPlaySuccess={() => playSuccessSound(progress.soundEnabled)}
            onPlayWrong={() => playWrongSound(progress.soundEnabled)}
            onTriggerConfetti={triggerConfetti}
            onBack={() => navigate('game1')}
            onGoToQuiz={() => navigate('quiz')}
          />
        )}

        {page === 'quiz' && (
          <QuizPage
            answers={progress.quizAnswers}
            currentIndex={progress.quizCurrentIndex}
            quizSubmitted={progress.quizSubmitted}
            onChangeIndex={(idx) =>
              setProgress((prev) => ({ ...prev, quizCurrentIndex: idx }))
            }
            onSelectAnswer={handleSelectQuizAnswer}
            onSubmitQuiz={handleSubmitQuiz}
            onViewResults={() => navigate('results')}
            onPlayClick={() => playClickSound(progress.soundEnabled)}
            onBack={() => navigate('game2')}
          />
        )}

        {page === 'results' && (
          <ResultPage
            studentName={progress.studentName}
            quizAnswers={progress.quizAnswers}
            quizSubmitted={progress.quizSubmitted}
            onRetryQuiz={handleRetryQuiz}
            onGoToQuiz={() => navigate('quiz')}
            onGoHome={() => navigate('home')}
          />
        )}
      </main>

      <footer className="py-4 px-4 text-center text-xs sm:text-sm font-bold text-slate-700/80 bg-white/60 backdrop-blur-sm border-t border-sky-200/60">
        {APP_IDENTITY.title} · {APP_IDENTITY.school} · {APP_IDENTITY.subject} {APP_IDENTITY.grade} ({APP_IDENTITY.year})
      </footer>
    </div>
  );
}
