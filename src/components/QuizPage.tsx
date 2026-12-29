import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Flag } from 'lucide-react';
import { NUMBER_BLOCK_COLORS, QUIZ_QUESTIONS } from '../data/curriculum';
import { QuizVisual } from '../types';
import { CountingIcon } from './Illustrations';

interface QuizPageProps {
  answers: Record<number, string>;
  currentIndex: number;
  quizSubmitted: boolean;
  onChangeIndex: (idx: number) => void;
  onSelectAnswer: (questionId: number, optionId: string) => void;
  onSubmitQuiz: () => void;
  onViewResults: () => void;
  onPlayClick: () => void;
  onBack: () => void;
}

function VisualPanel({ visual }: { visual: QuizVisual }) {
  switch (visual.type) {
    case 'blocks':
      return (
        <div className="flex flex-wrap items-center justify-center gap-3 py-3">
          {(visual.numbers || []).map((n, idx) => {
            const style = NUMBER_BLOCK_COLORS[idx % NUMBER_BLOCK_COLORS.length];
            return (
              <div
                key={idx}
                className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border-2 ${style.bg} ${style.border} ${style.shadow} ${style.text} font-display font-bold text-2xl sm:text-3xl flex items-center justify-center tabular-nums`}
              >
                {n}
              </div>
            );
          })}
        </div>
      );
    case 'number_line':
    case 'sequence':
      return (
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 py-3">
          {(visual.sequence || []).map((n, idx) => (
            <React.Fragment key={idx}>
              <div
                className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border-3 font-display font-bold text-2xl sm:text-3xl flex items-center justify-center tabular-nums ${
                  n === null
                    ? 'bg-amber-100 border-dashed border-orange-500 text-orange-600'
                    : 'bg-white border-sky-400 text-sky-900 shadow-[0_4px_0_#bae6fd]'
                }`}
              >
                {n === null ? '?' : n}
              </div>
              {idx < (visual.sequence || []).length - 1 && (
                <span className="font-display font-bold text-xl text-slate-400">-</span>
              )}
            </React.Fragment>
          ))}
        </div>
      );
    case 'balloons':
      return (
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 py-2">
          {(visual.numbers || []).map((_, idx) => {
            const colors = ['#f472b6', '#38bdf8', '#fbbf24', '#a78bfa'];
            return (
              <div key={idx} className="flex flex-col items-center animate-float-slow" style={{ animationDelay: `${idx * 0.25}s` }}>
                <CountingIcon kind="balloon" size={50} color={colors[idx % colors.length]} />
              </div>
            );
          })}
        </div>
      );
    case 'baskets':
      return (
        <div className="grid grid-cols-3 gap-3 sm:gap-4 max-w-lg mx-auto py-2">
          {(visual.baskets || []).map((basket) => (
            <div
              key={basket.label}
              className="bg-white border-2 border-amber-200 rounded-2xl p-3 flex flex-col items-center gap-2 shadow-sm"
            >
              <span
                className="px-3 py-0.5 rounded-xl font-display font-bold text-white text-sm"
                style={{ backgroundColor: basket.color }}
              >
                Keranjang {basket.label}
              </span>
              <div className="flex flex-wrap justify-center gap-1 min-h-[54px] items-center">
                {Array.from({ length: basket.count }).map((_, i) => (
                  <CountingIcon key={i} kind="apple" size={26} />
                ))}
              </div>
            </div>
          ))}
        </div>
      );
    case 'cars':
      return (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto py-2">
          {(visual.cards || []).map((card) => (
            <div
              key={card.value}
              className="bg-white border-2 border-slate-200 rounded-2xl p-3 flex flex-col items-center gap-1.5"
            >
              <CountingIcon kind="car" size={44} color={card.color} />
              <span className="font-display font-bold text-2xl text-slate-900 tabular-nums">
                {card.value}
              </span>
            </div>
          ))}
        </div>
      );
    case 'butterflies':
      return (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto py-2">
          {(visual.cards || []).map((card) => (
            <div
              key={card.value}
              className="bg-white border-2 border-slate-200 rounded-2xl p-3 flex flex-col items-center gap-1.5"
            >
              <CountingIcon kind="butterfly" size={44} color={card.color} />
              <span className="font-display font-bold text-2xl text-slate-900 tabular-nums">
                {card.value}
              </span>
            </div>
          ))}
        </div>
      );
    case 'story_pencils':
      return (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto py-2">
          {(visual.story || []).map((item) => (
            <div
              key={item.name}
              className="bg-white border-2 border-slate-200 rounded-2xl p-3 flex flex-col items-center gap-2"
            >
              <span
                className="px-3 py-0.5 rounded-xl font-display font-bold text-white text-sm"
                style={{ backgroundColor: item.color }}
              >
                {item.name}
              </span>
              <div className="flex flex-wrap justify-center gap-0.5 min-h-[48px] items-center">
                {Array.from({ length: item.count }).map((_, i) => (
                  <CountingIcon key={i} kind="pencil" size={24} />
                ))}
              </div>
              <span className="text-xs font-bold text-slate-600 tabular-nums">
                {item.count} pensil
              </span>
            </div>
          ))}
        </div>
      );
    default:
      return null;
  }
}

