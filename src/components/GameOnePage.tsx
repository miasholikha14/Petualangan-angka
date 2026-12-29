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
import { GAME1_LEVELS, NUMBER_BLOCK_COLORS } from '../data/curriculum';
import { CountingIcon } from './Illustrations';

interface GameOnePageProps {
  completedLevels: number[];
  onCompleteLevel: (level: number) => void;
  onPlayPop: (index: number) => void;
  onPlayRemove: () => void;
  onPlayClick: () => void;
  onPlaySuccess: () => void;
  onPlayWrong: () => void;
  onTriggerConfetti: () => void;
  onBack: () => void;
  onGoToGame2: () => void;
}

export function GameOnePage({
  completedLevels,
  onCompleteLevel,
  onPlayPop,
  onPlayRemove,
  onPlayClick,
  onPlaySuccess,
  onPlayWrong,
  onTriggerConfetti,
  onBack,
  onGoToGame2,
}: GameOnePageProps) {
  const [levelIdx, setLevelIdx] = useState(0);
  const [selected, setSelected] = useState<number[]>([]);
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const level = GAME1_LEVELS[levelIdx];
  const isAllComplete = completedLevels.length === GAME1_LEVELS.length;

  const switchLevel = (idx: number) => {
    onPlayClick();
    setLevelIdx(idx);
    setSelected([]);
    setFeedback('idle');
  };

  const handlePickNumber = (num: number) => {
    if (selected.includes(num) || feedback === 'correct') return;
    onPlayPop(selected.length);
    setSelected((prev) => [...prev, num]);
    setFeedback('idle');
  };

  const handleRemoveAt = (slotIdx: number) => {
    if (feedback === 'correct') return;
    onPlayRemove();
    setSelected((prev) => prev.filter((_, idx) => idx !== slotIdx));
    setFeedback('idle');
  };

  const handleResetCurrent = () => {
    onPlayRemove();
    setSelected([]);
    setFeedback('idle');
  };

  const handleCheck = () => {
    if (selected.length !== level.answer.length) return;
    const isRight = selected.every((val, idx) => val === level.answer[idx]);
    if (isRight) {
      setFeedback('correct');
      onPlaySuccess();
      onTriggerConfetti();
      onCompleteLevel(level.level);
    } else {
      setFeedback('wrong');
      onPlayWrong();
    }
  };

  const handleNextLevel = () => {
    if (levelIdx < GAME1_LEVELS.length - 1) {
      switchLevel(levelIdx + 1);
    } else {
      onGoToGame2();
    }
  };

  const progressPct = (completedLevels.length / GAME1_LEVELS.length) * 100;

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 animate-pop-in">
      <div className="bg-white/95 backdrop-blur-sm rounded-[2rem] p-5 sm:p-8 border-2 border-sky-200 toy-card">
        {/* Header & Level Selector */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <p className="text-sm font-bold text-emerald-600">
              Halaman 4 · Permainan Urutan Naik
            </p>
            <h1 className="font-display font-bold text-2xl sm:text-4xl text-sky-900">
              Game 1: Susun Angkanya!
            </h1>
          </div>

          <div className="flex items-center gap-2 bg-amber-50 border-2 border-amber-200 rounded-2xl px-4 py-2">
            <Star className="w-5 h-5 text-amber-500 fill-amber-400" />
            <span className="font-display font-bold text-base text-amber-900 tabular-nums">
              {completedLevels.length} / {GAME1_LEVELS.length} Level Selesai
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-3.5 bg-sky-100 rounded-full overflow-hidden mb-5">
          <div
            className="h-full bg-gradient-to-r from-emerald-400 to-sky-500 rounded-full transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Level Tabs */}
        <div className="grid grid-cols-5 gap-2 mb-6">
          {GAME1_LEVELS.map((lvl, idx) => {
            const active = idx === levelIdx;
            const done = completedLevels.includes(lvl.level);
            return (
              <button
                key={lvl.level}
                type="button"
                onClick={() => switchLevel(idx)}
                className={`toy-btn py-2.5 px-2 rounded-2xl border-2 font-display font-bold text-sm sm:text-base flex flex-col sm:flex-row items-center justify-center gap-1 cursor-pointer ${
                  active
                    ? 'bg-sky-500 border-sky-700 text-white shadow-[0_4px_0_#0369a1]'
                    : done
                    ? 'bg-emerald-100 border-emerald-400 text-emerald-900'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-sky-50'
                }`}
              >
                <span>{lvl.level}</span>
                {done && <CheckCircle2 className={`w-4 h-4 ${active ? 'text-yellow-200' : 'text-emerald-600'}`} />}
              </button>
            );
          })}
        </div>

        {/* Active Level Stage */}
        <div className="bg-gradient-to-b from-sky-50 to-indigo-50/60 border-2 border-sky-200 rounded-3xl p-5 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <div>
              <p className="font-display font-bold text-xl sm:text-2xl text-sky-900">
                {level.title}: {level.instruction}
              </p>
              <p className="text-sm sm:text-base font-bold text-slate-600 mt-1">
                Klik tombol angka di bawah. Untuk menghapus, klik angka di kotak jawaban!
              </p>
            </div>
            <div className="shrink-0 animate-float-slow">
              <CountingIcon kind={level.objectKind} size={46} />
            </div>
          </div>

          {/* Answer Slots */}
          <div>
            <p className="text-xs sm:text-sm font-bold text-slate-600 mb-2 text-center sm:text-left">
              Kotak Jawaban (Terkecil → Terbesar)
            </p>
            <div className="grid grid-cols-5 gap-2 sm:gap-4">
              {level.answer.map((_, slotIdx) => {
                const val = selected[slotIdx];
                const isFilled = val !== undefined;
                return (
                  <button
                    key={slotIdx}
                    type="button"
                    disabled={!isFilled || feedback === 'correct'}
                    onClick={() => isFilled && handleRemoveAt(slotIdx)}
                    className={`aspect-square max-h-[92px] w-full mx-auto rounded-2xl border-3 flex flex-col items-center justify-center font-display font-bold text-3xl sm:text-4xl tabular-nums transition-all ${
                      isFilled
                        ? feedback === 'correct'
                          ? 'bg-emerald-400 border-emerald-600 text-white shadow-[0_5px_0_#047857]'
                          : feedback === 'wrong'
                          ? 'bg-rose-100 border-rose-400 text-rose-700 animate-shake-gentle cursor-pointer'
                          : 'bg-white border-sky-500 text-sky-900 shadow-[0_5px_0_#0ea5e9] cursor-pointer hover:bg-rose-50'
                        : 'bg-white/60 border-dashed border-sky-300 text-sky-300'
                    }`}
                    title={isFilled ? 'Klik untuk menghapus angka ini' : `Kotak ${slotIdx + 1}`}
                  >
                    {isFilled ? (
                      <>
                        <span>{val}</span>
                      </>
                    ) : (
                      <span className="text-lg sm:text-xl font-bold">?</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Shuffled Number Buttons */}
          <div>
            <p className="text-xs sm:text-sm font-bold text-slate-600 mb-2 text-center sm:text-left">
              Pilihan Angka Acak
            </p>
            <div className="grid grid-cols-5 gap-2 sm:gap-4">
              {level.numbers.map((num, idx) => {
                const used = selected.includes(num);
                const style = NUMBER_BLOCK_COLORS[idx % NUMBER_BLOCK_COLORS.length];
                return (
                  <button
                    key={num}
                    type="button"
                    disabled={used || feedback === 'correct'}
                    onClick={() => handlePickNumber(num)}
                    className={`aspect-square max-h-[92px] w-full mx-auto rounded-2xl border-2 font-display font-bold text-3xl sm:text-4xl tabular-nums flex items-center justify-center ${
                      used
                        ? 'bg-slate-200 border-slate-300 text-slate-400 opacity-50 cursor-not-allowed scale-95'
                        : `toy-btn ${style.bg} ${style.border} ${style.shadow} ${style.text} cursor-pointer`
                    }`}
                  >
                    {num}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Feedback Banner */}
          {feedback === 'correct' && (
            <div className="bg-emerald-100 border-3 border-emerald-400 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 animate-pop-in">
              <div className="flex items-center gap-3">
                <div className="flex gap-1 animate-star-burst">
                  <Star className="w-8 h-8 text-amber-500 fill-amber-400" />
                  <Star className="w-8 h-8 text-amber-500 fill-amber-400" />
                  <Star className="w-8 h-8 text-amber-500 fill-amber-400" />
                </div>
                <div>
                  <p className="font-display font-bold text-xl sm:text-2xl text-emerald-900">
                    HEBAT! KAMU PINTAR!
                  </p>
                  <p className="text-sm sm:text-base font-bold text-emerald-800">
                    Urutannya benar: {level.answer.join(' - ')}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleNextLevel}
                className="toy-btn flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-500 text-white font-display font-bold text-lg shadow-[0_4px_0_#047857] cursor-pointer whitespace-nowrap"
              >
                <span>{levelIdx < GAME1_LEVELS.length - 1 ? 'Level Berikutnya' : 'Lanjut Game 2'}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}

          {feedback === 'wrong' && (
            <div className="bg-rose-100 border-3 border-rose-300 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-3 animate-shake-gentle">
              <div className="flex items-center gap-3">
                <XCircle className="w-9 h-9 text-rose-500 shrink-0" />
                <div>
                  <p className="font-display font-bold text-xl text-rose-900">
                    YUK, COBA LAGI! KAMU PASTI BISA!
                  </p>
                  <p className="text-sm font-bold text-rose-800">
                    Periksa lagi ya, mulai dari angka yang paling kecil!
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleResetCurrent}
                className="toy-btn flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-500 text-white font-display font-bold text-base shadow-[0_4px_0_#be123c] cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Ulangi Level</span>
              </button>
            </div>
          )}

          {/* Action Buttons */}
          {feedback !== 'correct' && (
            <div className="flex flex-wrap items-center justify-center sm:justify-between gap-3 pt-1">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={selected.length === 0}
                  onClick={() => selected.length > 0 && handleRemoveAt(selected.length - 1)}
                  className="toy-btn flex items-center gap-1.5 px-4 py-3 rounded-xl bg-white border-2 border-slate-300 text-slate-700 font-bold text-sm sm:text-base disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <Undo2 className="w-4 h-4" />
                  <span>Hapus Satu</span>
                </button>
                <button
                  type="button"
                  disabled={selected.length === 0}
                  onClick={handleResetCurrent}
                  className="toy-btn flex items-center gap-1.5 px-4 py-3 rounded-xl bg-amber-100 border-2 border-amber-300 text-amber-900 font-bold text-sm sm:text-base disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Ulangi</span>
                </button>
              </div>

              <button
                type="button"
                disabled={selected.length !== level.answer.length}
                onClick={handleCheck}
                className="toy-btn flex items-center justify-center gap-2 px-8 py-3.5 rounded-2xl bg-gradient-to-b from-emerald-400 to-emerald-500 text-white font-display font-bold text-lg shadow-[0_5px_0_#047857] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
              >
                <Check className="w-6 h-6" />
                <span>PERIKSA</span>
              </button>
            </div>
          )}
        </div>

        {/* All Complete Banner */}
        {isAllComplete && (
          <div className="mt-5 bg-amber-100 border-2 border-amber-300 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="font-display font-bold text-lg text-amber-900 text-center sm:text-left">
              Semua 5 level Game 1 sudah kamu taklukkan! Hebat sekali!
            </p>
            <button
              type="button"
              onClick={onGoToGame2}
              className="toy-btn flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-500 text-white font-display font-bold text-base shadow-[0_4px_0_#c2410c] cursor-pointer whitespace-nowrap"
            >
              <span>Lanjut Game 2</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Footer nav */}
        <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-4 mt-7 pt-6 border-t-2 border-sky-100">
          <button
            type="button"
            onClick={onBack}
            className="toy-btn flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 border-2 border-slate-300 text-slate-800 font-display font-bold text-base shadow-[0_4px_0_#94a3b8] cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Ayo Belajar</span>
          </button>

          <button
            type="button"
            onClick={onGoToGame2}
            className="toy-btn flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-b from-purple-500 to-purple-600 text-white font-display font-bold text-lg shadow-[0_5px_0_#6b21a8] cursor-pointer"
          >
            <span>Game 2: Tantangan Angka</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
