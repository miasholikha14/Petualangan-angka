import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Eye, Sparkles } from 'lucide-react';
import { NUMBER_BLOCK_COLORS } from '../data/curriculum';
import { CountingIcon } from './Illustrations';
import { ObjectKind } from '../types';

interface LearnPageProps {
  visitedModules: number[];
  onVisitModule: (moduleId: number) => void;
  onPlayClick: () => void;
  onBack: () => void;
  onGoToGame1: () => void;
}

const MODULES = [
  { id: 1, title: 'Terkecil ke Terbesar', short: 'Materi 1', color: 'sky' },
  { id: 2, title: 'Terbesar ke Terkecil', short: 'Materi 2', color: 'orange' },
  { id: 3, title: 'Sebelum & Sesudah', short: 'Materi 3', color: 'purple' },
  { id: 4, title: 'Bilangan yang Hilang', short: 'Materi 4', color: 'emerald' },
];

function ObjectGroup({
  count,
  kind,
  color,
}: {
  count: number;
  kind: ObjectKind;
  color?: string;
}) {
  return (
    <div className="flex flex-wrap justify-center gap-0.5 min-h-[30px] items-center max-w-[96px]">
      {Array.from({ length: count }).map((_, i) => (
        <CountingIcon key={i} kind={kind} size={22} color={color} />
      ))}
    </div>
  );
}

