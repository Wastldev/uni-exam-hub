export type TopicStatus = 'open' | 'in_progress' | 'learned' | 'review';
export type FlashcardRating = 'easy' | 'medium' | 'hard';

export interface CodeBlock {
  language: 'c' | 'python' | 'arm' | 'pseudocode' | 'text';
  title?: string;
  code: string;
}

export interface StudySection {
  id: string;
  title: string;
  badge?: 'Definition' | 'Kernaussage' | 'Beispiel' | 'Klausurfalle' | 'Merksatz' | 'Algorithmus' | 'Übung';
  content: string; // Supports Markdown + inline LaTeX ($...$) and block LaTeX ($$...$$)
  formula?: string; // Highlighted standalone block LaTeX formula
  codeBlocks?: CodeBlock[];
  table?: {
    headers: string[];
    rows: string[][];
  };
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
}

export interface UserProgressState {
  examDates: Record<string, string>; // examId -> YYYY-MM-DD
  bufferDays: Record<string, number>; // examId -> buffer days before exam
  topicStatus: Record<string, TopicStatus>; // topicId -> status
  flashcardRatings: Record<string, FlashcardRating>; // cardId -> rating
  quizScores: Record<string, { score: number; total: number; lastAttempt: string }>; // topicId -> score
  topicNotes: Record<string, string>; // topicId -> personal notes / questions for prof
  lastActiveSubjectId?: string;
  lastActiveTopicId?: string;
}

export type Subject = ExamSubject;
export type Topic = ExamTopic;
