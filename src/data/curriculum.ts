import heroKidsImg from '../assets/images/hero_playground_kids_1798518110364.jpg';
import mascotImg from '../assets/images/mascot_guide_1798518111976.jpg';
import parkBgImg from '../assets/images/hero_bg_park_1798518111184.jpg';
import trophyImg from '../assets/images/trophy_celebration_1798518113429.jpg';
import kidsCheeringImg from '../assets/images/kids_cheering_1798518114622.jpg';
import {
  Game1Level,
  Game2ChoiceQuestion,
  Game2OrderQuestion,
  QuizQuestion,
} from '../types';

export const APP_IDENTITY = {
  title: 'Petualangan Angka Ceria',
  subtitle: 'Ayo Belajar Mengurutkan Bilangan!',
  school: 'SDN Susukanrejo I',
  grade: 'Kelas 1 SD',
  phase: 'Fase A',
  subject: 'Matematika',
  topic: 'Mengurutkan Bilangan',
  year: '2026/2027',
};

export const MEDIA_ASSETS = {
  heroKids: heroKidsImg,
  mascot: mascotImg,
  parkBg: parkBgImg,
  trophy: trophyImg,
  kidsCheering: kidsCheeringImg,
};

export const GAME1_LEVELS: Game1Level[] = [
  {
    level: 1,
    title: 'Level 1',
    instruction: 'Klik angka sesuai urutan dari yang terkecil ke terbesar!',
    numbers: [4, 2, 5, 1, 3],
    answer: [1, 2, 3, 4, 5],
    objectKind: 'apple',
  },
  {
    level: 2,
    title: 'Level 2',
    instruction: 'Susun balok angka berikut dari yang paling kecil!',
    numbers: [9, 6, 10, 7, 8],
    answer: [6, 7, 8, 9, 10],
    objectKind: 'ball',
  },
  {
    level: 3,
    title: 'Level 3',
    instruction: 'Ayo urutkan bilangan ini dari terkecil ke terbesar!',
    numbers: [12, 4, 8, 1, 6],
    answer: [1, 4, 6, 8, 12],
    objectKind: 'butterfly',
  },
  {
    level: 4,
    title: 'Level 4',
    instruction: 'Hebat! Sekarang susun angka 11 sampai 15 dari terkecil!',
    numbers: [15, 11, 14, 13, 12],
    answer: [11, 12, 13, 14, 15],
    objectKind: 'balloon',
  },
  {
    level: 5,
    title: 'Level 5',
    instruction: 'Tantangan terakhir! Urutkan dari yang terkecil ke terbesar!',
    numbers: [19, 7, 20, 14, 3],
    answer: [3, 7, 14, 19, 20],
    objectKind: 'star',
  },
];

export const GAME2_ORDER_QUESTIONS: Game2OrderQuestion[] = [
  {
    id: 'ord-1',
    prompt: 'Klik angka dari yang terbesar ke terkecil!',
    numbers: [8, 3, 6, 2, 5],
    answer: [8, 6, 5, 3, 2],
    objectKind: 'orange',
  },
  {
    id: 'ord-2',
    prompt: 'Susun bola angka dari yang paling besar!',
    numbers: [4, 9, 1, 7, 3],
    answer: [9, 7, 4, 3, 1],
    objectKind: 'ball',
  },
  {
    id: 'ord-3',
    prompt: 'Urutkan bilangan berikut dari terbesar ke terkecil!',
    numbers: [12, 15, 11, 14, 13],
    answer: [15, 14, 13, 12, 11],
    objectKind: 'balloon',
  },
  {
    id: 'ord-4',
    prompt: 'Ayo urutkan mobil angka dari yang terbesar!',
    numbers: [10, 18, 6, 20, 14],
    answer: [20, 18, 14, 10, 6],
    objectKind: 'car',
  },
  {
    id: 'ord-5',
    prompt: 'Hebat! Urutkan angka terakhir ini dari terbesar ke terkecil!',
    numbers: [17, 9, 13, 19, 5],
    answer: [19, 17, 13, 9, 5],
    objectKind: 'star',
  },
];

