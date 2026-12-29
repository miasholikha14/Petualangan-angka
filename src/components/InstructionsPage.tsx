import React from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Gamepad2, PenTool, Star } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/curriculum';
import { SafeImage } from './Illustrations';

interface InstructionsPageProps {
  studentName: string;
  onBack: () => void;
  onStartLearn: () => void;
}

const STEPS = [
  {
    number: '1',
    title: 'Ayo Belajar',
    desc: 'Lihat contoh mengurutkan bilangan bersama gambar benda yang lucu.',
    bg: 'bg-sky-50 border-sky-200',
    badge: 'bg-sky-500 text-white',
    icon: BookOpen,
  },
  {
    number: '2',
    title: 'Game 1: Susun Angka',
    desc: 'Klik balok angka dari terkecil ke terbesar. Ada 5 level seru!',
    bg: 'bg-emerald-50 border-emerald-200',
    badge: 'bg-emerald-500 text-white',
    icon: Gamepad2,
  },
  {
    number: '3',
    title: 'Game 2: Tantangan',
    desc: 'Urutkan dari terbesar, tebak sebelum/sesudah, dan isi angka hilang.',
    bg: 'bg-amber-50 border-amber-200',
    badge: 'bg-amber-500 text-white',
    icon: Star,
  },
  {
    number: '4',
    title: 'Latihan 10 Soal',
    desc: 'Jawab semua soal dengan teliti, lalu lihat nilai dan pialamu!',
    bg: 'bg-purple-50 border-purple-200',
    badge: 'bg-purple-500 text-white',
    icon: PenTool,
  },
];

export function InstructionsPage({ studentName, onBack, onStartLearn }: InstructionsPageProps) {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10 animate-pop-in">
      <div className="bg-white/95 backdrop-blur-sm rounded-[2rem] p-6 sm:p-10 border-2 border-sky-200 toy-card">
        <div className="flex flex-col md:flex-row items-center gap-6 mb-8">
          <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-3xl overflow-hidden border-4 border-amber-300 shadow-lg shrink-0 bg-sky-100 animate-float-slow">
            <SafeImage
              src={MEDIA_ASSETS.mascot}
              alt="Maskot pemandu belajar angka"
              className="w-full h-full object-cover"
              fallbackEmoji="8"
            />
          </div>

          <div className="flex-1 text-center md:text-left">
            <p className="text-sm font-bold text-orange-600 mb-1">
              Petunjuk Belajar
            </p>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-sky-900 mb-4">
              Halo, {studentName || 'teman-teman'}!
            </h1>
            <div className="bg-sky-50 border-2 border-sky-200 rounded-2xl p-4 sm:p-5 space-y-2 text-base sm:text-lg font-bold text-slate-700 leading-relaxed">
              <p>Hari ini kita akan bermain sambil belajar mengurutkan bilangan.</p>
              <p className="text-sky-800">
                Ayo belajar bersama! Perhatikan angka, pilih jawaban yang benar, dan
                kumpulkan bintang sebanyak-banyaknya!
              </p>
            </div>
          </div>
        </div>

        {/* 4 Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className={`rounded-2xl border-2 p-4 flex flex-col gap-2 ${step.bg}`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`w-9 h-9 rounded-xl font-display font-bold text-lg flex items-center justify-center ${step.badge}`}
                  >
                    {step.number}
                  </span>
                  <Icon className="w-5 h-5 text-slate-600" />
                </div>
                <h2 className="font-display font-bold text-lg text-slate-900 mt-1">
                  {step.title}
                </h2>
                <p className="text-sm font-semibold text-slate-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-2">
          <button
            type="button"
            onClick={onBack}
            className="toy-btn flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-slate-100 hover:bg-slate-200 border-2 border-slate-300 text-slate-800 font-display font-bold text-lg shadow-[0_4px_0_#94a3b8] cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>KEMBALI</span>
          </button>

          <button
            type="button"
            onClick={onStartLearn}
            className="toy-btn flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-b from-emerald-400 to-emerald-500 text-white font-display font-bold text-xl shadow-[0_6px_0_#047857] cursor-pointer"
          >
            <span>MULAI BELAJAR</span>
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
