import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Home,
  PenTool,
  RotateCcw,
  Star,
  XCircle,
} from 'lucide-react';
import {
  APP_IDENTITY,
  getPredicate,
  MEDIA_ASSETS,
  QUIZ_QUESTIONS,
} from '../data/curriculum';
import { SafeImage } from './Illustrations';

interface ResultPageProps {
  studentName: string;
  quizAnswers: Record<number, string>;
  quizSubmitted: boolean;
  onRetryQuiz: () => void;
  onGoToQuiz: () => void;
  onGoHome: () => void;
}

export function ResultPage({
  studentName,
  quizAnswers,
  quizSubmitted,
  onRetryQuiz,
  onGoToQuiz,
  onGoHome,
}: ResultPageProps) {
  const [showReview, setShowReview] = useState(false);

  const answeredCount = Object.keys(quizAnswers).length;
  const totalQuestions = QUIZ_QUESTIONS.length;

  // Guard if student jumps to Results before completing quiz
  if (!quizSubmitted && answeredCount < totalQuestions) {
    return (
      <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 py-8 animate-pop-in">
        <div className="bg-white/95 rounded-[2rem] p-7 sm:p-10 border-2 border-sky-200 toy-card text-center space-y-5">
          <div className="w-28 h-28 mx-auto rounded-3xl overflow-hidden border-4 border-sky-200 shadow-md">
            <SafeImage
              src={MEDIA_ASSETS.mascot}
              alt="Maskot angka"
              className="w-full h-full object-cover"
              fallbackEmoji="8"
            />
          </div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-sky-900">
            Yuk, Selesaikan Latihan Soal Dulu!
          </h1>
          <p className="text-base sm:text-lg font-bold text-slate-600 max-w-lg mx-auto">
            Kamu sudah menjawab <span className="text-sky-700 tabular-nums">{answeredCount}</span> dari{' '}
            <span className="text-sky-700 tabular-nums">{totalQuestions}</span> soal. Jawab semua
            soal dulu supaya nilai dan pialamu muncul di sini!
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={onGoToQuiz}
              className="toy-btn flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-sky-500 text-white font-display font-bold text-lg shadow-[0_5px_0_#0284c7] cursor-pointer"
            >
              <PenTool className="w-5 h-5" />
              <span>Lanjutkan Latihan Soal</span>
            </button>
            <button
              type="button"
              onClick={onGoHome}
              className="toy-btn flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-slate-100 border-2 border-slate-300 text-slate-800 font-display font-bold text-base cursor-pointer"
            >
              <Home className="w-5 h-5" />
              <span>Kembali ke Beranda</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  let correctCount = 0;
  for (const q of QUIZ_QUESTIONS) {
    if (quizAnswers[q.id] === q.correctOptionId) {
      correctCount += 1;
    }
  }
  const wrongCount = totalQuestions - correctCount;
  const finalScore = Math.round((correctCount / totalQuestions) * 100);
  const percentage = Math.round((correctCount / totalQuestions) * 100);
  const predicate = getPredicate(finalScore);

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 animate-pop-in">
      <div className="bg-white/95 backdrop-blur-sm rounded-[2rem] p-5 sm:p-9 border-2 border-sky-200 toy-card space-y-6">
        {/* Hero celebration header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-5 flex flex-col items-center">
            <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-[2rem] overflow-hidden border-4 border-amber-300 shadow-xl bg-amber-50 animate-float-slow">
              <SafeImage
                src={predicate.showTrophy ? MEDIA_ASSETS.trophy : MEDIA_ASSETS.kidsCheering}
                alt={predicate.showTrophy ? 'Piala penghargaan belajar' : 'Anak-anak SD memberi semangat'}
                className="w-full h-full object-cover"
                fallbackEmoji={predicate.showTrophy ? '100' : 'A+'}
              />
            </div>

            <div className="flex items-center gap-1.5 mt-4">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  className={`w-8 h-8 sm:w-9 sm:h-9 ${
                    idx < predicate.stars
                      ? 'text-amber-500 fill-amber-400 animate-star-burst'
                      : 'text-slate-200 fill-slate-200'
                  }`}
                  style={{ animationDelay: `${idx * 0.1}s` }}
                />
              ))}
            </div>
          </div>

          <div className="md:col-span-7 text-center md:text-left space-y-4">
            <div>
              <p className="text-sm font-bold text-purple-600">
                Halaman 7 · Rapor Petualangan Angka
              </p>
              <h1 className="font-display font-bold text-3xl sm:text-4xl text-sky-900">
                Hasil Belajarku
              </h1>
            </div>

            <div className={`inline-flex items-center gap-2 px-5 py-2 rounded-2xl border-2 font-display font-bold text-xl sm:text-2xl ${predicate.colorClass}`}>
              <span>{predicate.label}</span>
            </div>

            <div className="bg-sky-50 border-2 border-sky-200 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left text-sm sm:text-base">
              <div>
                <p className="text-xs font-bold text-slate-500">Nama Siswa</p>
                <p className="font-display font-bold text-lg text-sky-950">
                  {studentName || 'Siswa Hebat'}
                </p>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500">Nama Sekolah</p>
                <p className="font-display font-bold text-lg text-sky-950">
                  {APP_IDENTITY.school}
                </p>
              </div>
              <div className="sm:col-span-2 pt-2 border-t border-sky-200">
                <p className="text-xs font-bold text-slate-500">Materi Pembelajaran</p>
                <p className="font-bold text-slate-800">
                  {APP_IDENTITY.subject} ({APP_IDENTITY.grade}) — {APP_IDENTITY.topic}
                </p>
              </div>
            </div>

            <p className="text-base sm:text-lg font-bold text-slate-700 leading-relaxed">
              {predicate.message}
            </p>
          </div>
        </div>

        {/* Score breakdown */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          <div className="bg-slate-50 border-2 border-slate-200 rounded-2xl p-4 text-center">
            <p className="text-xs font-bold text-slate-500">Jumlah Soal</p>
            <p className="font-display font-bold text-3xl text-slate-900 tabular-nums mt-1">
              {totalQuestions}
            </p>
          </div>
          <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-4 text-center">
            <p className="text-xs font-bold text-emerald-700">Jawaban Benar</p>
            <p className="font-display font-bold text-3xl text-emerald-700 tabular-nums mt-1">
              {correctCount}
            </p>
          </div>
          <div className="bg-rose-50 border-2 border-rose-200 rounded-2xl p-4 text-center">
            <p className="text-xs font-bold text-rose-700">Jawaban Salah</p>
            <p className="font-display font-bold text-3xl text-rose-700 tabular-nums mt-1">
              {wrongCount}
            </p>
          </div>
          <div className="bg-sky-50 border-2 border-sky-200 rounded-2xl p-4 text-center">
            <p className="text-xs font-bold text-sky-700">Keberhasilan</p>
            <p className="font-display font-bold text-3xl text-sky-700 tabular-nums mt-1">
              {percentage}%
            </p>
          </div>
          <div className="col-span-2 sm:col-span-1 bg-gradient-to-b from-amber-300 to-amber-400 border-2 border-amber-500 rounded-2xl p-4 text-center">
            <p className="text-xs font-bold text-amber-950">Nilai Akhir</p>
            <p className="font-display font-bold text-4xl text-slate-950 tabular-nums">
              {finalScore}
            </p>
          </div>
        </div>

        {/* Formula note */}
        <p className="text-center text-xs sm:text-sm font-bold text-slate-500 tabular-nums">
          Rumus Nilai: ({correctCount} / {totalQuestions}) × 100 = {finalScore}
        </p>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 pt-1">
          <button
            type="button"
            onClick={onRetryQuiz}
            className="toy-btn flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-b from-orange-400 to-orange-500 text-white font-display font-bold text-lg shadow-[0_5px_0_#c2410c] cursor-pointer"
          >
            <RotateCcw className="w-5 h-5" />
            <span>ULANGI LATIHAN</span>
          </button>

          <button
            type="button"
            onClick={onGoHome}
            className="toy-btn flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-b from-sky-500 to-sky-600 text-white font-display font-bold text-lg shadow-[0_5px_0_#0369a1] cursor-pointer"
          >
            <Home className="w-5 h-5" />
            <span>KEMBALI KE BERANDA</span>
          </button>
        </div>

        {/* Expandable Review (only available after finishing) */}
        <div className="pt-4 border-t-2 border-sky-100">
          <button
            type="button"
            onClick={() => setShowReview((prev) => !prev)}
            className="w-full flex items-center justify-between px-5 py-3.5 rounded-2xl bg-sky-50 hover:bg-sky-100 border-2 border-sky-200 font-display font-bold text-lg text-sky-900 cursor-pointer transition-colors"
          >
            <span>Lihat Pembahasan Semua Soal</span>
            {showReview ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </button>

          {showReview && (
            <div className="mt-4 space-y-3 animate-pop-in">
              {QUIZ_QUESTIONS.map((q) => {
                const userOptId = quizAnswers[q.id];
                const userOpt = q.options.find((o) => o.id === userOptId);
                const correctOpt = q.options.find((o) => o.id === q.correctOptionId);
                const isRight = userOptId === q.correctOptionId;
                return (
                  <div
                    key={q.id}
                    className={`rounded-2xl border-2 p-4 flex flex-col sm:flex-row sm:items-center gap-3 ${
                      isRight
                        ? 'bg-emerald-50 border-emerald-200'
                        : 'bg-rose-50 border-rose-200'
                    }`}
                  >
                    <div className="shrink-0">
                      {isRight ? (
                        <CheckCircle2 className="w-7 h-7 text-emerald-600" />
                      ) : (
                        <XCircle className="w-7 h-7 text-rose-500" />
                      )}
                    </div>
                    <div className="flex-1 text-sm sm:text-base">
                      <p className="font-bold text-slate-900">
                        {q.id}. {q.prompt}
                      </p>
                      <p className="text-slate-700 mt-1">
                        Jawabanmu: <strong className="tabular-nums">{userOpt?.label || '-'}</strong>
                        {!isRight && (
                          <>
                            {' '}· Kunci: <strong className="text-emerald-700 tabular-nums">{correctOpt?.label}</strong>
                          </>
                        )}
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-slate-600 mt-0.5">
                        {q.explanation}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