export function QuizPage({
  answers,
  currentIndex,
  quizSubmitted,
  onChangeIndex,
  onSelectAnswer,
  onSubmitQuiz,
  onViewResults,
  onPlayClick,
  onBack,
}: QuizPageProps) {
  const question = QUIZ_QUESTIONS[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === QUIZ_QUESTIONS.length;
  const currentSelected = answers[question.id];
  const progressPct = (answeredCount / QUIZ_QUESTIONS.length) * 100;

  const isLast = currentIndex === QUIZ_QUESTIONS.length - 1;

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 animate-pop-in">
      <div className="bg-white/95 backdrop-blur-sm rounded-[2rem] p-5 sm:p-8 border-2 border-sky-200 toy-card">
        {/* Top info */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <p className="text-sm font-bold text-sky-600">
              Halaman 6 · {question.category}
            </p>
            <h1 className="font-display font-bold text-2xl sm:text-3xl text-sky-900">
              Latihan Soal ({currentIndex + 1} dari {QUIZ_QUESTIONS.length})
            </h1>
          </div>

          <p className="text-sm font-bold text-slate-600 tabular-nums">
            Terjawab: {answeredCount} / {QUIZ_QUESTIONS.length}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-3.5 bg-sky-100 rounded-full overflow-hidden mb-5">
          <div
            className="h-full bg-gradient-to-r from-sky-400 to-purple-500 rounded-full transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Quick Question Numbers */}
        <div className="grid grid-cols-5 sm:grid-cols-10 gap-2 mb-6">
          {QUIZ_QUESTIONS.map((q, idx) => {
            const active = idx === currentIndex;
            const answered = Boolean(answers[q.id]);
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  onPlayClick();
                  onChangeIndex(idx);
                }}
                className={`toy-btn h-10 rounded-xl border-2 font-display font-bold text-sm tabular-nums cursor-pointer flex items-center justify-center ${
                  active
                    ? 'bg-sky-500 border-sky-700 text-white shadow-[0_3px_0_#0284c7]'
                    : answered
                    ? 'bg-emerald-100 border-emerald-400 text-emerald-900'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-sky-50'
                }`}
                aria-label={`Buka soal nomor ${q.id}`}
              >
                {q.id}
              </button>
            );
          })}
        </div>

        {/* Question Card */}
        <div
          key={question.id}
          className="bg-sky-50/80 border-2 border-sky-200 rounded-3xl p-5 sm:p-7 space-y-5 animate-pop-in"
        >
          <p className="font-display font-bold text-xl sm:text-2xl text-slate-900 leading-snug text-center sm:text-left">
            {question.id}. {question.prompt}
          </p>

          {/* Visual Illustration */}
          <div className="bg-white/80 border-2 border-sky-100 rounded-2xl p-3 sm:p-4">
            <VisualPanel visual={question.visual} />
          </div>

          <p className="text-sm font-bold text-sky-800 text-center">
            Petunjuk: {question.hint}
          </p>

          {/* Options (Single Choice, no spoilers before submit!) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {question.options.map((opt) => {
              const selected = currentSelected === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    onPlayClick();
                    onSelectAnswer(question.id, opt.id);
                  }}
                  aria-pressed={selected}
                  className={`toy-btn flex items-center gap-3 p-4 rounded-2xl border-3 text-left cursor-pointer ${
                    selected
                      ? 'bg-amber-300 border-amber-500 text-slate-950 shadow-[0_5px_0_#d97706]'
                      : 'bg-white border-sky-200 text-slate-800 hover:bg-sky-50 hover:border-sky-400 shadow-[0_4px_0_#cbd5e1]'
                  }`}
                >
                  <span
                    className={`w-10 h-10 rounded-xl font-display font-bold text-lg uppercase flex items-center justify-center shrink-0 ${
                      selected
                        ? 'bg-amber-600 text-white'
                        : 'bg-sky-100 text-sky-800'
                    }`}
                  >
                    {opt.id}
                  </span>
                  <span className="font-display font-bold text-lg sm:text-xl tabular-nums flex-1">
                    {opt.label}
                  </span>
                  {selected && (
                    <CheckCircle2 className="w-6 h-6 text-amber-800 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Quiz Nav Controls */}
        <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3 mt-6 pt-5 border-t-2 border-sky-100">
          {currentIndex === 0 ? (
            <button
              type="button"
              onClick={onBack}
              className="toy-btn flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-100 border-2 border-slate-300 text-slate-800 font-display font-bold text-base shadow-[0_4px_0_#94a3b8] cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Game 2</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                onPlayClick();
                onChangeIndex(currentIndex - 1);
              }}
              className="toy-btn flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-100 border-2 border-slate-300 text-slate-800 font-display font-bold text-base shadow-[0_4px_0_#94a3b8] cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Soal Sebelumnya</span>
            </button>
          )}

          <div className="flex flex-col sm:flex-row gap-3">
            {!isLast && (
              <button
                type="button"
                disabled={!currentSelected}
                onClick={() => {
                  onPlayClick();
                  onChangeIndex(currentIndex + 1);
                }}
                className="toy-btn flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-b from-sky-500 to-sky-600 text-white font-display font-bold text-lg shadow-[0_5px_0_#0369a1] disabled:opacity-45 cursor-pointer"
              >
                <span>Soal Berikutnya</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            )}

            {(isLast || allAnswered) && (
              <button
                type="button"
                disabled={!allAnswered}
                onClick={quizSubmitted ? onViewResults : onSubmitQuiz}
                className="toy-btn flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-b from-emerald-400 to-emerald-500 text-white font-display font-bold text-lg shadow-[0_5px_0_#047857] disabled:opacity-45 cursor-pointer"
              >
                <Flag className="w-5 h-5" />
                <span>{quizSubmitted ? 'Lihat Hasil Belajarku' : 'Selesai & Lihat Nilai'}</span>
              </button>
            )}
          </div>
        </div>

        {isLast && !allAnswered && (
          <p className="mt-3 text-center text-sm font-bold text-amber-700">
            Masih ada {QUIZ_QUESTIONS.length - answeredCount} soal yang belum dijawab. Yuk lengkapi semua nomor di atas!
          </p>
        )}
      </div>
    </div>
  );
}
