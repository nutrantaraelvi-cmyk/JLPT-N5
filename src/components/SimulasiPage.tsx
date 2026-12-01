import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlarmClockOff,
  AlertCircle,
  ArrowRight,
  Award,
  BarChart3,
  Bookmark,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Headphones,
  Info,
  Languages,
  Lightbulb,
  List,
  Play,
  RotateCcw,
  ShieldCheck,
  Timer,
  Volume2,
  Zap
} from 'lucide-react';
import { QUIZ_QUESTIONS, SIMULATION_MODES } from '../data/questions';
import { QuizQuestion, SimulationAttemptRecord, SimulationModeId } from '../types/jlpt';
import { playSoftChime, speakJapanese, stopSpeaking } from '../utils/audio';

interface SimulasiPageProps {
  onRecordSimulation: (attempt: SimulationAttemptRecord) => void;
  onRetryWrongQuestions: (wrongQuestions: QuizQuestion[]) => void;
}

interface SimResultState {
  modeTitle: string;
  scaledScore: number;
  accuracyPct: number;
  passed: boolean;
  questions: QuizQuestion[];
  answers: Record<string, number>;
  sections: {
    vocab: { correct: number; total: number; scaled: number };
    grammarReading: { correct: number; total: number; scaled: number };
    listening: { correct: number; total: number; scaled: number };
  };
}

function getQuestionsForMode(modeId: SimulationModeId): QuizQuestion[] {
  if (modeId === 'vocab') {
    return QUIZ_QUESTIONS.filter((q) => q.category === 'vocab');
  }
  if (modeId === 'grammar-reading') {
    return QUIZ_QUESTIONS.filter((q) => q.category === 'grammar' || q.category === 'reading');
  }
  if (modeId === 'listening') {
    return QUIZ_QUESTIONS.filter((q) => q.category === 'listening');
  }
  // Paket Penuh: balanced set across all 3 JLPT N5 sections
  return [
    ...QUIZ_QUESTIONS.filter((q) => q.category === 'vocab').slice(0, 4),
    ...QUIZ_QUESTIONS.filter((q) => q.category === 'grammar').slice(0, 4),
    ...QUIZ_QUESTIONS.filter((q) => q.category === 'reading').slice(0, 2),
    ...QUIZ_QUESTIONS.filter((q) => q.category === 'listening').slice(0, 2)
  ];
}

const DEFAULT_RESULT: SimResultState = {
  modeTitle: 'Paket Penuh',
  scaledScore: 138,
  accuracyPct: 76.6,
  passed: true,
  questions: [QUIZ_QUESTIONS[2], QUIZ_QUESTIONS[0], QUIZ_QUESTIONS[10], QUIZ_QUESTIONS[15]],
  answers: {
    [QUIZ_QUESTIONS[2].id]: 1,
    [QUIZ_QUESTIONS[0].id]: 1,
    [QUIZ_QUESTIONS[10].id]: 0,
    [QUIZ_QUESTIONS[15].id]: 0
  },
  sections: {
    vocab: { correct: 20, total: 25, scaled: 48 },
    grammarReading: { correct: 24, total: 30, scaled: 48 },
    listening: { correct: 16, total: 20, scaled: 42 }
  }
};

