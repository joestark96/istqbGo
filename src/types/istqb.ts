export type QuestionType = 
  | 'multiple-choice'
  | 'matching-pairs'
  | 'word-bank'
  | 'true-false'
  | 'bva-puzzle';

export type KLevel = 'K1' | 'K2' | 'K3'; // ISTQB Knowledge levels

export interface BaseQuestion {
  id: string;
  type: QuestionType;
  prompt: string;
  context?: string;
  explanation: string; // Explicación oficial según el Syllabus ISTQB v4.0
  kLevel?: KLevel;
}

export interface MultipleChoiceQuestion extends BaseQuestion {
  type: 'multiple-choice' | 'true-false';
  options: string[];
  correctIndex: number;
}

export interface MatchingPair {
  id: string;
  left: string;
  right: string;
}

export interface MatchingQuestion extends BaseQuestion {
  type: 'matching-pairs';
  pairs: MatchingPair[];
}

export interface WordBankQuestion extends BaseQuestion {
  type: 'word-bank';
  correctSequence: string[];
  bankOptions: string[];
  preText?: string;
  postText?: string;
}

export interface BvaPuzzleQuestion extends BaseQuestion {
  type: 'bva-puzzle';
  rangeDescription: string;
  min: number;
  max: number;
  targetValues: number[]; // valores que representan los límites correctos (ej: min-1, min, max, max+1)
  options: number[];
}

export type Question = 
  | MultipleChoiceQuestion 
  | MatchingQuestion 
  | WordBankQuestion 
  | BvaPuzzleQuestion;

export interface Lesson {
  id: string;
  unitId: string;
  title: string;
  subtitle: string;
  icon: string;
  xpReward: number;
  gemReward: number;
  questions: Question[];
}

export interface Unit {
  id: string;
  number: number;
  title: string;
  subtitle?: string;
  description?: string;
  color: string; // ej: '#58CC02'
  darkColor: string; // ej: '#46A302'
  lessons: Lesson[];
}

export interface UserProgress {
  xp: number;
  gems: number;
  hearts: number;
  maxHearts: number;
  lastHeartRegen: number; // timestamp
  streakDays: number;
  lastActiveDate: string; // YYYY-MM-DD
  completedLessons: Record<string, { stars: number; highAccuracy: number; completedAt: string }>;
  unlockedUnits: string[];
  currentLeague: 'Bronce' | 'Plata' | 'Oro' | 'Zafiro' | 'Diamante';
  leaguePoints: number;
  badges: string[];
  darkMode?: boolean;
  examAttempts: {
    date: string;
    score: number;
    total: number;
    passed: boolean;
    durationMinutes: number;
  }[];
}

export interface GlossaryTerm {
  id: string;
  termEs: string;
  termEn: string;
  definition: string;
  category: 'Fundamentos' | 'SDLC' | 'Pruebas Estáticas' | 'Técnicas' | 'Gestión' | 'Herramientas';
  kLevel: KLevel;
  example?: string;
}
