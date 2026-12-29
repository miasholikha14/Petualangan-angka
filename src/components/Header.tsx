import React, { useState } from 'react';
import {
  BookOpen,
  Gamepad2,
  HelpCircle,
  Home,
  Menu,
  PenTool,
  Star,
  Trophy,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { PageId } from '../types';
import { NumberLogoMark } from './Illustrations';

interface HeaderProps {
  currentPage: PageId;
  studentName: string;
  soundEnabled: boolean;
  totalStars: number;
  onNavigate: (page: PageId) => void;
  onToggleSound: () => void;
}

const NAV_ITEMS: { id: PageId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'instructions', label: 'Petunjuk', icon: HelpCircle },
  { id: 'learn', label: 'Belajar', icon: BookOpen },
  { id: 'game1', label: 'Game 1', icon: Gamepad2 },
  { id: 'game2', label: 'Game 2', icon: Star },
  { id: 'quiz', label: 'Latihan', icon: PenTool },
  { id: 'results', label: 'Hasil', icon: Trophy },
];

export function Header({
  currentPage,
  studentName,
  soundEnabled,
  totalStars,
  onNavigate,
  onToggleSound,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (page: PageId) => {
    setMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b-2 border-sky-200/80 shadow-sm">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Zone 1: Brand mark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 shrink-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-xl pr-1"
          aria-label="Kembali ke Beranda Petualangan Angka Ceria"
        >
          <NumberLogoMark size={38} />
          <span className="font-display font-bold text-lg sm:text-xl text-sky-900 whitespace-nowrap leading-none">
            Angka Ceria
          </span>
        </button>

        {/* Zone 2: Desktop single-line nav */}
        <nav className="hidden lg:flex items-center gap-1.5" aria-label="Menu utama">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`toy-btn flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-sky-500 text-white shadow-[0_3px_0_#0284c7]'
                    : 'text-slate-700 hover:bg-sky-100 hover:text-sky-900'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Stars, Sound & Mobile menu */}
        <div className="flex items-center gap-2 shrink-0">
          {studentName && (
            <div
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-100 border border-amber-300 text-amber-900 font-display font-bold text-sm tabular-nums whitespace-nowrap"
              title={`Bintang terkumpul oleh ${studentName}`}
            >
              <Star className="w-4 h-4 text-amber-500 fill-amber-400 shrink-0" />
              <span>{totalStars}</span>
            </div>
          )}

          <button
            type="button"
            onClick={onToggleSound}
            className={`toy-btn flex items-center justify-center w-10 h-10 rounded-xl border-2 cursor-pointer shrink-0 ${
              soundEnabled
                ? 'bg-emerald-100 border-emerald-300 text-emerald-700'
                : 'bg-slate-100 border-slate-300 text-slate-500'
            }`}
            aria-label={soundEnabled ? 'Matikan suara' : 'Nyalakan suara'}
            title={soundEnabled ? 'Suara aktif' : 'Suara mati'}
          >
            {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden toy-btn flex items-center justify-center w-10 h-10 rounded-xl bg-sky-100 border-2 border-sky-300 text-sky-800 cursor-pointer shrink-0"
            aria-label={menuOpen ? 'Tutup menu' : 'Buka menu navigasi'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-sky-100 px-4 py-3 shadow-lg">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 max-w-2xl mx-auto">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className={`flex items-center gap-2 px-3 py-3 rounded-xl font-bold text-sm cursor-pointer ${
                currentPage === 'home'
                  ? 'bg-sky-500 text-white'
                  : 'bg-sky-50 text-sky-900 hover:bg-sky-100'
              }`}
            >
              <Home className="w-4 h-4 shrink-0" />
              <span>Beranda</span>
            </button>
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`flex items-center gap-2 px-3 py-3 rounded-xl font-bold text-sm cursor-pointer ${
                    active
                      ? 'bg-sky-500 text-white'
                      : 'bg-sky-50 text-sky-900 hover:bg-sky-100'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
          {studentName && (
            <div className="mt-3 pt-2 border-t border-sky-100 flex items-center justify-between text-xs font-bold text-slate-600 px-1">
              <span>Siswa: {studentName}</span>
              <span className="flex items-center gap-1 text-amber-700 tabular-nums">
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                {totalStars} Bintang
              </span>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