export const SimulasiPage: React.FC<SimulasiPageProps> = ({
  onRecordSimulation,
  onRetryWrongQuestions
}) => {
  const examStageRef = useRef<HTMLElement | null>(null);
  const resultStageRef = useRef<HTMLElement | null>(null);
  const explanationRef = useRef<HTMLDivElement | null>(null);

  const [selectedModeId, setSelectedModeId] = useState<SimulationModeId>('grammar-reading');
  const [examQuestions, setExamQuestions] = useState<QuizQuestion[]>(() => {
    const gr = getQuestionsForMode('grammar-reading');
    // Put Mondai 1 (q-gram-3) first so default matches Stitch preview
    const mondai = QUIZ_QUESTIONS.find((q) => q.id === 'q-gram-3');
    if (mondai) {
      return [mondai, ...gr.filter((q) => q.id !== mondai.id)].slice(0, 8);
    }
    return gr.slice(0, 8);
  });
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [bookmarks, setBookmarks] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(18 * 60 + 42);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timeExpired, setTimeExpired] = useState(false);

  const [isTestingAudio, setIsTestingAudio] = useState(false);
  const [isPlayingExamAudio, setIsPlayingExamAudio] = useState(false);

  const [simResult, setSimResult] = useState<SimResultState>(DEFAULT_RESULT);
  const [explIndex, setExplIndex] = useState(0);
  const [showFullTranslation, setShowFullTranslation] = useState(false);

  const selectedMode =
    SIMULATION_MODES.find((m) => m.id === selectedModeId) ?? SIMULATION_MODES[1];

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          setTimeExpired(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const formatTimer = (sec: number): string => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const startSimulation = (modeId: SimulationModeId) => {
    stopSpeaking();
    const mode = SIMULATION_MODES.find((m) => m.id === modeId) ?? SIMULATION_MODES[1];
    const pool = getQuestionsForMode(modeId);
    setSelectedModeId(modeId);
    setExamQuestions(pool);
    setCurrentIdx(0);
    setAnswers({});
    setBookmarks({});
    setSecondsLeft(mode.minutes * 60);
    setTimerRunning(true);
    setTimeExpired(false);

    window.setTimeout(() => {
      examStageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const handleAudioTest = () => {
    if (isTestingAudio) {
      stopSpeaking();
      setIsTestingAudio(false);
      return;
    }
    setIsTestingAudio(true);
    playSoftChime();
    speakJapanese('これは ちょうかいの テストです。きこえますか。', {
      onEnd: () => setIsTestingAudio(false)
    });
  };

  const handleSubmitSimulation = () => {
    stopSpeaking();
    setTimerRunning(false);

    const vocabQs = examQuestions.filter((q) => q.category === 'vocab');
    const grQs = examQuestions.filter((q) => q.category === 'grammar' || q.category === 'reading');
    const listQs = examQuestions.filter((q) => q.category === 'listening');

    const countRight = (list: QuizQuestion[]) =>
      list.filter((q) => answers[q.id] === q.correctIndex).length;

    const totalCorrect = countRight(examQuestions);
    const totalCount = examQuestions.length || 1;
    const accuracyPct = Number(((totalCorrect / totalCount) * 100).toFixed(1));

    const vRight = countRight(vocabQs);
    const grRight = countRight(grQs);
    const lRight = countRight(listQs);

    const vScaled = vocabQs.length > 0 ? Math.round((vRight / vocabQs.length) * 60) : Math.round((accuracyPct / 100) * 60);
    const grScaled = grQs.length > 0 ? Math.round((grRight / grQs.length) * 60) : Math.round((accuracyPct / 100) * 60);
    const lScaled = listQs.length > 0 ? Math.round((lRight / listQs.length) * 60) : Math.round((accuracyPct / 100) * 60);

    const scaledScore = Math.min(180, vScaled + grScaled + lScaled);
    const passed = scaledScore >= 80;

    setSimResult({
      modeTitle: selectedMode.title,
      scaledScore,
      accuracyPct,
      passed,
      questions: examQuestions,
      answers: { ...answers },
      sections: {
        vocab: {
          correct: vocabQs.length > 0 ? vRight : totalCorrect,
          total: vocabQs.length > 0 ? vocabQs.length : totalCount,
          scaled: vScaled
        },
        grammarReading: {
          correct: grQs.length > 0 ? grRight : totalCorrect,
          total: grQs.length > 0 ? grQs.length : totalCount,
          scaled: grScaled
        },
        listening: {
          correct: listQs.length > 0 ? lRight : totalCorrect,
          total: listQs.length > 0 ? listQs.length : totalCount,
          scaled: lScaled
        }
      }
    });
    setExplIndex(0);

    onRecordSimulation({
      id: `sim-${Date.now()}`,
      dateLabel: 'Baru saja',
      modeTitle: selectedMode.title,
      scaledScore,
      totalCorrect,
      totalQuestions: totalCount,
      passed
    });

    window.setTimeout(() => {
      resultStageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  useEffect(() => {
    if (timeExpired) {
      handleSubmitSimulation();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeExpired]);

  const currentQ = examQuestions[currentIdx] ?? examQuestions[0];
  const unansweredIndices = useMemo(
    () =>
      examQuestions
        .map((q, idx) => (answers[q.id] === undefined ? idx : -1))
        .filter((idx) => idx !== -1),
    [examQuestions, answers]
  );

  const examProgressPct =
    examQuestions.length > 0 ? Math.round(((currentIdx + 1) / examQuestions.length) * 100) : 0;

  const activeExplQ = simResult.questions[explIndex] ?? simResult.questions[0];
  const wrongSimQuestions = useMemo(
    () => simResult.questions.filter((q) => simResult.answers[q.id] !== q.correctIndex),
    [simResult]
  );

  const circleCircumference = 251.2;
  const circleOffset = circleCircumference - (simResult.accuracyPct / 100) * circleCircumference;

  return (
    <div className="max-w-[1200px] w-full mx-auto px-4 md:px-8 py-6 flex flex-col gap-8">
      {/* Top Stage / Mode Picker Section */}
      <section className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container text-primary text-[12px] font-semibold w-fit">
              <Clock className="w-4 h-4" />
              <span>Simulasi Ujian Resmi Standar JLPT N5</span>
            </div>
            <h1 className="font-display text-[32px] sm:text-[40px] leading-[1.2] font-bold text-text-primary tracking-tight">
              Coba ujian dengan timer
            </h1>
            <p className="text-[16px] text-text-muted">
              Pilih satu bagian atau kerjakan simulasi lengkap dalam sekali duduk.
            </p>
          </div>

          <div className="flex items-center gap-2.5 self-start md:self-auto bg-surface-container-low px-4 py-2.5 rounded-xl shrink-0">
            <ShieldCheck className="w-[22px] h-[22px] text-primary" />
            <div className="flex flex-col">
              <span className="text-[12px] font-semibold text-text-primary">
                Format JEES / Japan Foundation
              </span>
              <span className="font-jp text-[11px] font-medium text-text-muted">
                本番と同じ時間配分
              </span>
            </div>
          </div>
        </div>

        {/* Mode Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {SIMULATION_MODES.map((mode) => {
            const isFull = mode.id === 'full';
            const isSelected = selectedModeId === mode.id;

            if (isFull) {
              return (
                <div
                  key={mode.id}
                  className={`bg-gradient-to-br from-primary to-primary-container text-on-primary rounded-xl p-4 shadow-md flex flex-col justify-between relative overflow-hidden ${
                    isSelected ? 'ring-2 ring-primary-fixed-dim' : ''
                  }`}
                >
                  <div className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full bg-white/10 blur-xl pointer-events-none" />
                  <div className="flex flex-col gap-2.5 relative z-10">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-on-primary text-[12px] font-semibold backdrop-blur-sm">
                        Rekomendasi
                      </span>
                      <Award className="w-6 h-6 text-tertiary-fixed" />
                    </div>
                    <div className="flex flex-col">
                      <h3 className="font-display text-[20px] font-semibold text-on-primary">
                        {mode.title}
                      </h3>
                      <p className="text-[14px] text-surface-container-high">{mode.subtitleJp}</p>
                    </div>
                    {mode.highlights && (
                      <div className="flex flex-col gap-1 text-on-primary/90 text-[12px] font-semibold pt-1">
                        {mode.highlights.map((h, i) => (
                          <span key={i}>{h}</span>
                        ))}
                      </div>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => startSimulation('full')}
                    className="mt-6 w-full h-[44px] rounded-xl bg-surface text-primary text-[14px] font-semibold flex items-center justify-center gap-1.5 hover:bg-surface-bright active:scale-[0.98] transition-all relative z-10 shadow-sm cursor-pointer whitespace-nowrap"
                  >
                    <span>Pilih simulasi lengkap</span>
                    <Zap className="w-[18px] h-[18px]" />
                  </button>
                </div>
              );
            }

            return (
              <div
                key={mode.id}
                className={`bg-surface rounded-xl p-4 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group border-2 ${
                  isSelected ? 'border-primary/40' : 'border-transparent hover:border-primary/20'
                }`}
              >
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between">
                    <span className="w-10 h-10 rounded-xl bg-surface-container text-primary flex items-center justify-center font-jp text-[18px] font-bold">
                      {mode.kanjiChar}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-primary text-[12px] font-semibold">
                      {mode.bagianLabel}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <h3 className="font-display text-[20px] font-semibold text-text-primary leading-tight">
                      {mode.title}
                    </h3>
                    <p className="font-jp text-[11px] font-medium text-text-muted mt-0.5">
                      {mode.subtitleJp}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 text-text-muted text-[13px] pt-1 tabular-nums">
                    <span className="flex items-center gap-1">
                      <Timer className="w-4 h-4" />
                      {mode.minutes} menit
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      {mode.id === 'listening' ? (
                        <Headphones className="w-4 h-4" />
                      ) : (
                        <List className="w-4 h-4" />
                      )}
                      {mode.questionCountDisplay} soal
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => startSimulation(mode.id)}
                  className={`mt-6 w-full h-[44px] rounded-xl text-[14px] font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container text-primary group-hover:bg-primary group-hover:text-on-primary'
                  }`}
                >
                  <span>Pilih bagian ini</span>
                  <ArrowRight className="w-[18px] h-[18px]" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Kotak Persiapan Sebelum Mulai */}
        <div className="bg-surface rounded-xl p-4 lg:p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-4 max-w-3xl">
            <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center shrink-0 text-primary">
              <Info className="w-6 h-6" />
            </div>
            <div className="flex flex-col gap-0.5">
              <h4 className="text-[16px] font-semibold text-text-primary">Instruksi Penting</h4>
              <p className="text-[15px] text-text-muted leading-relaxed">
                Sebelum mulai: Siapkan waktu dan cek audio jika sesi ini mencakup bagian menyimak. Pembahasan bisa kamu lihat setelah selesai.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 w-full md:w-auto shrink-0">
            <button
              type="button"
              onClick={handleAudioTest}
              className="flex-1 md:flex-initial h-[44px] px-4 rounded-xl bg-surface-container text-primary text-[14px] font-semibold flex items-center justify-center gap-1.5 hover:bg-surface-container-high transition-colors whitespace-nowrap cursor-pointer"
            >
              <Volume2 className="w-5 h-5" />
              <span>{isTestingAudio ? 'Memutar suara tes...' : 'Cek audio'}</span>
            </button>
            <button
              type="button"
              onClick={() => startSimulation(selectedModeId)}
              className="flex-1 md:flex-initial h-[44px] px-6 rounded-xl bg-primary text-on-primary text-[14px] font-semibold flex items-center justify-center gap-1.5 hover:bg-primary-hover active:scale-[0.98] transition-all shadow-sm whitespace-nowrap cursor-pointer"
            >
              <Play className="w-5 h-5" />
              <span>Mulai simulasi</span>
            </button>
          </div>
        </div>
      </section>

      {/* SECTION: Active Exam Mode */}
      {currentQ && (
        <section ref={examStageRef} className="flex flex-col gap-4 scroll-mt-20">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[14px] font-semibold text-text-primary uppercase tracking-wider">
              {timerRunning ? 'Sedang Berlangsung' : 'Pratinjau Sesi Ujian'}
            </span>
            <span className="text-[14px] text-text-muted">
              Bagian: {selectedMode.title} ({selectedMode.subtitleJp})
            </span>
          </div>

          <div className="bg-surface rounded-2xl shadow-md p-4 lg:p-8 flex flex-col gap-6">
            {/* Header Mode Ujian Aktif */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-2">
              <div className="flex items-center gap-3">
                <span className="px-4 py-1.5 rounded-xl bg-surface-container text-primary text-[16px] font-semibold tabular-nums">
                  Soal {currentIdx + 1} dari {examQuestions.length}
                </span>
                <span className="text-[14px] text-text-muted hidden sm:inline">
                  {currentQ.chapterLabel}
                </span>
              </div>

              <div className="flex items-center gap-2.5 flex-wrap">
                <button
                  type="button"
                  onClick={() => setTimerRunning((r) => !r)}
                  title={timerRunning ? 'Jeda timer' : 'Mulai timer'}
                  className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-primary text-on-primary text-[15px] font-semibold shadow-sm tabular-nums cursor-pointer hover:bg-primary-hover transition-colors whitespace-nowrap"
                >
                  <Timer className="w-5 h-5" />
                  <span>Sisa waktu {formatTimer(secondsLeft)}</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setBookmarks((prev) => ({
                      ...prev,
                      [currentQ.id]: !prev[currentQ.id]
                    }))
                  }
                  className={`h-[44px] px-4 rounded-xl text-[14px] font-semibold flex items-center gap-1.5 transition-all whitespace-nowrap cursor-pointer ${
                    bookmarks[currentQ.id]
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container text-primary hover:bg-surface-container-high'
                  }`}
                >
                  <Bookmark className="w-5 h-5" />
                  <span>{bookmarks[currentQ.id] ? 'Ditandai' : 'Tandai soal'}</span>
                </button>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
              <div
                className="bg-primary h-full rounded-full transition-all duration-300"
                style={{ width: `${examProgressPct}%` }}
              />
            </div>

            {/* Question Column */}
            <div className="max-w-[680px] w-full mx-auto flex flex-col gap-6 py-2">
              {/* Optional Listening Audio Bar */}
              {currentQ.audioScriptJp && (
                <div className="bg-surface-container-low p-4 rounded-xl flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      if (isPlayingExamAudio) {
                        stopSpeaking();
                        setIsPlayingExamAudio(false);
                      } else {
                        setIsPlayingExamAudio(true);
                        speakJapanese(currentQ.audioScriptJp ?? '', {
                          onEnd: () => setIsPlayingExamAudio(false)
                        });
                      }
                    }}
                    className="px-4 py-2 rounded-xl bg-primary text-on-primary text-[14px] font-semibold inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>{isPlayingExamAudio ? 'Memutar dialog...' : 'Putar Audio Soal'}</span>
                  </button>
                  <span className="text-[12px] font-semibold text-text-muted">
                    Audio Simulasi Choukai
                  </span>
                </div>
              )}

              {/* Optional Reading Passage */}
              {currentQ.passageJp && (
                <div className="p-4 rounded-xl bg-surface-bright space-y-1.5">
                  <span className="text-[11px] font-semibold text-primary uppercase">
                    Teks Bacaan
                  </span>
                  <p className="font-jp text-[17px] leading-relaxed text-text-primary">
                    {currentQ.passageJp}
                  </p>
                </div>
              )}

              {/* Context / Text Box */}
              <div className="bg-surface-container-low p-6 rounded-xl flex flex-col gap-2.5">
                <span className="text-[12px] font-semibold text-primary uppercase">
                  {currentQ.promptLabel}
                </span>
                <div className="py-3 text-center md:text-left">
                  {currentQ.blankBefore !== undefined ? (
                    <p className="font-jp text-[26px] sm:text-[30px] leading-relaxed font-bold text-text-primary tracking-wide">
                      {currentQ.blankBefore}{' '}
                      <span className="inline-block px-4 py-0.5 mx-1 rounded bg-surface-container text-primary font-bold">
                        {answers[currentQ.id] !== undefined
                          ? currentQ.options[answers[currentQ.id]].text
                          : '____'}
                      </span>{' '}
                      {currentQ.blankAfter}
                    </p>
                  ) : (
                    <p className="font-jp text-[26px] sm:text-[30px] leading-relaxed font-bold text-text-primary tracking-wide">
                      {currentQ.questionJp}
                    </p>
                  )}
                </div>
                <p className="text-[14px] text-text-muted italic">
                  Petunjuk: {currentQ.questionId}
                </p>
              </div>

              {/* Answer Option Cards */}
              <div className="flex flex-col gap-2.5">
                {currentQ.options.map((opt, idx) => {
                  const isSelected = answers[currentQ.id] === idx;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => {
                        if (!timerRunning && !timeExpired) setTimerRunning(true);
                        setAnswers((prev) => ({ ...prev, [currentQ.id]: idx }));
                      }}
                      className={`w-full min-h-[56px] px-4 py-2.5 rounded-xl text-left flex items-center justify-between transition-all group shadow-sm cursor-pointer ${
                        isSelected
                          ? 'bg-surface-container text-primary ring-2 ring-primary'
                          : 'bg-surface hover:bg-surface-container text-text-primary'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <span
                          className={`w-8 h-8 rounded-full text-[14px] font-semibold flex items-center justify-center shrink-0 transition-colors ${
                            isSelected
                              ? 'bg-primary text-on-primary'
                              : 'bg-surface-container group-hover:bg-primary group-hover:text-on-primary text-primary'
                          }`}
                        >
                          {idx + 1}
                        </span>
                        <span className="font-jp text-[18px] font-semibold">{opt.text}</span>
                      </div>

                      {isSelected ? (
                        <span className="text-[12px] text-primary font-semibold flex items-center gap-1 shrink-0">
                          <CheckCircle2 className="w-4 h-4" /> Dipilih
                        </span>
                      ) : opt.subtext ? (
                        <span className="text-[13px] text-text-muted">{opt.subtext}</span>
                      ) : null}
                    </button>
                  );
                })}
              </div>

              {/* Bottom Nav / Pagination */}
              <div className="flex items-center justify-between pt-3 gap-2">
                <button
                  type="button"
                  disabled={currentIdx <= 0}
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  className="h-[44px] px-4 rounded-xl bg-surface-container-low text-text-primary text-[14px] font-semibold flex items-center gap-1 hover:bg-surface-container disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
                >
                  <ChevronLeft className="w-[18px] h-[18px]" />
                  <span>Sebelumnya</span>
                </button>

                <div className="flex items-center gap-1.5 flex-wrap justify-center">
                  {examQuestions.map((q, idx) => {
                    const answered = answers[q.id] !== undefined;
                    const active = idx === currentIdx;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        aria-label={`Ke soal ${idx + 1}`}
                        onClick={() => setCurrentIdx(idx)}
                        className={`rounded-full transition-all cursor-pointer ${
                          active
                            ? 'w-3.5 h-3.5 bg-primary ring-2 ring-primary/30'
                            : answered
                            ? 'w-2.5 h-2.5 bg-primary'
                            : 'w-2.5 h-2.5 bg-surface-container-highest hover:bg-primary/50'
                        }`}
                      />
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (currentIdx < examQuestions.length - 1) {
                      setCurrentIdx((i) => i + 1);
                    } else {
                      handleSubmitSimulation();
                    }
                  }}
                  className="h-[44px] px-4 rounded-xl bg-primary text-on-primary text-[14px] font-semibold flex items-center gap-1 hover:bg-primary-hover transition-colors shadow-sm cursor-pointer whitespace-nowrap"
                >
                  <span>
                    {currentIdx < examQuestions.length - 1 ? 'Selanjutnya' : 'Selesai'}
                  </span>
                  <ChevronRight className="w-[18px] h-[18px]" />
                </button>
              </div>

              {/* Submission & Warnings Subsystem */}
              <div className="flex flex-col gap-3 pt-2">
                <div className="bg-surface-container p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <AlertCircle className="w-6 h-6 text-primary shrink-0" />
                    <p className="text-[15px] text-text-primary">
                      {unansweredIndices.length > 0
                        ? `Masih ada ${unansweredIndices.length} soal yang belum dijawab. Mau cek kembali atau kirim sekarang?`
                        : 'Semua soal sudah terjawab. Siap kirim jawaban simulasi?'}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        if (unansweredIndices.length > 0) {
                          setCurrentIdx(unansweredIndices[0]);
                        } else {
                          setCurrentIdx(0);
                        }
                      }}
                      className="h-[44px] px-4 rounded-xl bg-surface text-text-primary text-[14px] font-semibold hover:bg-surface-bright transition-colors shadow-sm whitespace-nowrap cursor-pointer"
                    >
                      Kembali ke soal
                    </button>
                    <button
                      type="button"
                      onClick={handleSubmitSimulation}
                      className="h-[44px] px-4 rounded-xl bg-primary text-on-primary text-[14px] font-semibold hover:bg-primary-hover active:scale-[0.98] transition-all shadow-sm whitespace-nowrap cursor-pointer"
                    >
                      Kirim jawaban
                    </button>
                  </div>
                </div>

                {timeExpired && (
                  <div className="bg-error-surface text-error p-4 rounded-xl flex items-center gap-2.5 shadow-sm">
                    <AlarmClockOff className="w-[22px] h-[22px] shrink-0" />
                    <span className="text-[14px] font-semibold">
                      Waktu habis. Jawaban yang sudah kamu pilih telah dikirim otomatis.
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SECTION: Ringkasan Hasil Simulasi */}
      <section ref={resultStageRef} className="flex flex-col gap-6 scroll-mt-20">
        <div className="flex flex-col gap-1">
          <div className="inline-flex items-center gap-1.5 text-primary text-[12px] font-semibold">
            <BarChart3 className="w-[18px] h-[18px]" />
            <span>Analisis Kesiapan Ujian</span>
          </div>
          <h2 className="font-display text-[32px] sm:text-[40px] leading-[1.2] font-bold text-text-primary tracking-tight">
            Hasil simulasimu
          </h2>
          <p className="text-[16px] text-text-muted">
            Gunakan hasil ini untuk menentukan bagian yang perlu kamu latih sebelum ujian.
          </p>
        </div>

        {/* Results Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Score Overview Card */}
          <div className="lg:col-span-5 bg-surface rounded-2xl p-6 shadow-sm flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[14px] font-semibold text-text-muted">Status Evaluasi</span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[12px] font-bold flex items-center gap-1 ${
                    simResult.passed
                      ? 'bg-success-surface text-success'
                      : 'bg-error-surface text-error'
                  }`}
                >
                  <Check className="w-4 h-4" />
                  {simResult.passed ? 'Lulus Target N5' : 'Perlu Latihan Lagi'}
                </span>
              </div>

              <div className="flex items-baseline gap-2.5 pt-1">
                <span className="font-display text-[54px] text-primary font-bold leading-none tracking-tight tabular-nums">
                  {simResult.scaledScore}
                </span>
                <span className="text-[18px] text-text-muted">/ 180 Poin</span>
              </div>
              <p className="text-[14px] text-text-muted">
                Batas minimum kelulusan N5 adalah 80/180 dengan syarat passing mark di setiap seksi terpenuhi.
              </p>
            </div>

            {/* Circular Chart Visualization */}
            <div className="p-4 rounded-xl bg-surface-container-low flex items-center gap-4">
              <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle
                    className="text-surface-container"
                    cx="50"
                    cy="50"
                    fill="transparent"
                    r="40"
                    stroke="currentColor"
                    strokeWidth="10"
                  />
                  <circle
                    className="text-primary transition-all duration-700"
                    cx="50"
                    cy="50"
                    fill="transparent"
                    r="40"
                    stroke="currentColor"
                    strokeDasharray={circleCircumference}
                    strokeDashoffset={circleOffset}
                    strokeLinecap="round"
                    strokeWidth="10"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-[16px] font-bold text-text-primary leading-none tabular-nums">
                    {simResult.accuracyPct}%
                  </span>
                  <span className="text-[11px] font-medium text-text-muted mt-0.5">Akurasi</span>
                </div>
              </div>

              <div className="flex flex-col gap-1 text-text-primary">
                <span className="text-[14px] font-semibold">
                  Evaluasi {simResult.modeTitle}
                </span>
                <span className="text-[13px] text-text-muted">
                  Fokuskan pengasahan audio menyimak dan pola partikel untuk menjamin kestabilan skor pada hari H.
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <button
                type="button"
                onClick={() =>
                  explanationRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }
                className="flex-1 h-[44px] px-4 rounded-xl bg-primary text-on-primary text-[14px] font-semibold flex items-center justify-center gap-1.5 hover:bg-primary-hover active:scale-[0.98] transition-all shadow-sm cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="w-[18px] h-[18px]" />
                <span>Lihat pembahasan</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  const targets =
                    wrongSimQuestions.length > 0 ? wrongSimQuestions : simResult.questions.slice(0, 3);
                  onRetryWrongQuestions(targets);
                }}
                className="flex-1 h-[44px] px-4 rounded-xl bg-surface-container text-primary text-[14px] font-semibold flex items-center justify-center gap-1.5 hover:bg-surface-container-high transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-[18px] h-[18px]" />
                <span>Ulangi soal yang salah</span>
              </button>
            </div>
          </div>

          {/* Breakdown List per Section */}
          <div className="lg:col-span-7 bg-surface rounded-2xl p-6 shadow-sm flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h3 className="font-display text-[20px] font-semibold text-text-primary">
                Rincian per Bagian Ujian
              </h3>
              <p className="text-[14px] text-text-muted">
                Nilai representatif berdasarkan bobot resmi standar skor berskala JLPT N5.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              {[
                {
                  kanji: '語',
                  label: 'Kosakata',
                  data: simResult.sections.vocab
                },
                {
                  kanji: '文',
                  label: 'Tata Bahasa dan Membaca',
                  data: simResult.sections.grammarReading
                },
                {
                  kanji: '聴',
                  label: 'Menyimak',
                  data: simResult.sections.listening
                }
              ].map((sec) => {
                const pct = sec.data.total > 0 ? Math.round((sec.data.correct / sec.data.total) * 100) : 0;
                return (
                  <div
                    key={sec.label}
                    className="p-4 rounded-xl bg-surface-container-low flex flex-col gap-1.5 hover:bg-surface-container/60 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="w-7 h-7 rounded-lg bg-surface flex items-center justify-center text-primary font-jp text-[14px] font-bold">
                          {sec.kanji}
                        </span>
                        <span className="text-[16px] font-semibold text-text-primary">
                          {sec.label}
                        </span>
                      </div>
                      <span className="text-[15px] font-semibold text-primary tabular-nums">
                        Skor N5 setara {sec.data.scaled}/60
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-text-muted text-[13px] tabular-nums">
                      <span>
                        {sec.data.correct} dari {sec.data.total} jawaban benar
                      </span>
                      <span
                        className={`text-[12px] font-semibold ${
                          pct >= 60 ? 'text-success' : 'text-error'
                        }`}
                      >
                        {pct}% Benar
                      </span>
                    </div>
                    <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden mt-1">
                      <div
                        className="bg-primary h-full rounded-full transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center gap-2 text-text-muted text-[14px] pt-1">
              <Lightbulb className="w-[18px] h-[18px] text-primary shrink-0" />
              <span>
                Rekomendasi latihan harian: Bab 13 - 17 Minna no Nihongo (Bentuk Te dan Keinginan Tai).
              </span>
            </div>
          </div>
        </div>

        {/* Preview Card: Transkrip & Pembahasan Detail */}
        {activeExplQ && (
          <div
            ref={explanationRef}
            className="bg-surface rounded-2xl p-4 lg:p-8 shadow-sm flex flex-col gap-4 scroll-mt-20"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="px-3 py-1 rounded-lg bg-success-surface text-success text-[12px] font-semibold">
                  Kunci Jawaban Soal #{explIndex + 1}
                </span>
                <span className="text-[13px] font-medium text-text-muted">
                  Jawaban Benar: Opsi {activeExplQ.correctIndex + 1} (
                  {activeExplQ.options[activeExplQ.correctIndex].text})
                </span>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={explIndex <= 0}
                    onClick={() => setExplIndex((i) => Math.max(0, i - 1))}
                    className="h-[36px] px-2.5 rounded-lg bg-surface-bright text-text-primary disabled:opacity-40 hover:bg-surface-container cursor-pointer"
                    aria-label="Pembahasan sebelumnya"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    disabled={explIndex >= simResult.questions.length - 1}
                    onClick={() =>
                      setExplIndex((i) => Math.min(simResult.questions.length - 1, i + 1))
                    }
                    className="h-[36px] px-2.5 rounded-lg bg-surface-bright text-text-primary disabled:opacity-40 hover:bg-surface-container cursor-pointer"
                    aria-label="Pembahasan berikutnya"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setShowFullTranslation((v) => !v)}
                  className="h-[36px] px-3.5 rounded-lg bg-surface-container text-primary text-[12px] font-semibold flex items-center gap-1.5 hover:bg-surface-container-high transition-colors w-fit cursor-pointer whitespace-nowrap"
                >
                  <Languages className="w-4 h-4" />
                  <span>
                    {showFullTranslation ? 'Sembunyikan Terjemahan' : 'Buka Terjemahan Lengkap'}
                  </span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-surface-container-low flex flex-col gap-1.5">
                <span className="text-[12px] font-semibold text-primary uppercase">
                  Analisis Pola Tata Bahasa &amp; Jawaban
                </span>
                <p className="font-jp text-[18px] text-text-primary font-medium">
                  {activeExplQ.questionJp}
                </p>
                <p className="text-[14px] text-text-muted leading-relaxed">
                  {activeExplQ.explanationBody}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-surface-container-low flex flex-col gap-2">
                <span className="text-[12px] font-semibold text-text-primary uppercase">
                  Arti &amp; Makna Kalimat
                </span>
                <p className="text-[16px] text-text-primary font-medium">
                  "{activeExplQ.questionId}"
                </p>
                {showFullTranslation && activeExplQ.passageId && (
                  <p className="text-[14px] text-text-muted leading-relaxed">
                    Konteks wacana: {activeExplQ.passageId}
                  </p>
                )}
                {showFullTranslation && activeExplQ.audioScriptJp && (
                  <p className="font-jp text-[14px] text-primary bg-surface p-2.5 rounded-lg">
                    Transkrip: {activeExplQ.audioScriptJp}
                  </p>
                )}
                {activeExplQ.vocabBreakdown && (
                  <div className="pt-1 flex flex-wrap gap-2 text-text-muted text-[12px]">
                    {activeExplQ.vocabBreakdown.map((vb, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded bg-surface text-text-primary"
                      >
                        {vb.jp}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
