export type PageId =
  | 'home'
  | 'instructions'
  | 'learn'
  | 'game1'
  | 'game2'
  | 'quiz'
  | 'results';

export type Game2TabId = 'terbesar' | 'sebelum_sesudah' | 'hilang';

export type ObjectKind =
  | 'apple'
  | 'orange'
  | 'banana'
  | 'ball'
  | 'butterfly'
  | 'balloon'
  | 'car'
  | 'pencil'
  | 'book'
  | 'block'
  | 'star';

export interface Game1Level {
  level: number;
  title: string;
  instruction: string;
  numbers: number[];
  answer: number[];
  objectKind: ObjectKind;
}

export interface Game2OrderQuestion {
  id: string;
  prompt: string;
  numbers: number[];
  answer: number[];
  objectKind: ObjectKind;
}

export interface Game2ChoiceQuestion {
  id: string;
  mode: 'before' | 'after' | 'missing';
  prompt: string;
  displaySequence: (number | null)[];
  targetNumber?: number;
  choices: number[];
  answer: number;
  objectKind: ObjectKind;
  explanation: string;
}

export interface BasketGroup {
  label: string;
  count: number;
  color: string;
}

export interface NumberCardVisual {
  value: number;
  color: string;
}

export interface StoryItem {
  name: string;
  count: number;
  color: string;
}

export interface QuizVisual {
  type:
    | 'blocks'
    | 'number_line'
    | 'balloons'
    | 'baskets'
    | 'cars'
    | 'butterflies'
    | 'story_pencils'
    | 'sequence';
  numbers?: number[];
  sequence?: (number | null)[];
  target?: number;
  direction?: 'before' | 'after' | 'asc' | 'desc';
  baskets?: BasketGroup[];
  cards?: NumberCardVisual[];
  story?: StoryItem[];
}

export interface QuizOption {
  id: string;
  label: string;
}

export interface QuizQuestion {
  id: number;
  category: string;
  prompt: string;
  hint: string;
  visual: QuizVisual;
  options: QuizOption[];
  correctOptionId: string;
  explanation: string;
}

export interface PersistedProgress {
  studentName: string;
  soundEnabled: boolean;
  visitedLearnModules: number[];
  game1CompletedLevels: number[];
  game1Stars: number;
  game2OrderCompleted: number[];
  game2BeforeAfterAnswers: Record<string, { selected: number; correct: boolean }>;
  game2MissingAnswers: Record<string, { selected: number; correct: boolean }>;
  quizAnswers: Record<number, string>;
  quizCurrentIndex: number;
  quizSubmitted: boolean;
}