export function LearnPage({
  visitedModules,
  onVisitModule,
  onPlayClick,
  onBack,
  onGoToGame1,
}: LearnPageProps) {
  const [activeModule, setActiveModule] = useState(1);
  const [showSorted1, setShowSorted1] = useState(true);
  const [showSorted2, setShowSorted2] = useState(true);
  const [selectedLineNumber, setSelectedLineNumber] = useState(5);
  const [revealedMissing, setRevealedMissing] = useState(true);

  const handleSelectModule = (id: number) => {
    onPlayClick();
    setActiveModule(id);
    onVisitModule(id);
  };

  const unsorted1 = [2, 4, 1, 3, 5];
  const sorted1 = [1, 2, 3, 4, 5];
  const unsorted2 = [3, 5, 1, 4, 2];
  const sorted2 = [5, 4, 3, 2, 1];

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 animate-pop-in">
      <div className="bg-white/95 backdrop-blur-sm rounded-[2rem] p-5 sm:p-8 border-2 border-sky-200 toy-card">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <p className="text-sm font-bold text-sky-600">Halaman 3 · Mengenal Bilangan 1–20</p>
            <h1 className="font-display font-bold text-2xl sm:text-4xl text-sky-900">
              Ayo Belajar Bersama!
            </h1>
          </div>
          <p className="text-sm font-bold text-slate-600 tabular-nums">
            Dibaca: {visitedModules.length} / 4 materi
          </p>
        </div>

        {/* Module tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 mb-7">
          {MODULES.map((m) => {
            const active = activeModule === m.id;
            const visited = visitedModules.includes(m.id);
            const activeStyles: Record<string, string> = {
              sky: 'bg-sky-500 text-white shadow-[0_4px_0_#0284c7] border-sky-600',
              orange: 'bg-orange-500 text-white shadow-[0_4px_0_#c2410c] border-orange-600',
              purple: 'bg-purple-500 text-white shadow-[0_4px_0_#7c3aed] border-purple-600',
              emerald: 'bg-emerald-500 text-white shadow-[0_4px_0_#047857] border-emerald-600',
            };
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => handleSelectModule(m.id)}
                className={`toy-btn p-3 rounded-2xl border-2 text-left cursor-pointer flex flex-col gap-0.5 ${
                  active
                    ? activeStyles[m.color]
                    : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-sky-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-bold ${active ? 'text-white/90' : 'text-slate-500'}`}>
                    {m.short}
                  </span>
                  {visited && (
                    <CheckCircle2 className={`w-4 h-4 ${active ? 'text-yellow-200' : 'text-emerald-500'}`} />
                  )}
                </div>
                <span className="font-display font-bold text-sm sm:text-base leading-tight">
                  {m.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Module Content */}
        {activeModule === 1 && (
          <div className="space-y-6 animate-pop-in">
            <div className="bg-sky-50 border-2 border-sky-200 rounded-3xl p-5 sm:p-6">
              <h2 className="font-display font-bold text-xl sm:text-2xl text-sky-900 mb-2">
                Materi 1: Mengurutkan dari Terkecil ke Terbesar
              </h2>
              <p className="text-base sm:text-lg font-semibold text-slate-700">
                Kita mulai dari benda yang jumlahnya <strong>paling sedikit</strong>, lalu
                naik ke jumlah yang <strong>paling banyak</strong>!
              </p>
            </div>

            <div className="space-y-3">
              <p className="font-display font-bold text-lg text-slate-700">
                Contoh angka acak:
              </p>
              <div className="grid grid-cols-5 gap-2 sm:gap-4">
                {unsorted1.map((num, idx) => {
                  const style = NUMBER_BLOCK_COLORS[idx % NUMBER_BLOCK_COLORS.length];
                  return (
                    <div
                      key={num}
                      className="bg-white border-2 border-slate-200 rounded-2xl p-2 sm:p-3 flex flex-col items-center gap-2"
                    >
                      <div
                        className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl ${style.bg} ${style.shadow} font-display font-bold text-2xl sm:text-3xl ${style.text} flex items-center justify-center tabular-nums`}
                      >
                        {num}
                      </div>
                      <ObjectGroup count={num} kind="apple" />
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => {
                  onPlayClick();
                  setShowSorted1((prev) => !prev);
                }}
                className="toy-btn flex items-center gap-2 px-5 py-3 rounded-2xl bg-sky-500 text-white font-display font-bold text-base shadow-[0_4px_0_#0284c7] cursor-pointer"
              >
                <Eye className="w-5 h-5" />
                <span>{showSorted1 ? 'Sembunyikan Jawaban' : 'Lihat Jawaban Urut'}</span>
              </button>
            </div>

            {showSorted1 && (
              <div className="bg-emerald-50 border-2 border-emerald-300 rounded-3xl p-4 sm:p-6 space-y-3 animate-pop-in">
                <p className="font-display font-bold text-lg text-emerald-900">
                  Jawaban (naik dari paling kecil ke paling besar):
                </p>
                <div className="grid grid-cols-5 gap-2 sm:gap-4 items-end">
                  {sorted1.map((num) => (
                    <div key={num} className="flex flex-col items-center gap-2">
                      <ObjectGroup count={num} kind="apple" />
                      <div
                        className="w-full rounded-t-2xl bg-gradient-to-b from-emerald-400 to-emerald-500 border-2 border-emerald-600 flex items-center justify-center font-display font-bold text-2xl sm:text-3xl text-white tabular-nums"
                        style={{ height: `${38 + num * 12}px` }}
                      >
                        {num}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-center font-display font-bold text-xl text-emerald-800 pt-1 tabular-nums">
                  1 - 2 - 3 - 4 - 5
                </p>
              </div>
            )}
          </div>
        )}

        {activeModule === 2 && (
          <div className="space-y-6 animate-pop-in">
            <div className="bg-orange-50 border-2 border-orange-200 rounded-3xl p-5 sm:p-6">
              <h2 className="font-display font-bold text-xl sm:text-2xl text-orange-900 mb-2">
                Materi 2: Mengurutkan dari Terbesar ke Terkecil
              </h2>
              <p className="text-base sm:text-lg font-semibold text-slate-700">
                Sekarang kita mulai dari benda yang jumlahnya <strong>paling banyak</strong>,
                lalu turun ke jumlah yang <strong>paling sedikit</strong>!
              </p>
            </div>

            <div className="space-y-3">
              <p className="font-display font-bold text-lg text-slate-700">
                Contoh angka acak:
              </p>
              <div className="grid grid-cols-5 gap-2 sm:gap-4">
                {unsorted2.map((num, idx) => {
                  const style = NUMBER_BLOCK_COLORS[(idx + 2) % NUMBER_BLOCK_COLORS.length];
                  return (
                    <div
                      key={num}
                      className="bg-white border-2 border-slate-200 rounded-2xl p-2 sm:p-3 flex flex-col items-center gap-2"
                    >
                      <div
                        className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl ${style.bg} ${style.shadow} font-display font-bold text-2xl sm:text-3xl ${style.text} flex items-center justify-center tabular-nums`}
                      >
                        {num}
                      </div>
                      <ObjectGroup count={num} kind="ball" />
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => {
                  onPlayClick();
                  setShowSorted2((prev) => !prev);
                }}
                className="toy-btn flex items-center gap-2 px-5 py-3 rounded-2xl bg-orange-500 text-white font-display font-bold text-base shadow-[0_4px_0_#c2410c] cursor-pointer"
              >
                <Eye className="w-5 h-5" />
                <span>{showSorted2 ? 'Sembunyikan Jawaban' : 'Lihat Jawaban Urut'}</span>
              </button>
            </div>

            {showSorted2 && (
              <div className="bg-amber-50 border-2 border-amber-300 rounded-3xl p-4 sm:p-6 space-y-3 animate-pop-in">
                <p className="font-display font-bold text-lg text-amber-900">
                  Jawaban (turun dari paling besar ke paling kecil):
                </p>
                <div className="grid grid-cols-5 gap-2 sm:gap-4 items-end">
                  {sorted2.map((num) => (
                    <div key={num} className="flex flex-col items-center gap-2">
                      <ObjectGroup count={num} kind="ball" />
                      <div
                        className="w-full rounded-t-2xl bg-gradient-to-b from-orange-400 to-orange-500 border-2 border-orange-600 flex items-center justify-center font-display font-bold text-2xl sm:text-3xl text-white tabular-nums"
                        style={{ height: `${38 + num * 12}px` }}
                      >
                        {num}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-center font-display font-bold text-xl text-orange-800 pt-1 tabular-nums">
                  5 - 4 - 3 - 2 - 1
                </p>
              </div>
            )}
          </div>
        )}

        {activeModule === 3 && (
          <div className="space-y-6 animate-pop-in">
            <div className="bg-purple-50 border-2 border-purple-200 rounded-3xl p-5 sm:p-6">
              <h2 className="font-display font-bold text-xl sm:text-2xl text-purple-900 mb-2">
                Materi 3: Bilangan Sebelum dan Sesudah
              </h2>
              <p className="text-base sm:text-lg font-semibold text-slate-700">
                Coba klik salah satu angka dari <strong>1 sampai 20</strong> di bawah untuk
                melihat angka <strong>sebelum</strong> dan <strong>sesudahnya</strong>!
              </p>
            </div>

            {/* Interactive 1-20 number grid */}
            <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
              {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => {
                const isSelected = n === selectedLineNumber;
                const isBefore = n === selectedLineNumber - 1;
                const isAfter = n === selectedLineNumber + 1;
                return (
                  <button
                    key={n}
                    type="button"
                    onClick={() => {
                      onPlayClick();
                      setSelectedLineNumber(n);
                    }}
                    className={`toy-btn h-12 sm:h-14 rounded-xl font-display font-bold text-lg sm:text-xl tabular-nums border-2 cursor-pointer ${
                      isSelected
                        ? 'bg-purple-500 border-purple-700 text-white shadow-[0_4px_0_#6b21a8]'
                        : isBefore
                        ? 'bg-sky-200 border-sky-400 text-sky-900'
                        : isAfter
                        ? 'bg-emerald-200 border-emerald-400 text-emerald-900'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-purple-50'
                    }`}
                  >
                    {n}
                  </button>
                );
              })}
            </div>

            {/* Live explanation box */}
            <div className="grid grid-cols-3 gap-3 sm:gap-5 items-center bg-slate-50 border-2 border-slate-200 rounded-3xl p-4 sm:p-6 text-center">
              <div className="bg-sky-100 border-2 border-sky-300 rounded-2xl p-3 sm:p-4">
                <p className="text-xs sm:text-sm font-bold text-sky-800 mb-1">Sebelum</p>
                <p className="font-display font-bold text-3xl sm:text-5xl text-sky-900 tabular-nums">
                  {selectedLineNumber > 1 ? selectedLineNumber - 1 : '-'}
                </p>
                <p className="text-xs font-bold text-sky-700 mt-1">
                  {selectedLineNumber > 1 ? 'mundur 1' : 'paling awal'}
                </p>
              </div>

              <div className="bg-purple-500 border-2 border-purple-700 rounded-2xl p-3 sm:p-5 text-white shadow-[0_6px_0_#6b21a8]">
                <p className="text-xs sm:text-sm font-bold text-purple-100 mb-1">Angka Pilihan</p>
                <p className="font-display font-bold text-4xl sm:text-6xl tabular-nums">
                  {selectedLineNumber}
                </p>
                <div className="flex justify-center mt-1">
                  <CountingIcon kind="butterfly" size={24} />
                </div>
              </div>

              <div className="bg-emerald-100 border-2 border-emerald-300 rounded-2xl p-3 sm:p-4">
                <p className="text-xs sm:text-sm font-bold text-emerald-800 mb-1">Sesudah</p>
                <p className="font-display font-bold text-3xl sm:text-5xl text-emerald-900 tabular-nums">
                  {selectedLineNumber < 20 ? selectedLineNumber + 1 : '-'}
                </p>
                <p className="text-xs font-bold text-emerald-700 mt-1">
                  {selectedLineNumber < 20 ? 'maju 1' : 'paling akhir'}
                </p>
              </div>
            </div>

            <p className="text-center font-display font-bold text-lg sm:text-xl text-purple-900">
              {selectedLineNumber > 1 && `Sebelum ${selectedLineNumber} adalah ${selectedLineNumber - 1}. `}
              {selectedLineNumber < 20 && `Sesudah ${selectedLineNumber} adalah ${selectedLineNumber + 1}.`}
            </p>
          </div>
        )}

        {activeModule === 4 && (
          <div className="space-y-6 animate-pop-in">
            <div className="bg-emerald-50 border-2 border-emerald-200 rounded-3xl p-5 sm:p-6">
              <h2 className="font-display font-bold text-xl sm:text-2xl text-emerald-900 mb-2">
                Materi 4: Bilangan yang Hilang
              </h2>
              <p className="text-base sm:text-lg font-semibold text-slate-700">
                Perhatikan angka di sebelah kiri dan kanan kotak kosong, lalu temukan angka
                yang bersembunyi di tengahnya!
              </p>
            </div>

            <div className="bg-sky-50 border-2 border-sky-200 rounded-3xl p-5 sm:p-8 flex flex-col items-center gap-6">
              <div className="grid grid-cols-5 gap-2 sm:gap-4 w-full max-w-xl">
                {[1, 2, 3, 4, 5].map((num) => {
                  const isMissing = num === 3;
                  return (
                    <div key={num} className="flex flex-col items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          if (isMissing) {
                            onPlayClick();
                            setRevealedMissing((prev) => !prev);
                          }
                        }}
                        className={`w-full aspect-square max-w-[84px] rounded-2xl border-3 flex items-center justify-center font-display font-bold text-3xl sm:text-4xl tabular-nums transition-transform ${
                          isMissing
                            ? revealedMissing
                              ? 'bg-amber-400 border-amber-600 text-slate-900 shadow-[0_6px_0_#d97706] cursor-pointer animate-star-burst'
                              : 'bg-white border-dashed border-orange-500 text-orange-500 cursor-pointer hover:scale-105'
                            : 'bg-sky-500 border-sky-700 text-white shadow-[0_6px_0_#0369a1]'
                        }`}
                      >
                        {isMissing && !revealedMissing ? '?' : num}
                      </button>
                      <ObjectGroup count={num} kind="block" />
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => {
                  onPlayClick();
                  setRevealedMissing((prev) => !prev);
                }}
                className="toy-btn flex items-center gap-2 px-6 py-3 rounded-2xl bg-amber-400 border-2 border-amber-600 text-slate-900 font-display font-bold text-base shadow-[0_4px_0_#d97706] cursor-pointer"
              >
                <Sparkles className="w-5 h-5" />
                <span>{revealedMissing ? 'Sembunyikan Angka 3' : 'Tampilkan Angka yang Hilang'}</span>
              </button>

              <p className="text-center font-display font-bold text-lg sm:text-xl text-slate-800">
                {revealedMissing
                  ? 'Contoh: 1 - 2 - 3 - 4 - 5. Jawabannya adalah 3!'
                  : 'Contoh: 1 - 2 - ... - 4 - 5. Angka berapakah di kotak ?'}
              </p>
            </div>
          </div>
        )}

        {/* Footer nav */}
        <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-4 mt-8 pt-6 border-t-2 border-sky-100">
          <button
            type="button"
            onClick={onBack}
            className="toy-btn flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 border-2 border-slate-300 text-slate-800 font-display font-bold text-base shadow-[0_4px_0_#94a3b8] cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Petunjuk</span>
          </button>

          <button
            type="button"
            onClick={onGoToGame1}
            className="toy-btn flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-b from-orange-400 to-orange-500 text-white font-display font-bold text-lg shadow-[0_5px_0_#c2410c] cursor-pointer"
          >
            <span>Main Game 1: Susun Angkanya!</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
