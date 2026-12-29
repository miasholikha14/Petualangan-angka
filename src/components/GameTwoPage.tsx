import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  RotateCcw,
  Star,
  Undo2,
  XCircle,
} from 'lucide-react';
import {
  GAME2_BEFORE_AFTER_QUESTIONS,
  GAME2_MISSING_QUESTIONS,
  GAME2_ORDER_QUESTIONS,
  NUMBER_BLOCK_COLORS,
} from '../data/curriculum';
import { Game2ChoiceQuestion, Game2TabId } from '../types';
import { CountingIcon } from './Illustrations';

interface GameTwoPageProps {
  orderCompleted: number[];
  beforeAfterAnswers: Record<string, { selected: number; correct: boolean }>;
  missingAnswers: Record<string, { selected: number; correct: boolean }>;
  onCompleteOrder: (idx: number) => void;
  onAnswerBeforeAfter: (id: string, selected: number, correct: boolean) => void;
  onAnswerMissing: (id: string, selected: number, correct: boolean) => void;
  onResetSubgame: (tab: Game2TabId) => void;
  onPlayPop: (index: number) => void;
  onPlayClick: () => void;
  onPlayRemove: () => void;
  onPlaySuccess: () => void;
  onPlayWrong: () => void;
  onTriggerConfetti: () => void;
  onBack: () => void;
  onGoToQuiz: () => void;
}