export const GAME2_BEFORE_AFTER_QUESTIONS: Game2ChoiceQuestion[] = [
  {
    id: 'ba-1',
    mode: 'before',
    prompt: 'Angka sebelum 9 adalah ...',
    displaySequence: [null, 9, 10],
    targetNumber: 9,
    choices: [7, 8, 10],
    answer: 8,
    objectKind: 'apple',
    explanation: 'Sebelum angka 9 adalah angka 8 (8, 9, 10).',
  },
  {
    id: 'ba-2',
    mode: 'after',
    prompt: 'Angka sesudah 6 adalah ...',
    displaySequence: [5, 6, null],
    targetNumber: 6,
    choices: [5, 7, 8],
    answer: 7,
    objectKind: 'ball',
    explanation: 'Sesudah angka 6 adalah angka 7 (5, 6, 7).',
  },
  {
    id: 'ba-3',
    mode: 'before',
    prompt: 'Angka sebelum 14 adalah ...',
    displaySequence: [null, 14, 15],
    targetNumber: 14,
    choices: [13, 15, 12],
    answer: 13,
    objectKind: 'butterfly',
    explanation: 'Sebelum angka 14 adalah angka 13 (13, 14, 15).',
  },
  {
    id: 'ba-4',
    mode: 'after',
    prompt: 'Angka sesudah 11 adalah ...',
    displaySequence: [10, 11, null],
    targetNumber: 11,
    choices: [10, 12, 13],
    answer: 12,
    objectKind: 'balloon',
    explanation: 'Sesudah angka 11 adalah angka 12 (10, 11, 12).',
  },
  {
    id: 'ba-5',
    mode: 'before',
    prompt: 'Angka sebelum 20 adalah ...',
    displaySequence: [null, 20],
    targetNumber: 20,
    choices: [18, 19, 21],
    answer: 19,
    objectKind: 'book',
    explanation: 'Sebelum angka 20 adalah angka 19 (18, 19, 20).',
  },
];

