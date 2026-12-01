import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Edit3,
  FileCheck2,
  GitBranch,
  Headphones,
  HelpCircle,
  Info,
  Languages,
  LogOut,
  Pause,
  Play,
  PlayCircle,
  RotateCcw,
  Sparkles,
  Subtitles,
  Volume2,
  X,
  Zap
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/questions';
import { LatihanLaunchConfig } from '../hooks/useAppState';
import { NavTab, QuizQuestion, SkillCategory } from '../types/jlpt';
import { speakJapanese, stopSpeaking } from '../utils/audio';

interface LatihanPageProps {
  launchConfig: LatihanLaunchConfig | null;
  activeChapterId: number;
  streakDays: number;
  onRecordQuizResult: (
    category: SkillCategory | 'mixed' | 'chapter',
    correctCount: number,
    totalCount: number,
    wrongQuestions: QuizQuestion[],
    chapterId?: number
  ) => void;
  onNavigate: (tab: NavTab) => void;
}

interface CompletedEvaluation {
  title: string;
  category: SkillCategory | 'mixed' | 'chapter';
  chapterId?: number;
  questions: QuizQuestion[];
  answers: Record<string, number>;
}

const DEFAULT_EVALUATION: CompletedEvaluation = {
  title: 'Bab 6: Objek dan Tempat',
  category: 'grammar',
  questions: [QUIZ_QUESTIONS[0], QUIZ_QUESTIONS[1]],
  answers: {
    [QUIZ_QUESTIONS[0].id]: 1, // Correct
    [QUIZ_QUESTIONS[1].id]: 0  // Incorrect preview
  }
};

