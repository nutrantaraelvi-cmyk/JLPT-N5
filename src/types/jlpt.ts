export type NavTab = 'hari-ini' | 'materi' | 'latihan' | 'progres' | 'simulasi';

export type ChapterStatus = 'selesai' | 'sedang dipelajari' | 'belum dibuka';

export type SkillCategory = 'vocab' | 'grammar' | 'reading' | 'listening';

export interface GrammarPattern {
  title: string;
  japaneseLabel: string;
  formula: string;
  exampleJp: string;
  exampleId: string;
}

export interface VocabItem {
  jp: string;
  kana?: string;
  romaji: string;
  meaning: string;
  type?: string;
}

export interface KanjiItem {
  char: string;
  meaning: string;
  onyomi: string;
  kunyomi: string;
  example: string;
}

export interface ChapterData {
  id: number;
  kanjiTitle: string;
  kanaTitle: string;
  title: string;
  summary: string;
  shortDesc: string;
  tagJp: string;
  durationMinutes: number;
  bookPdfPage: number;
  classPdfPage: number;
  vocabCount: number;
  kanjiCount: number;
  patterns: GrammarPattern[];
  exampleSentenceJp: string;
  exampleSentenceId: string;
  vocabulary: VocabItem[];
  kanji: KanjiItem[];
  tip: string;
  grammarNotes: string[];
}

export interface QuizOption {
  label: string;
  text: string;
  subtext?: string;
}

export interface QuizQuestion {
  id: string;
  category: SkillCategory;
  chapterId: number;
  chapterLabel: string;
  chapterJp?: string;
  promptLabel: string;
  passageJp?: string;
  passageId?: string;
  questionJp: string;
  blankBefore?: string;
  blankAfter?: string;
  questionId: string;
  audioScriptJp?: string;
  audioDurationLabel?: string;
  options: QuizOption[];
  correctIndex: number;
  explanationTitle: string;
  explanationBody: string;
  vocabBreakdown?: { jp: string; id: string }[];
}

export interface ReviewItem {
  id: string;
  category: SkillCategory;
  categoryLabel: string;
  chapterLabel: string;
  promptJp: string;
  kanjiBig?: string;
  kanjiHint?: string;
  promptId: string;
  audioScriptJp?: string;
  audioDialogLabel?: string;
  options: { label: string; text: string }[];
  correctIndex: number;
  explanationCorrectLabel: string;
  explanationBody: string;
  solved?: boolean;
}

export type SimulationModeId = 'vocab' | 'grammar-reading' | 'listening' | 'full';

export interface SimulationMode {
  id: SimulationModeId;
  bagianLabel: string;
  kanjiChar: string;
  title: string;
  subtitleJp: string;
  minutes: number;
  questionCountDisplay: number;
  description: string;
  highlights?: string[];
}

export interface SimulationAttemptRecord {
  id: string;
  dateLabel: string;
  modeTitle: string;
  scaledScore: number;
  totalCorrect: number;
  totalQuestions: number;
  passed: boolean;
}

export interface StudySchedule {
  examDate: string;
  dailyMinutes: 20 | 30 | 45;
  lastLesson: number;
}