export const GAME2_MISSING_QUESTIONS: Game2ChoiceQuestion[] = [
  {
    id: 'mis-1',
    mode: 'missing',
    prompt: 'Lengkapi angka yang hilang!',
    displaySequence: [11, 12, null, 14, 15],
    choices: [13, 16, 10],
    answer: 13,
    objectKind: 'block',
    explanation: 'Urutan lengkapnya: 11, 12, 13, 14, 15.',
  },
  {
    id: 'mis-2',
    mode: 'missing',
    prompt: 'Angka berapakah yang bersembunyi?',
    displaySequence: [3, 4, 5, null, 7],
    choices: [6, 8, 2],
    answer: 6,
    objectKind: 'banana',
    explanation: 'Urutan lengkapnya: 3, 4, 5, 6, 7.',
  },
  {
    id: 'mis-3',
    mode: 'missing',
    prompt: 'Ayo temukan angka yang hilang!',
    displaySequence: [7, null, 9, 10, 11],
    choices: [6, 8, 12],
    answer: 8,
    objectKind: 'pencil',
    explanation: 'Urutan lengkapnya: 7, 8, 9, 10, 11.',
  },
  {
    id: 'mis-4',
    mode: 'missing',
    prompt: 'Bilangan yang tepat untuk kotak kosong adalah ...',
    displaySequence: [15, 16, 17, 18, null],
    choices: [19, 20, 14],
    answer: 19,
    objectKind: 'car',
    explanation: 'Urutan lengkapnya: 15, 16, 17, 18, 19.',
  },
  {
    id: 'mis-5',
    mode: 'missing',
    prompt: 'Angka berapakah sebelum deretan ini?',
    displaySequence: [null, 10, 11, 12, 13],
    choices: [8, 9, 14],
    answer: 9,
    objectKind: 'star',
    explanation: 'Urutan lengkapnya: 9, 10, 11, 12, 13.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    category: 'Terkecil ke Terbesar',
    prompt: 'Urutan bilangan 5, 2, 4, 1, 3 dari yang terkecil ke terbesar adalah ...',
    hint: 'Mulai dari angka yang paling kecil!',
    visual: { type: 'blocks', numbers: [5, 2, 4, 1, 3], direction: 'asc' },
    options: [
      { id: 'a', label: '1, 2, 3, 4, 5' },
      { id: 'b', label: '5, 4, 3, 2, 1' },
      { id: 'c', label: '2, 1, 3, 4, 5' },
      { id: 'd', label: '1, 3, 2, 4, 5' },
    ],
    correctOptionId: 'a',
    explanation: 'Dari terkecil ke terbesar: 1, 2, 3, 4, 5.',
  },
  {
    id: 2,
    category: 'Terbesar ke Terkecil',
    prompt: 'Urutan bilangan 7, 10, 6, 9, 8 dari yang terbesar ke terkecil adalah ...',
    hint: 'Cari angka yang paling besar dulu!',
    visual: { type: 'blocks', numbers: [7, 10, 6, 9, 8], direction: 'desc' },
    options: [
      { id: 'a', label: '6, 7, 8, 9, 10' },
      { id: 'b', label: '10, 9, 8, 7, 6' },
      { id: 'c', label: '10, 8, 9, 7, 6' },
      { id: 'd', label: '9, 10, 8, 7, 6' },
    ],
    correctOptionId: 'b',
    explanation: 'Dari terbesar ke terkecil: 10, 9, 8, 7, 6.',
  },
  {
    id: 3,
    category: 'Bilangan Sebelum',
    prompt: 'Bilangan yang tepat sebelum angka 12 adalah ...',
    hint: 'Mundur satu langkah dari 12.',
    visual: { type: 'number_line', sequence: [10, null, 12, 13], target: 12, direction: 'before' },
    options: [
      { id: 'a', label: '10' },
      { id: 'b', label: '11' },
      { id: 'c', label: '13' },
      { id: 'd', label: '14' },
    ],
    correctOptionId: 'b',
    explanation: 'Satu angka sebelum 12 adalah 11.',
  },
  {
    id: 4,
    category: 'Bilangan Sesudah',
    prompt: 'Bilangan yang tepat sesudah angka 16 adalah ...',
    hint: 'Maju satu langkah dari 16.',
    visual: { type: 'number_line', sequence: [15, 16, null, 18], target: 16, direction: 'after' },
    options: [
      { id: 'a', label: '15' },
      { id: 'b', label: '17' },
      { id: 'c', label: '18' },
      { id: 'd', label: '14' },
    ],
    correctOptionId: 'b',
    explanation: 'Satu angka sesudah 16 adalah 17.',
  },
  {
    id: 5,
    category: 'Bilangan yang Hilang',
    prompt: 'Lengkapi barisan bilangan berikut: 8 - 9 - ... - 11 - 12',
    hint: 'Angka di antara 9 dan 11 adalah ...',
    visual: { type: 'sequence', sequence: [8, 9, null, 11, 12] },
    options: [
      { id: 'a', label: '7' },
      { id: 'b', label: '10' },
      { id: 'c', label: '13' },
      { id: 'd', label: '14' },
    ],
    correctOptionId: 'b',
    explanation: 'Bilangan di antara 9 dan 11 adalah 10.',
  },
  {
    id: 6,
    category: 'Pilih Susunan Benar',
    prompt: 'Manakah susunan balon angka dari terkecil ke terbesar yang benar?',
    hint: 'Pastikan setiap angka makin besar ke kanan!',
    visual: { type: 'balloons', numbers: [11, 13, 15, 17] },
    options: [
      { id: 'a', label: '14 - 16 - 15 - 17' },
      { id: 'b', label: '12 - 11 - 13 - 14' },
      { id: 'c', label: '11 - 13 - 15 - 17' },
      { id: 'd', label: '18 - 16 - 14 - 12' },
    ],
    correctOptionId: 'c',
    explanation: 'Susunan 11, 13, 15, 17 bertambah besar secara urut.',
  },
  {
    id: 7,
    category: 'Urutan Gambar Benda',
    prompt: 'Hitung apel di keranjang A, B, dan C! Urutan dari yang paling sedikit ke paling banyak adalah ...',
    hint: 'Hitung pelan-pelan setiap apel pada tiap keranjang.',
    visual: {
      type: 'baskets',
      baskets: [
        { label: 'A', count: 5, color: '#f97316' },
        { label: 'B', count: 2, color: '#0ea5e9' },
        { label: 'C', count: 4, color: '#8b5cf6' },
      ],
    },
    options: [
      { id: 'a', label: 'A - B - C' },
      { id: 'b', label: 'B - C - A' },
      { id: 'c', label: 'C - B - A' },
      { id: 'd', label: 'A - C - B' },
    ],
    correctOptionId: 'b',
    explanation: 'Keranjang B (2 apel), C (4 apel), lalu A (5 apel). Jadi B - C - A.',
  },
  {
    id: 8,
    category: 'Bilangan Terkecil',
    prompt: 'Dari mobil mainan bernomor 15, 9, 18, dan 12, bilangan yang paling kecil adalah ...',
    hint: 'Cari angka yang hanya punya satu angka (satuan)!',
    visual: {
      type: 'cars',
      cards: [
        { value: 15, color: '#ef4444' },
        { value: 9, color: '#0ea5e9' },
        { value: 18, color: '#10b981' },
        { value: 12, color: '#f59e0b' },
      ],
    },
    options: [
      { id: 'a', label: '15' },
      { id: 'b', label: '18' },
      { id: 'c', label: '12' },
      { id: 'd', label: '9' },
    ],
    correctOptionId: 'd',
    explanation: 'Di antara 15, 9, 18, dan 12, bilangan terkecil adalah 9.',
  },
  {
    id: 9,
    category: 'Bilangan Terbesar',
    prompt: 'Dari kupu-kupu bernomor 14, 19, 11, dan 16, bilangan yang paling besar adalah ...',
    hint: 'Bandingkan angka satuannya di belakang angka 1.',
    visual: {
      type: 'butterflies',
      cards: [
        { value: 14, color: '#ec4899' },
        { value: 19, color: '#8b5cf6' },
        { value: 11, color: '#06b6d4' },
        { value: 16, color: '#f97316' },
      ],
    },
    options: [
      { id: 'a', label: '14' },
      { id: 'b', label: '16' },
      { id: 'c', label: '19' },
      { id: 'd', label: '11' },
    ],
    correctOptionId: 'c',
    explanation: 'Di antara 14, 19, 11, dan 16, bilangan terbesar adalah 19.',
  },
  {
    id: 10,
    category: 'Soal Cerita',
    prompt: 'Budi punya 4 pensil, Ani punya 7 pensil, dan Dodi punya 2 pensil. Urutan nama anak dari yang punya pensil paling banyak ke paling sedikit adalah ...',
    hint: 'Siapa yang pensilnya paling banyak?',
    visual: {
      type: 'story_pencils',
      story: [
        { name: 'Budi', count: 4, color: '#3b82f6' },
        { name: 'Ani', count: 7, color: '#ec4899' },
        { name: 'Dodi', count: 2, color: '#10b981' },
      ],
    },
    options: [
      { id: 'a', label: 'Dodi - Budi - Ani' },
      { id: 'b', label: 'Ani - Budi - Dodi' },
      { id: 'c', label: 'Budi - Ani - Dodi' },
      { id: 'd', label: 'Ani - Dodi - Budi' },
    ],
    correctOptionId: 'b',
    explanation: 'Ani (7 pensil), Budi (4 pensil), lalu Dodi (2 pensil). Jadi Ani - Budi - Dodi.',
  },
];

