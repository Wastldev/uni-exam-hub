export type TopicStatus = 'open' | 'in_progress' | 'learned' | 'review';
export type FlashcardRating = 'easy' | 'medium' | 'hard';
export type MathProblemSelfRating = 'mastered' | 'helped' | 'retry';

export interface CodeBlock {
  language: 'c' | 'python' | 'arm' | 'pseudocode' | 'text';
  title?: string;
  code: string;
}

export interface QuickCheck {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface DeepDiveBox {
  id: string;
  title: string;
  badge?: 'Beweis' | 'Deep-Dive' | 'Exkurs' | 'Hintergrund';
  content: string; // Markdown + LaTeX
}

export interface StudySection {
  id: string;
  title: string;
  badge?: 'Definition' | 'Kernaussage' | 'Beispiel' | 'Klausurfalle' | 'Merksatz' | 'Algorithmus' | 'Übung' | 'Kochrezept' | 'Bonusfrage';
  intuitiveIntro?: string; // "Worum geht's eigentlich?" - Alltagsanalogie
  content: string; // Supports Markdown + inline LaTeX ($...$) and block LaTeX ($$...$$)
  formula?: string; // Highlighted standalone block LaTeX formula
  codeBlocks?: CodeBlock[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  deepDives?: DeepDiveBox[];
  examTraps?: string[]; // "Achtung Klausurfalle!"
  bonusTips?: string[]; // "1,0-Bonusfrage / Kniff"
  quickCheck?: QuickCheck;
  keyTakeaway?: string;
}

export interface Flashcard {
  id: string;
  question: string;
  answer: string;
  tag?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  code?: CodeBlock;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface MathProblem {
  id: string;
  title: string;
  difficulty: 'Grundlagen' | 'Klausurniveau' | 'Knifflig';
  question: string; // LaTeX enabled markdown
  shortAnswer?: string | number; // Exact short answer for direct verification
  tolerance?: number; // Numeric tolerance if float
  hints: {
    approach: string; // Hint 1: Ansatz / Formel
    intermediateStep: string; // Hint 2: Zwischenschritt
    fullSolution: string; // Hint 3: Vollständiger schrittweiser Rechenweg
    finalResult: string; // Hint 4: Endergebnis
  };
}

export interface FormulaItem {
  id: string;
  title: string;
  category: 'Grundlagen' | 'Folgen & Reihen' | 'Grenzwerte' | 'Ableitungsregeln' | 'Spezielle Ableitungen' | 'Extrema & Kurvendiskussion' | 'Trigonometrie';
  latex: string;
  description: string;
  example?: string;
}

export interface ExamTopic {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  sourcePdf: string;
  slideRange?: string;
  estimatedMinutes: number;
  summary: string;
  sections: StudySection[];
  flashcards: Flashcard[];
  quiz: QuizQuestion[];
  mathProblems?: MathProblem[];
  formulas?: FormulaItem[];
}

export interface ExamSubject {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  professor: string;
  institution: string;
  semester: string;
  defaultExamDate: string; // YYYY-MM-DD
  accentColor: string;
  description: string;
  isPlaceholder?: boolean;
  topics: ExamTopic[];
  formulas?: FormulaItem[];
}

export interface UserProgressState {
  examDates: Record<string, string>; // examId -> YYYY-MM-DD
  bufferDays: Record<string, number>; // examId -> buffer days before exam
  topicStatus: Record<string, TopicStatus>; // topicId -> status
  flashcardRatings: Record<string, FlashcardRating>; // cardId -> rating
  quizScores: Record<string, { score: number; total: number; lastAttempt: string }>; // topicId -> score
  mathProblemRatings: Record<string, MathProblemSelfRating>; // problemId -> rating ('mastered' | 'helped' | 'retry')
  topicNotes: Record<string, string>; // topicId -> personal notes / questions for prof
  lastActiveSubjectId?: string;
  lastActiveTopicId?: string;
  // Gamification fields
  xp?: number;
  streak?: number;
  lastActiveDate?: string; // YYYY-MM-DD
  dailyGoalXp?: number;
  dailyXpToday?: number;
  dailyXpDate?: string; // YYYY-MM-DD to reset dailyXpToday
  unlockedBadges?: string[];
  soundEnabled?: boolean;
  completedSectionIds?: string[];
  solvedQuickCheckIds?: string[];
}

export type Subject = ExamSubject;
export type Topic = ExamTopic;
