import React, { useState } from 'react';
import { ArrowRight, Play, RotateCcw, Star } from 'lucide-react';
import { APP_IDENTITY, MEDIA_ASSETS } from '../data/curriculum';
import { NumberLogoMark, SafeImage } from './Illustrations';

interface HomePageProps {
  studentName: string;
  hasSavedProgress: boolean;
  onStartAdventure: (name: string) => void;
  onResume: () => void;
  onResetAll: () => void;
}

export function HomePage({
  studentName,
  hasSavedProgress,
  onStartAdventure,
  onResume,
  onResetAll,
}: HomePageProps) {
  const [nameInput, setNameInput] = useState(studentName);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nameInput.trim();
    if (!trimmed) {
      setError('Yuk, tulis nama kamu dulu sebelum bermain!');
      return;
    }
    setError('');
    onStartAdventure(trimmed);
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 animate-pop-in">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Left: Welcome & Name Form */}
        <div className="lg:col-span-6 bg-white/95 backdrop-blur-sm rounded-[2rem] p-6 sm:p-8 border-2 border-sky-200 toy-card flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <NumberLogoMark size={52} />
              <div>
                <p className="font-display font-bold text-sm sm:text-base text-sky-700 tracking-wide">
                  {APP_IDENTITY.school.toUpperCase()}
                </p>
                <p className="text-xs sm:text-sm font-bold text-slate-500">
                  {APP_IDENTITY.subject} · {APP_IDENTITY.grade} · {APP_IDENTITY.year}
                </p>
              </div>
            </div>

            <h1 className="font-display font-bold text-3xl sm:text-5xl text-sky-900 leading-[1.08] tracking-tight mb-3 text-balance">
              PETUALANGAN <span className="text-orange-500">ANGKA</span>{' '}
              <span className="text-emerald-600">CERIA</span>
            </h1>

            <p className="text-lg sm:text-xl font-bold text-purple-700 mb-2">
              {APP_IDENTITY.subtitle}
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
              Belajar mengurutkan bilangan 1 sampai 20 dengan bermain balok angka,
              menjawab tantangan seru, dan mengumpulkan bintang!
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="student-name"
                className="block font-display font-bold text-base sm:text-lg text-slate-800 mb-2"
              >
                Siapa namamu?
              </label>
              <input
                id="student-name"
                type="text"
                value={nameInput}
                onChange={(e) => {
                  setNameInput(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Tulis nama lengkapmu di sini..."
                maxLength={40}
                autoComplete="name"
                className={`w-full px-5 py-4 text-lg font-bold rounded-2xl border-3 bg-sky-50/70 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white transition-colors ${
                  error
                    ? 'border-rose-400 focus:border-rose-500'
                    : 'border-sky-300 focus:border-sky-500'
                }`}
              />
              {error && (
                <p role="alert" className="mt-2 text-sm font-bold text-rose-600 animate-shake-gentle">
                  {error}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="toy-btn w-full flex items-center justify-center gap-3 px-6 py-4 rounded-2xl bg-gradient-to-b from-orange-400 to-orange-500 hover:from-orange-400 hover:to-orange-600 text-white font-display font-bold text-lg sm:text-xl shadow-[0_6px_0_#c2410c] cursor-pointer"
            >
              <Play className="w-6 h-6 fill-white shrink-0" />
              <span>MULAI PETUALANGAN</span>
              <ArrowRight className="w-5 h-5 shrink-0" />
            </button>
          </form>

          {hasSavedProgress && studentName && (
            <div className="mt-5 pt-4 border-t-2 border-dashed border-sky-200 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={onResume}
                className="toy-btn flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-100 text-emerald-800 border-2 border-emerald-300 font-bold text-sm cursor-pointer"
              >
                <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                <span>Lanjutkan ({studentName})</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setNameInput('');
                  onResetAll();
                }}
                className="toy-btn flex items-center gap-1.5 px-3 py-2 rounded-xl text-slate-600 hover:bg-rose-50 hover:text-rose-700 font-bold text-sm cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Mulai dari Awal</span>
              </button>
            </div>
          )}
        </div>

        {/* Right: Hero 3D Illustration */}
        <div className="lg:col-span-6 relative flex flex-col gap-4">
          <div className="relative flex-1 rounded-[2rem] overflow-hidden border-4 border-white shadow-[0_14px_32px_-8px_rgba(14,116,144,0.28)] min-h-[280px] sm:min-h-[360px]">
            <SafeImage
              src={MEDIA_ASSETS.heroKids}
              alt="Siswa kelas 1 SD berseragam merah putih bermain balok angka 1 sampai 5 di taman"
              className="w-full h-full object-cover"
              fallbackEmoji="1 2 3 4 5"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-sky-950/75 via-sky-950/25 to-transparent p-5 flex items-end justify-between gap-3">
              <div>
                <p className="font-display font-bold text-white text-lg sm:text-xl leading-tight">
                  Materi: Mengurutkan Bilangan
                </p>
                <p className="text-sky-100 text-xs sm:text-sm font-bold">
                  Bilangan 1 sampai 20 · {APP_IDENTITY.phase}
                </p>
              </div>
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-3 border-white shadow-lg shrink-0 animate-float-slow bg-sky-100">
                <SafeImage
                  src={MEDIA_ASSETS.mascot}
                  alt="Maskot angka ceria"
                  className="w-full h-full object-cover"
                  fallbackEmoji="8"
                />
              </div>
            </div>
          </div>

          {/* 3 quick info tiles */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-amber-100/95 border-2 border-amber-300 rounded-2xl p-3 text-center">
              <p className="font-display font-bold text-xl sm:text-2xl text-amber-800 tabular-nums">4</p>
              <p className="text-xs sm:text-sm font-bold text-amber-900">Materi Seru</p>
            </div>
            <div className="bg-emerald-100/95 border-2 border-emerald-300 rounded-2xl p-3 text-center">
              <p className="font-display font-bold text-xl sm:text-2xl text-emerald-800 tabular-nums">2</p>
              <p className="text-xs sm:text-sm font-bold text-emerald-900">Game Angka</p>
            </div>
            <div className="bg-purple-100/95 border-2 border-purple-300 rounded-2xl p-3 text-center">
              <p className="font-display font-bold text-xl sm:text-2xl text-purple-800 tabular-nums">10</p>
              <p className="text-xs sm:text-sm font-bold text-purple-900">Latihan Soal</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