export function getPredicate(score: number): {
  label: string;
  message: string;
  showTrophy: boolean;
  stars: number;
  colorClass: string;
} {
  if (score >= 90) {
    return {
      label: 'Sangat Hebat!',
      message: 'Luar biasa! Kamu sudah sangat pintar mengurutkan bilangan 1 sampai 20. Terus semangat belajar ya!',
      showTrophy: true,
      stars: 5,
      colorClass: 'text-emerald-700 bg-emerald-100 border-emerald-300',
    };
  }
  if (score >= 80) {
    return {
      label: 'Hebat!',
      message: 'Kerja bagus sekali! Kamu sudah hampir sempurna. Sedikit latihan lagi pasti bisa dapat 100!',
      showTrophy: true,
      stars: 4,
      colorClass: 'text-sky-700 bg-sky-100 border-sky-300',
    };
  }
  if (score >= 70) {
    return {
      label: 'Bagus!',
      message: 'Bagus sekali! Kamu sudah memahami banyak soal. Yuk berlatih lagi supaya makin jago!',
      showTrophy: true,
      stars: 3,
      colorClass: 'text-indigo-700 bg-indigo-100 border-indigo-300',
    };
  }
  if (score >= 60) {
    return {
      label: 'Tetap Semangat!',
      message: 'Tidak apa-apa, kamu sudah berusaha dengan baik! Coba buka lagi halaman Ayo Belajar lalu ulangi ya!',
      showTrophy: false,
      stars: 2,
      colorClass: 'text-amber-700 bg-amber-100 border-amber-300',
    };
  }
  return {
    label: 'Ayo Belajar Lagi!',
    message: 'Jangan menyerah ya, teman pintar! Ayo kita belajar pelan-pelan lagi dan coba permainan angkanya.',
    showTrophy: false,
    stars: 1,
    colorClass: 'text-orange-700 bg-orange-100 border-orange-300',
  };
}

export const NUMBER_BLOCK_COLORS = [
  { bg: 'bg-sky-400', border: 'border-sky-600', shadow: 'shadow-[0_6px_0_#0284c7]', text: 'text-white' },
  { bg: 'bg-amber-400', border: 'border-amber-600', shadow: 'shadow-[0_6px_0_#d97706]', text: 'text-slate-900' },
  { bg: 'bg-emerald-400', border: 'border-emerald-600', shadow: 'shadow-[0_6px_0_#059669]', text: 'text-white' },
  { bg: 'bg-orange-400', border: 'border-orange-600', shadow: 'shadow-[0_6px_0_#ea580c]', text: 'text-white' },
  { bg: 'bg-purple-400', border: 'border-purple-600', shadow: 'shadow-[0_6px_0_#7c3aed]', text: 'text-white' },
  { bg: 'bg-pink-400', border: 'border-pink-600', shadow: 'shadow-[0_6px_0_#db2777]', text: 'text-white' },
];