export function GameTwoPage({
  orderCompleted,
  beforeAfterAnswers,
  missingAnswers,
  onCompleteOrder,
  onAnswerBeforeAfter,
  onAnswerMissing,
  onResetSubgame,
  onPlayPop,
  onPlayClick,
  onPlayRemove,
  onPlaySuccess,
  onPlayWrong,
  onTriggerConfetti,
  onBack,
  onGoToQuiz,
}: GameTwoPageProps) {
  const [tab, setTab] = useState<Game2TabId>('terbesar');

  // Game A local state
  const [ordIdx, setOrdIdx] = useState(0);
  const [ordSelected, setOrdSelected] = useState<number[]>([]);
  const [ordFeedback, setOrdFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');

  // Game B & C local index
  const [baIdx, setBaIdx] = useState(0);
  const [misIdx, setMisIdx] = useState(0);

  const ordQ = GAME2_ORDER_QUESTIONS[ordIdx];
  const baCorrectCount = Object.values(beforeAfterAnswers).filter((a) => a.correct).length;
  const misCorrectCount = Object.values(missingAnswers).filter((a) => a.correct).length;

  const totalDone =
    orderCompleted.length +
    Object.keys(beforeAfterAnswers).length +
    Object.keys(missingAnswers).length;

  const handlePickOrder = (num: number) => {
    if (ordSelected.includes(num) || ordFeedback === 'correct') return;
    onPlayPop(ordSelected.length);
    setOrdSelected((prev) => [...prev, num]);
    setOrdFeedback('idle');
  };

  const handleCheckOrder = () => {
    if (ordSelected.length !== ordQ.answer.length) return;
    const isRight = ordSelected.every((val, i) => val === ordQ.answer[i]);
    if (isRight) {
      setOrdFeedback('correct');
      onPlaySuccess();
      onTriggerConfetti();
      onCompleteOrder(ordIdx);
    } else {
      setOrdFeedback('wrong');
      onPlayWrong();
    }
  };

  const renderChoiceGame = (
    questions: Game2ChoiceQuestion[],
    currentIdx: number,
    setCurrentIdx: (i: number) => void,
    answersMap: Record<string, { selected: number; correct: boolean }>,
    onAnswer: (id: string, selected: number, correct: boolean) => void,
    accent: 'sky' | 'emerald',
    gameKey: 'sebelum_sesudah' | 'hilang'
  ) => {
    const q = questions[currentIdx];
    const recorded = answersMap[q.id];
    const correctCount = Object.values(answersMap).filter((a) => a.correct).length;
    const allAnswered = Object.keys(answersMap).length === questions.length;

    const handleChoose = (val: number) => {
      if (recorded) return;
      const isRight = val === q.answer;
      onAnswer(q.id, val, isRight);
      if (isRight) {
        onPlaySuccess();
        onTriggerConfetti();
      } else {
        onPlayWrong();
      }
    };

    const btnBg =
      accent === 'sky'
        ? 'bg-sky-500 shadow-[0_5px_0_#0284c7]'
        : 'bg-emerald-500 shadow-[0_5px_0_#047857]';

    return (
      <div className="space-y-5 animate-pop-in">
        {/* Question selector */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {questions.map((item, idx) => {
              const ans = answersMap[item.id];
              const active = idx === currentIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onPlayClick();
                    setCurrentIdx(idx);
                  }}
                  className={`toy-btn w-11 h-11 rounded-xl border-2 font-display font-bold text-base tabular-nums cursor-pointer flex items-center justify-center ${
                    active
                      ? `${accent === 'sky' ? 'bg-sky-500 border-sky-700' : 'bg-emerald-500 border-emerald-700'} text-white`
                      : ans
                      ? ans.correct
                        ? 'bg-emerald-100 border-emerald-400 text-emerald-800'
                        : 'bg-rose-100 border-rose-400 text-rose-800'
                      : 'bg-white border-slate-300 text-slate-700'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm font-bold text-slate-700 tabular-nums">
              Benar: {correctCount} / {questions.length}
            </span>
            {Object.keys(answersMap).length > 0 && (
              <button
                type="button"
                onClick={() => {
                  onPlayRemove();
                  onResetSubgame(gameKey);
                  setCurrentIdx(0);
                }}
                className="toy-btn flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-300 text-slate-700 font-bold text-xs cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Ulangi</span>
              </button>
            )}
          </div>
        </div>

        {/* Stage */}
        <div
          className={`border-2 rounded-3xl p-5 sm:p-8 space-y-6 ${
            accent === 'sky' ? 'bg-sky-50 border-sky-200' : 'bg-emerald-50 border-emerald-200'
          }`}
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900">
              Soal {currentIdx + 1}: {q.prompt}
            </h2>
            <CountingIcon kind={q.objectKind} size={46} />
          </div>

          {/* Sequence Blocks */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 py-2">
            {q.displaySequence.map((num, idx) => {
              const isBlank = num === null;
              return (
                <React.Fragment key={idx}>
                  <div
                    className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-3 flex items-center justify-center font-display font-bold text-3xl sm:text-4xl tabular-nums ${
                      isBlank
                        ? recorded
                          ? recorded.correct
                            ? 'bg-emerald-400 border-emerald-600 text-white animate-star-burst'
                            : 'bg-amber-300 border-amber-500 text-slate-900'
                          : 'bg-white border-dashed border-orange-500 text-orange-500'
                        : 'bg-white border-sky-300 text-sky-900 shadow-[0_4px_0_#bae6fd]'
                    }`}
                  >
                    {isBlank ? (recorded ? q.answer : '?') : num}
                  </div>
                  {idx < q.displaySequence.length - 1 && (
                    <span className="font-display font-bold text-2xl text-slate-400">—</span>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Choices */}
          <div className="grid grid-cols-3 gap-3 sm:gap-5 max-w-md mx-auto">
            {q.choices.map((choice) => {
              const isPicked = recorded?.selected === choice;
              const isCorrectChoice = choice === q.answer;
              let classes =
                'toy-btn bg-white border-3 border-sky-300 text-sky-900 hover:bg-amber-50 hover:border-amber-400 shadow-[0_5px_0_#7dd3fc] cursor-pointer';
              if (recorded) {
                if (isCorrectChoice) {
                  classes =
                    'bg-emerald-400 border-3 border-emerald-600 text-white shadow-[0_5px_0_#047857]';
                } else if (isPicked && !recorded.correct) {
                  classes =
                    'bg-rose-400 border-3 border-rose-600 text-white shadow-[0_5px_0_#be123c]';
                } else {
                  classes = 'bg-slate-100 border-2 border-slate-200 text-slate-400 opacity-60';
                }
              }
              return (
                <button
                  key={choice}
                  type="button"
                  disabled={Boolean(recorded)}
                  onClick={() => handleChoose(choice)}
                  className={`py-4 sm:py-5 rounded-2xl font-display font-bold text-3xl sm:text-4xl tabular-nums ${classes}`}
                >
                  {choice}
                </button>
              );
            })}
          </div>

          {/* Feedback */}
          {recorded && (
            <div
              className={`rounded-2xl p-4 sm:p-5 border-2 flex flex-col sm:flex-row items-center justify-between gap-3 animate-pop-in ${
                recorded.correct
                  ? 'bg-emerald-100 border-emerald-400 text-emerald-900'
                  : 'bg-rose-100 border-rose-300 text-rose-900'
              }`}
            >
              <div className="flex items-center gap-3">
                {recorded.correct ? (
                  <Star className="w-8 h-8 text-amber-500 fill-amber-400 shrink-0 animate-star-burst" />
                ) : (
                  <XCircle className="w-8 h-8 text-rose-500 shrink-0" />
                )}
                <div>
                  <p className="font-display font-bold text-lg sm:text-xl">
                    {recorded.correct ? 'HEBAT! KAMU PINTAR!' : 'BELUM TEPAT, YUK PELAJARI!'}
                  </p>
                  <p className="text-sm font-bold">{q.explanation}</p>
                </div>
              </div>

              {currentIdx < questions.length - 1 && (
                <button
                  type="button"
                  onClick={() => {
                    onPlayClick();
                    setCurrentIdx(currentIdx + 1);
                  }}
                  className={`toy-btn flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-display font-bold text-base cursor-pointer whitespace-nowrap ${btnBg}`}
                >
                  <span>Soal Berikutnya</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          )}

          {allAnswered && (
            <div className="bg-amber-100 border-2 border-amber-300 rounded-2xl p-4 text-center font-display font-bold text-lg text-amber-900">
              Selesai! Kamu menjawab benar {correctCount} dari {questions.length} soal.
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 animate-pop-in">
      <div className="bg-white/95 backdrop-blur-sm rounded-[2rem] p-5 sm:p-8 border-2 border-sky-200 toy-card">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <p className="text-sm font-bold text-purple-600">
              Halaman 5 · 3 Permainan Seru (15 Soal)
            </p>
            <h1 className="font-display font-bold text-2xl sm:text-4xl text-sky-900">
              Game 2: Tantangan Angka
            </h1>
          </div>

          <div className="bg-purple-50 border-2 border-purple-200 rounded-2xl px-4 py-2 font-display font-bold text-sm sm:text-base text-purple-900 tabular-nums">
            Progres: {totalDone} / 15 Soal
          </div>
        </div>

        {/* Sub-game Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-6">
          <button
            type="button"
            onClick={() => {
              onPlayClick();
              setTab('terbesar');
            }}
            className={`toy-btn p-3.5 rounded-2xl border-2 text-left cursor-pointer ${
              tab === 'terbesar'
                ? 'bg-orange-500 border-orange-700 text-white shadow-[0_4px_0_#c2410c]'
                : 'bg-orange-50 border-orange-200 text-orange-900'
            }`}
          >
            <div className="flex items-center justify-between text-xs font-bold opacity-90">
              <span>Game A</span>
              <span className="tabular-nums">{orderCompleted.length}/5</span>
            </div>
            <p className="font-display font-bold text-base sm:text-lg">
              Urutkan dari Terbesar
            </p>
          </button>

          <button
            type="button"
            onClick={() => {
              onPlayClick();
              setTab('sebelum_sesudah');
            }}
            className={`toy-btn p-3.5 rounded-2xl border-2 text-left cursor-pointer ${
              tab === 'sebelum_sesudah'
                ? 'bg-sky-500 border-sky-700 text-white shadow-[0_4px_0_#0284c7]'
                : 'bg-sky-50 border-sky-200 text-sky-900'
            }`}
          >
            <div className="flex items-center justify-between text-xs font-bold opacity-90">
              <span>Game B</span>
              <span className="tabular-nums">{baCorrectCount}/5 benar</span>
            </div>
            <p className="font-display font-bold text-base sm:text-lg">
              Sebelum & Sesudah
            </p>
          </button>

          <button
            type="button"
            onClick={() => {
              onPlayClick();
              setTab('hilang');
            }}
            className={`toy-btn p-3.5 rounded-2xl border-2 text-left cursor-pointer ${
              tab === 'hilang'
                ? 'bg-emerald-500 border-emerald-700 text-white shadow-[0_4px_0_#047857]'
                : 'bg-emerald-50 border-emerald-200 text-emerald-900'
            }`}
          >
            <div className="flex items-center justify-between text-xs font-bold opacity-90">
              <span>Game C</span>
              <span className="tabular-nums">{misCorrectCount}/5 benar</span>
            </div>
            <p className="font-display font-bold text-base sm:text-lg">
              Lengkapi Angka Hilang
            </p>
          </button>
        </div>

        {/* Game A: Urutkan dari Terbesar */}
        {tab === 'terbesar' && (
          <div className="space-y-5 animate-pop-in">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {GAME2_ORDER_QUESTIONS.map((item, idx) => {
                  const done = orderCompleted.includes(idx);
                  const active = idx === ordIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onPlayClick();
                        setOrdIdx(idx);
                        setOrdSelected([]);
                        setOrdFeedback('idle');
                      }}
                      className={`toy-btn w-11 h-11 rounded-xl border-2 font-display font-bold text-base tabular-nums cursor-pointer flex items-center justify-center ${
                        active
                          ? 'bg-orange-500 border-orange-700 text-white'
                          : done
                          ? 'bg-emerald-100 border-emerald-400 text-emerald-800'
                          : 'bg-white border-slate-300 text-slate-700'
                      }`}
                    >
                      {done && !active ? <CheckCircle2 className="w-5 h-5" /> : idx + 1}
                    </button>
                  );
                })}
              </div>

              <span className="text-sm font-bold text-slate-700 tabular-nums">
                Selesai: {orderCompleted.length} / 5
              </span>
            </div>

            <div className="bg-orange-50 border-2 border-orange-200 rounded-3xl p-5 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
                <div>
                  <h2 className="font-display font-bold text-xl sm:text-2xl text-orange-950">
                    Soal {ordIdx + 1}: {ordQ.prompt}
                  </h2>
                  <p className="text-sm font-bold text-orange-800 mt-1">
                    Mulai dari angka yang paling besar, lalu turun ke paling kecil!
                  </p>
                </div>
                <CountingIcon kind={ordQ.objectKind} size={46} />
              </div>

              {/* Slots */}
              <div>
                <p className="text-xs sm:text-sm font-bold text-slate-600 mb-2">
                  Kotak Jawaban (Terbesar → Terkecil)
                </p>
                <div className="grid grid-cols-5 gap-2 sm:gap-4">
                  {ordQ.answer.map((_, idx) => {
                    const val = ordSelected[idx];
                    const filled = val !== undefined;
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={!filled || ordFeedback === 'correct'}
                        onClick={() => {
                          onPlayRemove();
                          setOrdSelected((prev) => prev.filter((_, i) => i !== idx));
                          setOrdFeedback('idle');
                        }}
                        className={`aspect-square max-h-[86px] w-full rounded-2xl border-3 flex items-center justify-center font-display font-bold text-3xl tabular-nums ${
                          filled
                            ? ordFeedback === 'correct'
                              ? 'bg-emerald-400 border-emerald-600 text-white'
                              : ordFeedback === 'wrong'
                              ? 'bg-rose-100 border-rose-400 text-rose-700 animate-shake-gentle cursor-pointer'
                              : 'bg-white border-orange-400 text-orange-900 shadow-[0_4px_0_#fb923c] cursor-pointer'
                            : 'bg-white/60 border-dashed border-orange-300 text-orange-300'
                        }`}
                      >
                        {filled ? val : '?'}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Choices */}
              <div className="grid grid-cols-5 gap-2 sm:gap-4">
                {ordQ.numbers.map((num, idx) => {
                  const used = ordSelected.includes(num);
                  const style = NUMBER_BLOCK_COLORS[(idx + 1) % NUMBER_BLOCK_COLORS.length];
                  return (
                    <button
                      key={num}
                      type="button"
                      disabled={used || ordFeedback === 'correct'}
                      onClick={() => handlePickOrder(num)}
                      className={`aspect-square max-h-[86px] w-full rounded-2xl border-2 font-display font-bold text-3xl tabular-nums ${
                        used
                          ? 'bg-slate-200 border-slate-300 text-slate-400 opacity-50 cursor-not-allowed'
                          : `toy-btn ${style.bg} ${style.border} ${style.shadow} ${style.text} cursor-pointer`
                      }`}
                    >
                      {num}
                    </button>
                  );
                })}
              </div>

              {/* Feedback */}
              {ordFeedback === 'correct' && (
                <div className="bg-emerald-100 border-2 border-emerald-400 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 animate-pop-in">
                  <div className="flex items-center gap-3">
                    <Star className="w-8 h-8 text-amber-500 fill-amber-400 animate-star-burst" />
                    <div>
                      <p className="font-display font-bold text-xl text-emerald-900">
                        HEBAT! KAMU PINTAR!
                      </p>
                      <p className="text-sm font-bold text-emerald-800">
                        Urutan terbesar ke terkecil: {ordQ.answer.join(' - ')}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onPlayClick();
                      if (ordIdx < GAME2_ORDER_QUESTIONS.length - 1) {
                        setOrdIdx(ordIdx + 1);
                        setOrdSelected([]);
                        setOrdFeedback('idle');
                      } else {
                        setTab('sebelum_sesudah');
                      }
                    }}
                    className="toy-btn flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 text-white font-display font-bold text-base shadow-[0_4px_0_#047857] cursor-pointer whitespace-nowrap"
                  >
                    <span>
                      {ordIdx < GAME2_ORDER_QUESTIONS.length - 1 ? 'Soal Berikutnya' : 'Lanjut Game B'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {ordFeedback === 'wrong' && (
                <div className="bg-rose-100 border-2 border-rose-300 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 animate-shake-gentle">
                  <p className="font-display font-bold text-lg text-rose-900">
                    YUK, COBA LAGI! Pilih mulai dari angka paling besar ya!
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onPlayRemove();
                      setOrdSelected([]);
                      setOrdFeedback('idle');
                    }}
                    className="toy-btn flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-500 text-white font-display font-bold text-sm cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Ulangi</span>
                  </button>
                </div>
              )}

              {ordFeedback !== 'correct' && (
                <div className="flex flex-wrap items-center justify-center sm:justify-between gap-3">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      disabled={ordSelected.length === 0}
                      onClick={() => {
                        onPlayRemove();
                        setOrdSelected((prev) => prev.slice(0, -1));
                        setOrdFeedback('idle');
                      }}
                      className="toy-btn flex items-center gap-1.5 px-4 py-3 rounded-xl bg-white border-2 border-slate-300 text-slate-700 font-bold text-sm disabled:opacity-40 cursor-pointer"
                    >
                      <Undo2 className="w-4 h-4" />
                      <span>Hapus Satu</span>
                    </button>
                    <button
                      type="button"
                      disabled={ordSelected.length === 0}
                      onClick={() => {
                        onPlayRemove();
                        setOrdSelected([]);
                        setOrdFeedback('idle');
                      }}
                      className="toy-btn flex items-center gap-1.5 px-4 py-3 rounded-xl bg-amber-100 border-2 border-amber-300 text-amber-900 font-bold text-sm disabled:opacity-40 cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Ulangi</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    disabled={ordSelected.length !== ordQ.answer.length}
                    onClick={handleCheckOrder}
                    className="toy-btn flex items-center gap-2 px-7 py-3 rounded-2xl bg-orange-500 text-white font-display font-bold text-lg shadow-[0_5px_0_#c2410c] disabled:opacity-45 cursor-pointer"
                  >
                    <Check className="w-5 h-5" />
                    <span>PERIKSA</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Game B */}
        {tab === 'sebelum_sesudah' &&
          renderChoiceGame(
            GAME2_BEFORE_AFTER_QUESTIONS,
            baIdx,
            setBaIdx,
            beforeAfterAnswers,
            onAnswerBeforeAfter,
            'sky',
            'sebelum_sesudah'
          )}

        {/* Game C */}
        {tab === 'hilang' &&
          renderChoiceGame(
            GAME2_MISSING_QUESTIONS,
            misIdx,
            setMisIdx,
            missingAnswers,
            onAnswerMissing,
            'emerald',
            'hilang'
          )}

        {/* Footer nav */}
        <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-4 mt-8 pt-6 border-t-2 border-sky-100">
          <button
            type="button"
            onClick={onBack}
            className="toy-btn flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 border-2 border-slate-300 text-slate-800 font-display font-bold text-base shadow-[0_4px_0_#94a3b8] cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Game 1</span>
          </button>

          <button
            type="button"
            onClick={onGoToQuiz}
            className="toy-btn flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-b from-sky-500 to-blue-600 text-white font-display font-bold text-lg shadow-[0_5px_0_#1d4ed8] cursor-pointer"
          >
            <span>Mulai Latihan Soal</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
