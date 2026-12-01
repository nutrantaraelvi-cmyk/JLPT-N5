import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Flag,
  GitBranch,
  Headphones,
  Info,
  Languages,
  Lightbulb,
  RefreshCw,
  RotateCcw,
  TrendingUp,
  Volume2,
  XCircle
} from 'lucide-react';
import { NavTab, ReviewItem, SimulationAttemptRecord, SkillCategory } from '../types/jlpt';
import { speakJapanese, stopSpeaking } from '../utils/audio';

interface ProgresPageProps {
  vocabMastered: number;
  kanjiMastered: number;
  completedChaptersCount: number;
  skillScores: Record<SkillCategory, { correct: number; total: number }>;
  reviewItems: ReviewItem[];
  simulationHistory: SimulationAttemptRecord[];
  onMarkReviewSolved: (reviewId: string) => void;
  onResetReviewSession: () => void;
  onLaunchSkillPractice: (skill: SkillCategory, chapterId?: number) => void;
  onNavigate: (tab: NavTab) => void;
}

type ReviewFilter = 'all' | SkillCategory;

export const ProgresPage: React.FC<ProgresPageProps> = ({
  vocabMastered,
  kanjiMastered,
  completedChaptersCount,
  skillScores,
  reviewItems,
  simulationHistory,
  onMarkReviewSolved,
  onResetReviewSession,
  onLaunchSkillPractice,
  onNavigate
}) => {
  const reviewListRef = useRef<HTMLDivElement | null>(null);
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const [wrongAttempts, setWrongAttempts] = useState<Record<string, number[]>>({});
  const [revealedExplanations, setRevealedExplanations] = useState<Record<string, boolean>>({});
  const [playingReviewId, setPlayingReviewId] = useState<string | null>(null);
  const [showHistoryModal, setShowHistoryModal] = useState(false);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const vocabPct = Math.min(100, Math.round((vocabMastered / 1000) * 100));
  const kanjiPct = Math.min(100, Math.round((kanjiMastered / 100) * 100));
  const chapterPct = Math.min(100, Math.round((completedChaptersCount / 25) * 100));

  const skillMeta: {
    key: SkillCategory;
    label: string;
    icon: React.FC<{ className?: string }>;
  }[] = [
    { key: 'vocab', label: 'Kosakata dan Kanji', icon: Languages },
    { key: 'grammar', label: 'Tata Bahasa', icon: GitBranch },
    { key: 'reading', label: 'Membaca', icon: BookOpen },
    { key: 'listening', label: 'Menyimak', icon: Headphones }
  ];

  const averageAccuracy = useMemo(() => {
    const pcts = skillMeta.map((s) => {
      const sc = skillScores[s.key];
      return sc.total > 0 ? (sc.correct / sc.total) * 100 : 0;
    });
    const avg = pcts.reduce((acc, v) => acc + v, 0) / pcts.length;
    return avg.toFixed(1);
  }, [skillScores]);

  const filteredReviews = useMemo(() => {
    if (filter === 'all') return reviewItems;
    return reviewItems.filter((item) => item.category === filter);
  }, [reviewItems, filter]);

  const allSolved = reviewItems.length > 0 && reviewItems.every((r) => r.solved);
  const pendingCount = reviewItems.filter((r) => !r.solved).length;

  const handleSelectReviewOption = (item: ReviewItem, idx: number) => {
    if (item.solved) return;
    if (idx === item.correctIndex) {
      onMarkReviewSolved(item.id);
      setRevealedExplanations((prev) => ({ ...prev, [item.id]: true }));
    } else {
      setWrongAttempts((prev) => {
        const current = prev[item.id] ?? [];
        return {
          ...prev,
          [item.id]: current.includes(idx) ? current : [...current, idx]
        };
      });
      setRevealedExplanations((prev) => ({ ...prev, [item.id]: true }));
    }
  };

  const handlePlayReviewAudio = (item: ReviewItem) => {
    if (!item.audioScriptJp) return;
    if (playingReviewId === item.id) {
      stopSpeaking();
      setPlayingReviewId(null);
      return;
    }
    setPlayingReviewId(item.id);
    speakJapanese(item.audioScriptJp, {
      onEnd: () => setPlayingReviewId(null)
    });
  };

  return (
    <div className="max-w-[1200px] w-full mx-auto px-4 md:px-8 py-6 flex flex-col gap-8">
      {/* Header Block */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container text-primary text-[12px] font-semibold w-fit">
            <TrendingUp className="w-4 h-4" />
            <span>Analisis Kemajuan &amp; Ulasan Berkala</span>
          </div>
          <h1 className="font-display text-[32px] sm:text-[40px] leading-[1.2] font-bold text-text-primary tracking-tight">
            Bagaimana hasil belajarmu?
          </h1>
          <p className="text-[16px] lg:text-[18px] text-text-muted">
            Cek hasil latihan terakhir dan pilih bagian yang ingin kamu ulang.
          </p>
        </div>

        {/* Readiness Indicator */}
        <div className="flex items-center gap-3 bg-surface p-3 rounded-xl shadow-sm shrink-0 self-start md:self-auto">
          <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary font-display text-[20px] font-bold">
            N5
          </div>
          <div className="pr-2">
            <p className="text-[12px] font-semibold text-text-muted">Status Kelayakan</p>
            <p className="text-[14px] font-semibold text-success flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" />
              <span>Jalur Terjadwal (On Track)</span>
            </p>
          </div>
        </div>
      </div>

      {/* Top Bento Section: Target Pribadi & Hasil Keterampilan */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* 1. Target Pribadi */}
        <section className="lg:col-span-5 bg-surface rounded-xl p-6 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-6 gap-2">
            <div className="flex items-center gap-2">
              <Flag className="w-[22px] h-[22px] text-primary" />
              <h2 className="font-display text-[24px] font-bold text-text-primary">
                Target Pribadi
              </h2>
            </div>
            <span className="text-[12px] px-2.5 py-1 rounded-full bg-surface-container text-primary font-semibold whitespace-nowrap">
              Minna no Nihongo 1
            </span>
          </div>

          <div className="space-y-6 flex-1">
            {/* Metric 1: Kosakata */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-baseline">
                <span className="text-[14px] font-semibold text-text-primary">Kosakata</span>
                <span className="text-[12px] font-semibold text-text-muted tabular-nums">
                  {vocabMastered} dari 1.000 kosakata hafal
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
                <div
                  className="h-full bg-primary-container rounded-full transition-all duration-700"
                  style={{ width: `${vocabPct}%` }}
                />
              </div>
              <div className="flex justify-end">
                <span className="text-[12px] text-primary font-semibold tabular-nums">
                  {vocabPct}% tercapai
                </span>
              </div>
            </div>

            {/* Metric 2: Kanji */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-baseline">
                <span className="text-[14px] font-semibold text-text-primary">Kanji Dasar</span>
                <span className="text-[12px] font-semibold text-text-muted tabular-nums">
                  {kanjiMastered} dari 100 kanji hafal
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
                <div
                  className="h-full bg-primary-container rounded-full transition-all duration-700"
                  style={{ width: `${kanjiPct}%` }}
                />
              </div>
              <div className="flex justify-end">
                <span className="text-[12px] text-primary font-semibold tabular-nums">
                  {kanjiPct}% tercapai
                </span>
              </div>
            </div>

            {/* Metric 3: Bab */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-baseline">
                <span className="text-[14px] font-semibold text-text-primary">Kurikulum Bab</span>
                <span className="text-[12px] font-semibold text-text-muted tabular-nums">
                  {completedChaptersCount} dari 25 bab tuntas
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
                <div
                  className="h-full bg-primary-container rounded-full transition-all duration-700"
                  style={{ width: `${chapterPct}%` }}
                />
              </div>
              <div className="flex justify-end">
                <span className="text-[12px] text-primary font-semibold tabular-nums">
                  {chapterPct}% tercapai
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 bg-surface-container-low rounded-lg p-3 flex items-start gap-2 text-text-muted">
            <Info className="w-[18px] h-[18px] text-primary shrink-0 mt-0.5" />
            <p className="text-[13px] leading-snug">
              Satu kartu dihitung hafal jika dua jawaban terakhir benar.
            </p>
          </div>
        </section>

        {/* 2. Hasil Keterampilan Terakhir */}
        <section className="lg:col-span-7 bg-surface rounded-xl p-6 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4 gap-2">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-[22px] h-[22px] text-primary" />
              <h2 className="font-display text-[24px] font-bold text-text-primary">
                Hasil Keterampilan Terakhir
              </h2>
            </div>
            <span className="text-[12px] font-semibold text-text-muted">
              Terbaru: Evaluasi Terkini
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-auto">
            {skillMeta.map((skill) => {
              const Icon = skill.icon;
              const score = skillScores[skill.key];
              const pct = score.total > 0 ? Math.round((score.correct / score.total) * 100) : 0;
              const isHigh = pct >= 75;
              return (
                <div
                  key={skill.key}
                  className="p-4 rounded-xl bg-surface-container-low flex flex-col justify-between gap-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <Icon className="w-5 h-5 text-primary shrink-0" />
                      <span className="text-[14px] font-semibold text-text-primary">
                        {skill.label}
                      </span>
                    </div>
                    <span
                      className={`text-[14px] font-bold tabular-nums ${
                        isHigh ? 'text-success' : 'text-primary'
                      }`}
                    >
                      {pct}%
                    </span>
                  </div>
                  <p className="text-[13px] text-text-muted tabular-nums">
                    {score.correct} dari {score.total} jawaban benar pada latihan terakhir
                  </p>
                  <div className="w-full h-1.5 rounded-full bg-surface-container overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isHigh ? 'bg-success' : 'bg-primary-container'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-5 pt-3 flex flex-wrap items-center justify-between gap-2 text-text-muted">
            <div className="flex items-center gap-2 text-[12px] font-semibold">
              <CheckCircle2 className="w-4 h-4 text-success" />
              <span className="tabular-nums">Rata-rata Akurasi: {averageAccuracy}%</span>
            </div>
            <span className="text-primary text-[12px] font-semibold">
              Standar Lulus N5: ≥ 60% per bagian
            </span>
          </div>
        </section>
      </div>

      {/* 3. Bagian yang Perlu Latihan / Diulang */}
      <section className="bg-surface rounded-xl p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <RotateCcw className="w-6 h-6 text-primary" />
            <h2 className="font-display text-[24px] font-bold text-text-primary">
              Bagian yang perlu diulang
            </h2>
          </div>
          <span className="text-[13px] text-text-muted">
            Berdasarkan kekeliruan pada 2 tes terakhir
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors flex items-center justify-between gap-4 group">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-surface flex items-center justify-center text-primary font-jp text-[20px] font-bold shrink-0 shadow-sm">
                で
              </div>
              <div>
                <p className="text-[16px] font-semibold text-text-primary group-hover:text-primary transition-colors">
                  Latih Partikel で dan を (Bab 6)
                </p>
                <p className="text-[13px] text-text-muted">
                  3 kesalahan identifikasi tempat aksi &amp; objek verba
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onLaunchSkillPractice('grammar', 6)}
              className="px-4 h-10 rounded-xl bg-surface-container text-primary hover:bg-primary hover:text-on-primary text-[14px] font-semibold transition-all shrink-0 cursor-pointer"
            >
              Latih
            </button>
          </div>

          <div className="p-4 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors flex items-center justify-between gap-4 group">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-surface flex items-center justify-center text-primary font-jp text-[20px] font-bold shrink-0 shadow-sm">
                行
              </div>
              <div>
                <p className="text-[16px] font-semibold text-text-primary group-hover:text-primary transition-colors">
                  Latih Verba Gerak Ikimasu / Kimasu (Bab 5)
                </p>
                <p className="text-[13px] text-text-muted">
                  2 keraguan arah orientasi pembicara vs lawan bicara
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onLaunchSkillPractice('grammar', 5)}
              className="px-4 h-10 rounded-xl bg-surface-container text-primary hover:bg-primary hover:text-on-primary text-[14px] font-semibold transition-all shrink-0 cursor-pointer"
            >
              Latih
            </button>
          </div>
        </div>
      </section>

      {/* 4. Daftar Soal yang Perlu Diulang */}
      <section className="bg-surface rounded-xl p-6 shadow-sm flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <AlertCircle className="w-6 h-6 text-primary" />
              <h2 className="font-display text-[24px] font-bold text-text-primary">
                Soal yang perlu diulang
              </h2>
            </div>
            <p className="text-[16px] text-text-muted mt-1">
              Coba jawab lagi. Pembahasan muncul setelah kamu memeriksa jawaban.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              if (allSolved) {
                onResetReviewSession();
                setWrongAttempts({});
                setRevealedExplanations({});
              } else {
                reviewListRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
            className={`h-11 px-6 rounded-xl bg-primary hover:bg-primary-hover active:scale-[0.98] text-on-primary text-[14px] font-semibold flex items-center justify-center gap-2 shadow-sm transition-all shrink-0 cursor-pointer whitespace-nowrap ${
              allSolved ? 'opacity-85' : ''
            }`}
          >
            <RefreshCw className="w-[18px] h-[18px]" />
            <span>
              {allSolved ? 'Ulangi sesi lagi' : `Ulangi ${pendingCount} soal`}
            </span>
          </button>
        </div>

        {/* Filter Controls */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {(
            [
              { id: 'all', label: 'Semua' },
              { id: 'vocab', label: 'Kosakata dan Kanji' },
              { id: 'grammar', label: 'Tata Bahasa' },
              { id: 'reading', label: 'Membaca' },
              { id: 'listening', label: 'Menyimak' }
            ] as { id: ReviewFilter; label: string }[]
          ).map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`px-4 py-1.5 rounded-full text-[12px] whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-surface-container text-primary font-semibold'
                    : 'bg-surface-container-low text-text-muted hover:text-text-primary font-medium'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Review Question Cards List */}
        <div ref={reviewListRef} className="space-y-4 scroll-mt-24">
          {filteredReviews.length === 0 ? (
            <div className="p-8 rounded-xl bg-surface-container-low text-center space-y-2">
              <p className="text-[16px] font-semibold text-text-primary">
                Tidak ada soal ulangan di kategori ini
              </p>
              <p className="text-[14px] text-text-muted">
                Pilih filter "Semua" atau kerjakan kuis baru di menu Latihan.
              </p>
            </div>
          ) : (
            filteredReviews.map((item, idx) => {
              const wrongForCard = wrongAttempts[item.id] ?? [];
              const showExpl = Boolean(revealedExplanations[item.id] || item.solved);

              return (
                <article
                  key={item.id}
                  className="p-4 md:p-6 rounded-xl bg-surface-container-low transition-all"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-primary text-[12px] font-semibold">
                        {item.categoryLabel}
                      </span>
                      {item.solved ? (
                        <span className="text-[12px] text-success font-semibold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Sudah dikuasai
                        </span>
                      ) : (
                        <span className="text-[12px] text-error font-semibold flex items-center gap-1">
                          <XCircle className="w-3.5 h-3.5" /> Salah pada sesi terakhir
                        </span>
                      )}
                    </div>
                    <span className="text-[12px] font-semibold text-text-muted tabular-nums">
                      Soal #{idx + 1}
                    </span>
                  </div>

                  {/* Audio Player if Listening */}
                  {item.audioScriptJp && (
                    <div className="p-3 rounded-xl bg-surface mb-4 flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => handlePlayReviewAudio(item)}
                        className="flex items-center gap-2 px-4 py-1.5 rounded-lg bg-surface-container text-primary hover:bg-primary hover:text-on-primary text-[14px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Volume2 className="w-5 h-5" />
                        <span>
                          {playingReviewId === item.id ? 'Memutar Audio...' : 'Dengarkan Audio'}
                        </span>
                      </button>
                      <div className="flex-1 hidden sm:flex items-center gap-2">
                        <span className="text-[12px] text-text-muted tabular-nums">
                          {playingReviewId === item.id ? '0:06' : '0:00'}
                        </span>
                        <div className="flex-1 h-1.5 rounded-full bg-surface-container overflow-hidden">
                          <div
                            className={`h-full bg-primary rounded-full transition-all ${
                              playingReviewId === item.id ? 'w-3/4' : 'w-1/3'
                            }`}
                          />
                        </div>
                        <span className="text-[12px] text-text-muted tabular-nums">0:12</span>
                      </div>
                      <span className="text-[12px] font-semibold text-text-muted shrink-0">
                        {item.audioDialogLabel ?? item.chapterLabel}
                      </span>
                    </div>
                  )}

                  {/* Question Prompt */}
                  <div className="mb-4">
                    {item.kanjiBig ? (
                      <div className="flex items-baseline gap-3">
                        <span className="font-jp text-[32px] font-bold text-text-primary">
                          {item.kanjiBig}
                        </span>
                        <span className="text-[12px] text-text-muted">{item.kanjiHint}</span>
                      </div>
                    ) : !item.audioScriptJp ? (
                      <p className="font-jp text-[18px] leading-[32px] text-text-primary font-medium">
                        {item.promptJp}
                      </p>
                    ) : null}
                    <p
                      className={`${
                        item.audioScriptJp ? 'text-[16px] text-text-primary font-medium' : 'text-[14px] text-text-muted mt-1'
                      }`}
                    >
                      {item.promptId}
                    </p>
                  </div>

                  {/* Options Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                    {item.options.map((opt, oIdx) => {
                      const isCorrectOption = item.solved && oIdx === item.correctIndex;
                      const isWrongClicked = wrongForCard.includes(oIdx);

                      return (
                        <button
                          key={opt.label}
                          type="button"
                          disabled={Boolean(item.solved)}
                          onClick={() => handleSelectReviewOption(item, oIdx)}
                          className={`text-left p-3 rounded-xl text-[14px] font-semibold transition-all flex items-center justify-between cursor-pointer disabled:cursor-not-allowed ${
                            isCorrectOption
                              ? 'bg-success-surface text-success'
                              : isWrongClicked
                              ? 'bg-error-surface text-error'
                              : item.solved
                              ? 'bg-surface text-text-muted opacity-50'
                              : 'bg-surface hover:bg-surface-container text-text-primary'
                          }`}
                        >
                          <span>
                            {opt.label}. {opt.text}
                          </span>
                          {isCorrectOption && <CheckCircle2 className="w-[18px] h-[18px] text-success shrink-0" />}
                          {isWrongClicked && !isCorrectOption && (
                            <XCircle className="w-[18px] h-[18px] text-error shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Explanation Box */}
                  {showExpl && (
                    <div className="p-3.5 rounded-lg bg-surface text-[14px]">
                      <div className="flex items-start gap-2 text-success">
                        <Lightbulb className="w-[18px] h-[18px] shrink-0 mt-0.5" />
                        <div>
                          <p className="text-[13px] font-semibold">
                            {item.explanationCorrectLabel}
                          </p>
                          <p className="text-text-muted mt-0.5">{item.explanationBody}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })
          )}
        </div>

        {/* Completion Banner */}
        {allSolved && (
          <div className="p-6 rounded-xl bg-success-surface flex flex-col sm:flex-row items-center justify-between gap-4 transition-all">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-success text-white flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display text-[20px] font-semibold text-success">
                  Hebat, target ulangan tercapai!
                </h3>
                <p className="text-[15px] text-text-primary font-medium mt-0.5">
                  Kamu sudah mengulang semua soal dalam sesi ini.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setShowHistoryModal(true)}
                className="px-4 py-2 rounded-xl bg-surface text-text-primary hover:bg-surface-container text-[14px] font-semibold transition-colors shadow-sm cursor-pointer whitespace-nowrap"
              >
                Buka Riwayat
              </button>
              <button
                type="button"
                onClick={() => onNavigate('hari-ini')}
                className="px-4 py-2 rounded-xl bg-primary text-on-primary hover:bg-primary-hover text-[14px] font-semibold transition-colors shadow-sm cursor-pointer whitespace-nowrap"
              >
                Lanjut Pelajaran Baru
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Modal: Riwayat Evaluasi */}
      {showHistoryModal && (
        <div
          className="fixed inset-0 z-50 bg-on-surface/40 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-surface rounded-2xl max-w-lg w-full p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-[20px] font-bold text-text-primary">
                Riwayat Simulasi &amp; Evaluasi
              </h3>
              <button
                type="button"
                onClick={() => setShowHistoryModal(false)}
                className="px-3 py-1 rounded-lg bg-surface-bright text-text-primary text-[13px] font-semibold cursor-pointer"
              >
                Tutup
              </button>
            </div>
            <div className="space-y-2.5 max-h-72 overflow-y-auto">
              {simulationHistory.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl bg-surface-container-low flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-[14px] font-semibold text-text-primary">{item.modeTitle}</p>
                    <p className="text-[12px] text-text-muted">
                      {item.dateLabel} · {item.totalCorrect}/{item.totalQuestions} benar
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="font-display text-[18px] font-bold text-primary tabular-nums">
                      {item.scaledScore}/180
                    </span>
                    <span
                      className={`block text-[11px] font-semibold ${
                        item.passed ? 'text-success' : 'text-error'
                      }`}
                    >
                      {item.passed ? 'Lulus' : 'Perlu Latihan'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
