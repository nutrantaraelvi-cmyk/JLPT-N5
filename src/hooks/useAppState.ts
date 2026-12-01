import { useCallback, useEffect, useState } from 'react';
import { INITIAL_REVIEW_ITEMS } from '../data/questions';
import {
  NavTab,
  QuizQuestion,
  ReviewItem,
  SimulationAttemptRecord,
  SkillCategory,
  StudySchedule
} from '../types/jlpt';

export interface LatihanLaunchConfig {
  mode: SkillCategory | 'mixed' | 'chapter';
  chapterId?: number;
  customQuestions?: QuizQuestion[];
  title?: string;
  nonce: number;
}

export interface PersistentAppState {
  schedule: StudySchedule;
  completedChapters: number[];
  activeChapterId: number;
  todayAnsweredCount: number;
  missedSessionsResolved: boolean;
  todayGoalCompleted: boolean;
  streakDays: number;
  vocabMastered: number;
  kanjiMastered: number;
  skillScores: Record<SkillCategory, { correct: number; total: number }>;
  reviewItems: ReviewItem[];
  simulationHistory: SimulationAttemptRecord[];
}

const STORAGE_KEY = 'belajar_jlpt_n5_state_v1';

const DEFAULT_STATE: PersistentAppState = {
  schedule: {
    examDate: '1 Desember 2024',
    dailyMinutes: 20,
    lastLesson: 6
  },
  completedChapters: [1, 2, 3, 4, 5],
  activeChapterId: 6,
  todayAnsweredCount: 4,
  missedSessionsResolved: false,
  todayGoalCompleted: false,
  streakDays: 14,
  vocabMastered: 340,
  kanjiMastered: 42,
  skillScores: {
    vocab: { correct: 8, total: 10 },
    grammar: { correct: 7, total: 10 },
    reading: { correct: 4, total: 5 },
    listening: { correct: 3, total: 5 }
  },
  reviewItems: INITIAL_REVIEW_ITEMS,
  simulationHistory: [
    {
      id: 'sim-init-1',
      dateLabel: 'Sesi Latihan Terakhir',
      modeTitle: 'Paket Penuh',
      scaledScore: 138,
      totalCorrect: 60,
      totalQuestions: 75,
      passed: true
    }
  ]
};