export const LatihanPage: React.FC<LatihanPageProps> = ({
  launchConfig,
  activeChapterId,
  streakDays,
  onRecordQuizResult,
  onNavigate
}) => {
  const sessionSectionRef = useRef<HTMLElement | null>(null);
  const resultSectionRef = useRef<HTMLElement | null>(null);

  const [sessionTitle, setSessionTitle] = useState('Bab 6: Objek dan Tempat');
  const [sessionMode, setSessionMode] = useState<SkillCategory | 'mixed' | 'chapter'>('grammar');
  const [sessionChapterId, setSessionChapterId] = useState<number | undefined>(undefined);
  const [questions, setQuestions] = useState<QuizQuestion[]>(() => {
    const grammarPool = QUIZ_QUESTIONS.filter((q) => q.category === 'grammar');
    return grammarPool.slice(0, 5);
  });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, number>>({});
  const [checkedQuestions, setCheckedQuestions] = useState<Record<string, boolean>>({});
  const [showTranscript, setShowTranscript] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioProgress, setAudioProgress] = useState(36);
  const [evaluation, setEvaluation] = useState<CompletedEvaluation>(DEFAULT_EVALUATION);

  const startSession = (
    mode: SkillCategory | 'mixed' | 'chapter',
    options?: { chapterId?: number; customQuestions?: QuizQuestion[]; title?: string }
  ) => {
    stopSpeaking();
    setIsPlayingAudio(false);
    setShowTranscript(false);

    let pool: QuizQuestion[] = [];
    let label = options?.title ?? 'Latihan Terarah';

    if (options?.customQuestions && options.customQuestions.length > 0) {
      pool = options.customQuestions;
    } else if (mode === 'chapter' && options?.chapterId) {
      const chMatches = QUIZ_QUESTIONS.filter((q) => q.chapterId === options.chapterId);
      pool = chMatches.length >= 3 ? chMatches : [...chMatches, ...QUIZ_QUESTIONS.slice(0, 5 - chMatches.length)];
      label = `Kuis Bab ${options.chapterId}`;
    } else if (mode === 'mixed') {
      pool = QUIZ_QUESTIONS.slice(0, 12);
      label = 'Kuis Campuran (Minna no Nihongo I)';
    } else if (mode !== 'chapter') {
      pool = QUIZ_QUESTIONS.filter((q) => q.category === mode);
      const mapLabel: Record<SkillCategory, string> = {
        vocab: 'Kosakata dan Kanji',
        grammar: 'Tata Bahasa',
        reading: 'Membaca',
        listening: 'Menyimak'
      };
      label = options?.title ?? mapLabel[mode];
    }

    setSessionMode(mode);
    setSessionChapterId(options?.chapterId);
    setSessionTitle(label);
    setQuestions(pool);
    setCurrentIndex(0);
    setSelectedOptions({});
    setCheckedQuestions({});

    window.setTimeout(() => {
      sessionSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  useEffect(() => {
    if (!launchConfig) return;
    startSession(launchConfig.mode, {
      chapterId: launchConfig.chapterId,
      customQuestions: launchConfig.customQuestions,
      title: launchConfig.title
    });
  }, [launchConfig]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const currentQ = questions[currentIndex] ?? questions[0];
  const selectedIdx = currentQ ? selectedOptions[currentQ.id] : undefined;
  const isChecked = currentQ ? Boolean(checkedQuestions[currentQ.id]) : false;
  const isCorrectCurrent = selectedIdx !== undefined && currentQ && selectedIdx === currentQ.correctIndex;

  const progressPct = questions.length > 0 ? Math.round(((currentIndex + 1) / questions.length) * 100) : 0;

  const handlePlayAudio = () => {
    if (!currentQ?.audioScriptJp) return;
    if (isPlayingAudio) {
      stopSpeaking();
      setIsPlayingAudio(false);
      return;
    }
    setIsPlayingAudio(true);
    setAudioProgress(15);
    const interval = window.setInterval(() => {
      setAudioProgress((prev) => (prev >= 95 ? 95 : prev + 12));
    }, 450);

    speakJapanese(currentQ.audioScriptJp, {
      onEnd: () => {
        window.clearInterval(interval);
        setIsPlayingAudio(false);
        setAudioProgress(100);
      }
    });
  };

  const handleCheckAnswer = () => {
    if (!currentQ || selectedIdx === undefined) return;
    setCheckedQuestions((prev) => ({ ...prev, [currentQ.id]: true }));
  };

  const handleFinishSession = () => {
    stopSpeaking();
    setIsPlayingAudio(false);

    const wrongQuestions = questions.filter((q) => selectedOptions[q.id] !== q.correctIndex);
    const correctCount = questions.length - wrongQuestions.length;

    setEvaluation({
      title: sessionTitle,
      category: sessionMode,
      chapterId: sessionChapterId,
      questions,
      answers: { ...selectedOptions }
    });

    onRecordQuizResult(sessionMode, correctCount, questions.length, wrongQuestions, sessionChapterId);

    window.setTimeout(() => {
      resultSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const handleNext = () => {
    stopSpeaking();
    setIsPlayingAudio(false);
    setShowTranscript(false);
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      handleFinishSession();
    }
  };

  const evalStats = useMemo(() => {
    const total = evaluation.questions.length;
    const correct = evaluation.questions.filter(
      (q) => evaluation.answers[q.id] === q.correctIndex
    ).length;
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    const wrongList = evaluation.questions.filter(
      (q) => evaluation.answers[q.id] !== q.correctIndex
    );
    return { total, correct, pct, wrongList };
  }, [evaluation]);

  const moduleCards: {
    mode: SkillCategory;
    title: string;
    jp: string;
    desc: string;
    countLabel: string;
    timeLabel: string;
    icon: React.FC<{ className?: string }>;
  }[] = [
    {
      mode: 'vocab',
      title: 'Kosakata dan Kanji',
      jp: '単語・漢字',
      desc: 'Kenali arti kata dan cara membaca kanji.',
      countLabel: '10 soal',
      timeLabel: 'sekitar 10 menit',
      icon: Languages
    },
    {
      mode: 'grammar',
      title: 'Tata Bahasa',
      jp: '文法',
      desc: 'Pilih pola yang tepat dan susun kalimat.',
      countLabel: '10 soal',
      timeLabel: 'sekitar 15 menit',
      icon: GitBranch
    },
    {
      mode: 'reading',
      title: 'Membaca',
      jp: '読解',
      desc: 'Baca teks pendek, lalu cari informasi yang diminta.',
      countLabel: '5 soal',
      timeLabel: 'sekitar 15 menit',
      icon: BookOpen
    },
    {
      mode: 'listening',
      title: 'Menyimak',
      jp: '聴解',
      desc: 'Dengarkan percakapan pendek dan pilih jawabanmu.',
      countLabel: '5 soal',
      timeLabel: 'sekitar 12 menit',
      icon: Headphones
    }
  ];

  return (
    <div className="w-full max-w-6xl mx-auto px-4 md:px-8 py-6 flex flex-col gap-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5 max-w-xl">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-1 rounded-full bg-surface-container text-primary text-[12px] font-semibold">
              Minna no Nihongo I • Latihan Terarah
            </span>
            <span className="font-jp text-[11px] font-medium text-text-muted">
              練習問題 (れんしゅう)
            </span>
          </div>
          <h1 className="font-display text-[32px] sm:text-[40px] leading-[1.2] font-bold text-text-primary tracking-tight">
            Mau latihan bagian apa?
          </h1>
          <p className="text-[16px] text-text-muted">
            Pilih satu bagian untuk latihan singkat atau kerjakan kuis campuran.
          </p>
        </div>

        <div className="flex items-center gap-2.5 bg-surface-container-low px-4 py-2.5 rounded-xl shrink-0 self-start md:self-auto">
          <Zap className="w-6 h-6 text-primary fill-primary/20" />
          <div className="flex flex-col">
            <span className="text-[12px] font-semibold text-text-muted">Streak Latihan</span>
            <span className="text-[14px] font-semibold text-primary">
              {Math.min(streakDays, 5)} Hari Berturut-turut
            </span>
          </div>
        </div>
      </div>

      {/* 1. Pilihan Bagian Latihan (Bento Mosaic) */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <span className="text-[12px] font-semibold text-text-muted tracking-widest uppercase">
            01. Modul Spesifik
          </span>
          <span className="text-[12px] font-semibold text-primary">
            Bebas pilih tanpa batas waktu
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {moduleCards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.mode}
                type="button"
                onClick={() => startSession(card.mode)}
                className="group relative bg-surface p-6 rounded-xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-6 cursor-pointer overflow-hidden text-left"
              >
                <div className="absolute -right-4 -top-4 w-24 h-24 bg-surface-container rounded-full opacity-60 group-hover:scale-125 transition-transform duration-300 pointer-events-none" />
                <div className="flex flex-col gap-3 relative z-10 w-full">
                  <div className="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex flex-col mt-1 w-full">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-display text-[20px] font-semibold text-text-primary">
                        {card.title}
                      </h2>
                      <span className="font-jp text-[11px] font-medium text-text-muted shrink-0">
                        {card.jp}
                      </span>
                    </div>
                    <p className="text-[14px] text-text-muted mt-1">{card.desc}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between relative z-10 bg-surface-container-low px-3 py-2 rounded-lg w-full">
                  <div className="flex items-center gap-1.5 text-text-muted text-[12px] font-semibold">
                    <HelpCircle className="w-4 h-4" />
                    <span>{card.countLabel}</span>
                    <span className="text-text-muted/40">•</span>
                    <Clock className="w-4 h-4" />
                    <span>{card.timeLabel}</span>
                  </div>
                  <ArrowRight className="w-5 h-5 text-primary group-hover:translate-x-1 transition-transform shrink-0" />
                </div>
              </button>
            );
          })}

          {/* Kuis Campuran Featured Card */}
          <button
            type="button"
            onClick={() => startSession('mixed')}
            className="group relative bg-gradient-to-br from-primary-container to-primary text-on-primary p-6 rounded-xl shadow-md hover:shadow-xl transition-all flex flex-col justify-between gap-6 cursor-pointer md:col-span-2 lg:col-span-2 overflow-hidden text-left"
          >
            <div className="absolute right-0 bottom-0 translate-x-8 translate-y-8 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10 w-full">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-on-primary shrink-0">
                  <Sparkles className="w-7 h-7" />
                </div>
                <div className="flex flex-col">
                  <span className="px-2.5 py-0.5 rounded-full bg-on-tertiary-container/30 text-tertiary-fixed text-[11px] font-semibold w-fit">
                    REKOMENDASI HARIAN
                  </span>
                  <h2 className="font-display text-[24px] font-bold text-white mt-1">
                    Kuis Campuran
                  </h2>
                  <p className="text-[14px] text-surface-container-high opacity-90">
                    Simulasi kombinasi kilat mencakup seluruh aspek Minna no Nihongo I.
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-start md:items-end shrink-0">
                <span className="font-display text-[20px] text-white font-bold">
                  12 soal inti
                </span>
                <span className="text-[12px] font-semibold text-primary-fixed-dim">
                  sekitar 15 menit
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between relative z-10 bg-white/10 px-4 py-2.5 rounded-xl w-full">
              <span className="text-[14px] font-semibold text-white">
                Mulai Evaluasi Komprehensif
              </span>
              <PlayCircle className="w-6 h-6 text-white group-hover:translate-x-1.5 transition-transform" />
            </div>
          </button>
        </div>
      </section>

      {/* Visual Divider */}
      <div className="flex items-center gap-4 py-1">
        <div className="h-0.5 flex-1 bg-surface-container" />
        <div className="flex items-center gap-1.5 px-4 py-1 rounded-full bg-surface-container text-primary text-[12px] font-semibold">
          <Edit3 className="w-4 h-4" />
          <span>SESI INTERAKTIF AKTIF</span>
        </div>
        <div className="h-0.5 flex-1 bg-surface-container" />
      </div>

      {/* 2. Interactive Question Session */}
      {currentQ && (
        <section
          ref={sessionSectionRef}
          className="max-w-[760px] mx-auto w-full flex flex-col gap-6 scroll-mt-20"
        >
          {/* Progress & Metadata */}
          <div className="bg-surface p-4 rounded-xl shadow-sm flex flex-col gap-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 bg-surface-container text-primary text-[12px] font-semibold rounded-lg">
                  {sessionTitle}
                </span>
                {currentQ.chapterJp && (
                  <span className="font-jp text-[11px] font-medium text-text-muted">
                    {currentQ.chapterJp}
                  </span>
                )}
              </div>
              <span className="text-[14px] font-bold text-primary tabular-nums">
                Soal {currentIndex + 1} dari {questions.length}
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
              <div
                className="h-full bg-primary-container rounded-full transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* Main Question Card */}
          <div className="bg-surface p-6 md:p-8 rounded-xl shadow-sm flex flex-col gap-6">
            {/* Optional Audio Player */}
            {currentQ.audioScriptJp && (
              <div className="bg-surface-container-low p-4 rounded-xl flex flex-col gap-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-primary text-[12px] font-semibold">
                    <Volume2 className="w-[18px] h-[18px]" />
                    <span>Audio Pendukung Percakapan</span>
                  </div>
                  <span className="text-[12px] font-semibold text-text-muted tabular-nums">
                    {isPlayingAudio ? 'Memutar' : 'Siap'} / {currentQ.audioDurationLabel ?? '00:15'}
                  </span>
                </div>

                <div className="w-full h-1.5 bg-surface-container rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-300"
                    style={{ width: `${audioProgress}%` }}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePlayAudio}
                      className="px-3 py-1.5 rounded-lg bg-surface hover:bg-surface-container text-primary text-[12px] font-semibold flex items-center gap-1 shadow-sm transition-colors cursor-pointer"
                    >
                      {isPlayingAudio ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      <span>{isPlayingAudio ? 'Jeda' : 'Putar audio'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        stopSpeaking();
                        setIsPlayingAudio(false);
                        setAudioProgress(0);
                        window.setTimeout(() => handlePlayAudio(), 60);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-surface hover:bg-surface-container text-secondary text-[12px] font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Putar ulang</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowTranscript((v) => !v)}
                    className="px-3 py-1.5 rounded-lg bg-transparent hover:bg-surface-container text-text-muted hover:text-text-primary text-[12px] font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <Subtitles className="w-4 h-4" />
                    <span>{showTranscript ? 'Tutup transkrip' : 'Lihat transkrip'}</span>
                  </button>
                </div>

                {showTranscript && (
                  <div className="mt-1 p-3 rounded-lg bg-surface text-text-primary font-jp text-[16px] leading-relaxed">
                    {currentQ.audioScriptJp}
                  </div>
                )}
              </div>
            )}

            {/* Reading Passage Box */}
            {currentQ.passageJp && (
              <div className="p-4 rounded-xl bg-surface-bright space-y-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                  Wacana Singkat
                </span>
                <p className="font-jp text-[18px] leading-relaxed text-text-primary" lang="ja">
                  {currentQ.passageJp}
                </p>
              </div>
            )}

            {/* Question Prompt */}
            <div className="flex flex-col gap-2 text-center md:text-left py-1">
              <span className="text-[12px] font-semibold text-text-muted tracking-wider uppercase">
                {currentQ.promptLabel}
              </span>
              <div className="p-6 rounded-xl bg-surface-container-low flex flex-col items-center justify-center text-center">
                {currentQ.blankBefore !== undefined ? (
                  <p className="font-jp text-[26px] sm:text-[32px] leading-[1.4] font-bold text-text-primary tracking-wide">
                    {currentQ.blankBefore}{' '}
                    <span className="inline-block px-4 py-0.5 mx-1 rounded-lg bg-surface-container text-primary font-bold shadow-inner">
                      {selectedIdx !== undefined ? currentQ.options[selectedIdx].text : '____'}
                    </span>{' '}
                    {currentQ.blankAfter}
                  </p>
                ) : (
                  <p className="font-jp text-[26px] sm:text-[32px] leading-[1.4] font-bold text-text-primary tracking-wide">
                    {currentQ.questionJp}
                  </p>
                )}
                <p className="text-[15px] text-text-muted mt-3">{currentQ.questionId}</p>
              </div>
            </div>

            {/* Options Grid */}
            <fieldset className="flex flex-col gap-2.5">
              <legend className="sr-only">Pilihan Jawaban</legend>
              {currentQ.options.map((opt, idx) => {
                const isSelected = selectedIdx === idx;
                const showCorrectHighlight = isChecked && idx === currentQ.correctIndex;
                const showWrongHighlight = isChecked && isSelected && idx !== currentQ.correctIndex;

                return (
                  <button
                    key={opt.label}
                    type="button"
                    disabled={isChecked}
                    onClick={() =>
                      setSelectedOptions((prev) => ({
                        ...prev,
                        [currentQ.id]: idx
                      }))
                    }
                    className={`group flex items-center justify-between p-4 rounded-xl transition-all shadow-sm text-left cursor-pointer disabled:cursor-default ${
                      showCorrectHighlight
                        ? 'bg-success-surface text-success ring-1 ring-success/30'
                        : showWrongHighlight
                        ? 'bg-error-surface text-error ring-1 ring-error/30'
                        : isSelected
                        ? 'bg-surface-container text-primary ring-2 ring-primary'
                        : 'bg-surface hover:bg-surface-container-low text-text-primary'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`w-8 h-8 rounded-lg flex items-center justify-center text-[14px] font-bold shrink-0 transition-transform ${
                          showCorrectHighlight
                            ? 'bg-success text-white'
                            : showWrongHighlight
                            ? 'bg-error text-white'
                            : isSelected
                            ? 'bg-primary text-on-primary'
                            : 'bg-surface-container text-primary group-hover:scale-105'
                        }`}
                      >
                        {opt.label}
                      </span>
                      <div className="flex items-baseline gap-2 flex-wrap">
                        <span className="font-jp text-[22px] sm:text-[24px] leading-tight font-medium">
                          {opt.text}
                        </span>
                        {opt.subtext && (
                          <span className="text-[13px] text-text-muted">({opt.subtext})</span>
                        )}
                        {isSelected && !isChecked && (
                          <span className="text-[12px] font-semibold text-primary">
                            (Pilihan dipilih)
                          </span>
                        )}
                      </div>
                    </div>

                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                        showCorrectHighlight
                          ? 'bg-success text-white'
                          : showWrongHighlight
                          ? 'bg-error text-white'
                          : isSelected
                          ? 'bg-primary text-on-primary'
                          : 'border-2 border-outline-variant'
                      }`}
                    >
                      {(isSelected || showCorrectHighlight) && (
                        showWrongHighlight ? <X className="w-4 h-4" /> : <Check className="w-4 h-4" />
                      )}
                    </div>
                  </button>
                );
              })}
            </fieldset>

            {/* Feedback Box */}
            {isChecked && (
              <div
                className={`p-4 rounded-xl flex items-start gap-3.5 shadow-sm ${
                  isCorrectCurrent ? 'bg-success-surface' : 'bg-error-surface'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-white ${
                    isCorrectCurrent ? 'bg-success' : 'bg-error'
                  }`}
                >
                  {isCorrectCurrent ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : (
                    <Info className="w-5 h-5" />
                  )}
                </div>
                <div className="flex flex-col gap-0.5">
                  <span
                    className={`text-[16px] font-bold ${
                      isCorrectCurrent ? 'text-success' : 'text-error'
                    }`}
                  >
                    {isCorrectCurrent
                      ? currentQ.explanationTitle
                      : `Perlu Perbaikan — Jawaban benar: ${currentQ.options[currentQ.correctIndex].label} (${currentQ.options[currentQ.correctIndex].text})`}
                  </span>
                  <p className={`text-[15px] ${isCorrectCurrent ? 'text-success' : 'text-error'}`}>
                    {currentQ.explanationBody}
                  </p>
                </div>
              </div>
            )}

            {/* Primary Question Controls */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
              <button
                type="button"
                disabled={selectedIdx === undefined || isChecked}
                onClick={handleCheckAnswer}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-primary hover:bg-primary-hover disabled:opacity-45 active:scale-[0.98] text-on-primary text-[14px] font-semibold shadow-sm flex items-center justify-center gap-2 transition-all cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
              >
                <CheckCircle2 className="w-5 h-5" />
                <span>Periksa jawaban</span>
              </button>

              <button
                type="button"
                onClick={handleNext}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-surface-container text-primary hover:bg-surface-container-high transition-colors text-[14px] font-semibold flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <span>
                  {currentIndex < questions.length - 1 ? 'Soal berikutnya' : 'Selesaikan kuis'}
                </span>
                <ArrowRight className="w-[18px] h-[18px]" />
              </button>
            </div>

            {/* Secondary Bottom Utilities */}
            <div className="flex items-center justify-between pt-2 text-text-muted">
              <button
                type="button"
                onClick={() => {
                  setSelectedOptions({});
                  setCheckedQuestions({});
                  setCurrentIndex(0);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="flex items-center gap-1.5 text-[12px] font-semibold hover:text-error transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Keluar dari kuis</span>
              </button>
              <button
                type="button"
                onClick={handleFinishSession}
                className="flex items-center gap-1.5 text-[12px] font-semibold hover:text-primary transition-colors cursor-pointer"
              >
                <BarChart3 className="w-4 h-4" />
                <span>Lihat hasil</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Visual Separation */}
      <div className="flex items-center gap-4 py-1">
        <div className="h-0.5 flex-1 bg-surface-container" />
        <div className="flex items-center gap-1.5 px-4 py-1 rounded-full bg-surface-container text-primary text-[12px] font-semibold">
          <FileCheck2 className="w-4 h-4" />
          <span>HASIL &amp; EVALUASI</span>
        </div>
        <div className="h-0.5 flex-1 bg-surface-container" />
      </div>

      {/* 3. Card Hasil Latihan */}
      <section ref={resultSectionRef} className="max-w-[760px] mx-auto w-full flex flex-col gap-6 scroll-mt-20">
        <div className="bg-surface p-6 md:p-8 rounded-xl shadow-sm flex flex-col gap-6">
          {/* Score Banner */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-surface-container-low p-4 rounded-xl">
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-surface-container stroke-current"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    strokeWidth="3.5"
                  />
                  <path
                    className="text-primary stroke-current transition-all duration-500"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    strokeDasharray={`${evalStats.pct}, 100`}
                    strokeLinecap="round"
                    strokeWidth="3.5"
                  />
                </svg>
                <span className="absolute font-display text-[17px] text-primary font-bold tabular-nums">
                  {evalStats.pct}%
                </span>
              </div>
              <div className="flex flex-col">
                <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-primary text-[11px] font-semibold w-fit">
                  SESI SELESAI · {evaluation.title}
                </span>
                <h3 className="font-display text-[24px] font-bold text-text-primary mt-1">
                  Latihan selesai
                </h3>
                <p className="text-[15px] text-text-muted tabular-nums">
                  {evalStats.correct} dari {evalStats.total} jawaban benar
                </p>
              </div>
            </div>

            {evalStats.wrongList.length > 0 && (
              <button
                type="button"
                onClick={() =>
                  startSession('mixed', {
                    customQuestions: evalStats.wrongList,
                    title: 'Ulangi Soal yang Salah'
                  })
                }
                className="px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-on-primary text-[14px] font-semibold shadow-sm flex items-center justify-center gap-1.5 self-start sm:self-center transition-all whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Ulangi soal yang salah</span>
              </button>
            )}
          </div>

          {/* Review Breakdown */}
          <div className="flex flex-col gap-3">
            <span className="text-[12px] font-semibold text-text-muted uppercase tracking-wider">
              Tinjauan Soal
            </span>

            {evaluation.questions.map((q, idx) => {
              const userChoiceIdx = evaluation.answers[q.id];
              const right = userChoiceIdx === q.correctIndex;
              const userChoiceText =
                userChoiceIdx !== undefined ? q.options[userChoiceIdx]?.text : 'Belum dijawab';

              return (
                <div
                  key={q.id}
                  className="bg-surface-container-lowest p-4 rounded-xl shadow-sm flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center ${
                          right ? 'bg-success-surface text-success' : 'bg-error-surface text-error'
                        }`}
                      >
                        {right ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
                      </span>
                      <span className="text-[14px] font-semibold text-text-primary">
                        Soal {idx + 1}: {q.chapterLabel}
                      </span>
                    </div>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold shrink-0 ${
                        right ? 'bg-success-surface text-success' : 'bg-error-surface text-error'
                      }`}
                    >
                      {right ? 'Tepat' : 'Perlu Perbaikan'}
                    </span>
                  </div>

                  <p className="font-jp text-[16px] text-text-primary pl-8">
                    {q.blankBefore !== undefined ? (
                      <>
                        {q.blankBefore}{' '}
                        <span
                          className={`font-bold ${
                            right ? 'text-success' : 'line-through text-error'
                          }`}
                        >
                          {userChoiceText}
                        </span>{' '}
                        {q.blankAfter}
                      </>
                    ) : (
                      <span>
                        {q.questionJp} — Pilihanmu:{' '}
                        <strong className={right ? 'text-success' : 'line-through text-error'}>
                          {userChoiceText}
                        </strong>
                      </span>
                    )}
                  </p>

                  {!right && (
                    <div className="mt-1 ml-8 p-3.5 rounded-xl bg-error-surface flex items-start gap-2.5">
                      <Info className="w-5 h-5 text-error shrink-0 mt-0.5" />
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[14px] text-error font-bold">
                          Penjelasan Tata Bahasa &amp; Kosakata
                        </span>
                        <p className="text-[14px] text-error">
                          Jawaban yang tepat adalah{' '}
                          <strong>{q.options[q.correctIndex].text}</strong>. {q.explanationBody}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Next Step Options */}
          <div className="flex flex-col sm:flex-row items-center justify-end gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container text-text-primary text-[14px] font-semibold transition-colors text-center cursor-pointer"
            >
              Kembali ke Daftar Latihan
            </button>
            <button
              type="button"
              onClick={() => onNavigate('materi')}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-on-primary text-[14px] font-semibold shadow-sm transition-all text-center cursor-pointer"
            >
              Lanjut ke Bab {Math.min(25, activeChapterId + 1)}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