function loadInitialState(): PersistentAppState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistentAppState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      schedule: { ...DEFAULT_STATE.schedule, ...(parsed.schedule ?? {}) },
      skillScores: { ...DEFAULT_STATE.skillScores, ...(parsed.skillScores ?? {}) }
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useAppState() {
  const [activeTab, setActiveTab] = useState<NavTab>('hari-ini');
  const [state, setState] = useState<PersistentAppState>(loadInitialState);
  const [latihanLaunch, setLatihanLaunch] = useState<LatihanLaunchConfig | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const navigateTo = useCallback((tab: NavTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const updateSchedule = useCallback((next: StudySchedule) => {
    setState((prev) => {
      const completed = Array.from(
        new Set([
          ...prev.completedChapters,
          ...Array.from({ length: Math.max(0, next.lastLesson - 1) }, (_, idx) => idx + 1)
        ])
      ).sort((a, b) => a - b);

      return {
        ...prev,
        schedule: next,
        activeChapterId: next.lastLesson,
        completedChapters: completed
      };
    });
  }, []);

  const setActiveChapter = useCallback((chapterId: number) => {
    setState((prev) => ({
      ...prev,
      activeChapterId: chapterId,
      schedule: {
        ...prev.schedule,
        lastLesson: chapterId
      }
    }));
  }, []);

  const completeChapter = useCallback((chapterId: number) => {
    setState((prev) => {
      const completed = prev.completedChapters.includes(chapterId)
        ? prev.completedChapters
        : [...prev.completedChapters, chapterId].sort((a, b) => a - b);
      const nextActive = Math.min(25, Math.max(prev.activeChapterId, chapterId + 1));
      return {
        ...prev,
        completedChapters: completed,
        activeChapterId: nextActive,
        vocabMastered: Math.min(1000, prev.vocabMastered + 18),
        kanjiMastered: Math.min(100, prev.kanjiMastered + 4)
      };
    });
  }, []);

  const markAllDailyDone = useCallback(() => {
    setState((prev) => ({
      ...prev,
      missedSessionsResolved: true,
      todayGoalCompleted: true,
      todayAnsweredCount: 10
    }));
  }, []);

  const launchLatihan = useCallback((config: Omit<LatihanLaunchConfig, 'nonce'>) => {
    setLatihanLaunch({ ...config, nonce: Date.now() });
    setActiveTab('latihan');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const recordQuizResult = useCallback(
    (
      category: SkillCategory | 'mixed' | 'chapter',
      correctCount: number,
      totalCount: number,
      wrongQuestions: QuizQuestion[],
      chapterId?: number
    ) => {
      setState((prev) => {
        const nextSkillScores = { ...prev.skillScores };
        if (category !== 'mixed' && category !== 'chapter') {
          nextSkillScores[category] = { correct: correctCount, total: totalCount };
        }

        // Add any newly missed questions into reviewItems (deduplicated)
        const existingIds = new Set(prev.reviewItems.map((r) => r.id));
        const newReviews: ReviewItem[] = wrongQuestions
          .filter((q) => !existingIds.has(`rev-${q.id}`))
          .map((q) => ({
            id: `rev-${q.id}`,
            category: q.category,
            categoryLabel: `${
              q.category === 'vocab'
                ? 'Kosakata dan Kanji'
                : q.category === 'grammar'
                ? 'Tata Bahasa'
                : q.category === 'reading'
                ? 'Membaca'
                : 'Menyimak'
            } • Bab ${q.chapterId}`,
            chapterLabel: `Bab ${q.chapterId}`,
            promptJp: q.questionJp,
            promptId: q.questionId,
            audioScriptJp: q.audioScriptJp,
            audioDialogLabel: q.audioScriptJp ? `Dialog Bab ${q.chapterId}` : undefined,
            options: q.options.map((opt) => ({
              label: opt.label,
              text: opt.subtext ? `${opt.text} (${opt.subtext})` : opt.text
            })),
            correctIndex: q.correctIndex,
            explanationCorrectLabel: `Jawaban benar: ${q.options[q.correctIndex].label} (${q.options[q.correctIndex].text})`,
            explanationBody: q.explanationBody,
            solved: false
          }));

        let completedChapters = prev.completedChapters;
        let activeChapterId = prev.activeChapterId;
        if (chapterId && totalCount > 0 && correctCount / totalCount >= 0.6) {
          if (!completedChapters.includes(chapterId)) {
            completedChapters = [...completedChapters, chapterId].sort((a, b) => a - b);
          }
          if (chapterId === activeChapterId && chapterId < 25) {
            activeChapterId = chapterId + 1;
          }
        }

        const nextTodayCount = Math.min(10, prev.todayAnsweredCount + totalCount);
        const goalCompleted = nextTodayCount >= 10 || prev.todayGoalCompleted;

        return {
          ...prev,
          completedChapters,
          activeChapterId,
          todayAnsweredCount: nextTodayCount,
          todayGoalCompleted: goalCompleted,
          vocabMastered: Math.min(1000, prev.vocabMastered + correctCount * 3),
          kanjiMastered: Math.min(100, prev.kanjiMastered + Math.floor(correctCount / 2)),
          skillScores: nextSkillScores,
          reviewItems: [...newReviews, ...prev.reviewItems].slice(0, 12)
        };
      });
    },
    []
  );

  const markReviewSolved = useCallback((reviewId: string) => {
    setState((prev) => ({
      ...prev,
      reviewItems: prev.reviewItems.map((item) =>
        item.id === reviewId ? { ...item, solved: true } : item
      )
    }));
  }, []);

  const resetReviewSolved = useCallback(() => {
    setState((prev) => ({
      ...prev,
      reviewItems: prev.reviewItems.map((item) => ({ ...item, solved: false }))
    }));
  }, []);

  const recordSimulationAttempt = useCallback((attempt: SimulationAttemptRecord) => {
    setState((prev) => ({
      ...prev,
      simulationHistory: [attempt, ...prev.simulationHistory].slice(0, 10)
    }));
  }, []);

  return {
    activeTab,
    navigateTo,
    state,
    updateSchedule,
    setActiveChapter,
    completeChapter,
    markAllDailyDone,
    latihanLaunch,
    launchLatihan,
    recordQuizResult,
    markReviewSolved,
    resetReviewSolved,
    recordSimulationAttempt
  };
}
