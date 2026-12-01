import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  BellRing,
  Bookmark,
  BookOpen,
  Calendar,
  CalendarCheck,
  CheckCheck,
  CheckCircle2,
  ChevronDown,
  Clock,
  Flag,
  Headphones,
  HelpCircle,
  RotateCcw,
  Save,
  SlidersHorizontal,
  Timer
} from 'lucide-react';
import studyDeskImg from '../assets/study-desk.png';
import { CHAPTERS } from '../data/chapters';
import { NavTab, StudySchedule } from '../types/jlpt';
import { speakJapanese, stopSpeaking } from '../utils/audio';

interface HariIniPageProps {
  activeChapterId: number;
  todayAnsweredCount: number;
  missedSessionsResolved: boolean;
  todayGoalCompleted: boolean;
  pendingReviewCount: number;
  schedule: StudySchedule;
  onUpdateSchedule: (next: StudySchedule) => void;
  onMarkAllDone: () => void;
  onNavigate: (tab: NavTab) => void;
  onStartChapterQuiz: (chapterId: number) => void;
}

export const HariIniPage: React.FC<HariIniPageProps> = ({
  activeChapterId,
  todayAnsweredCount,
  missedSessionsResolved,
  todayGoalCompleted,
  pendingReviewCount,
  schedule,
  onUpdateSchedule,
  onMarkAllDone,
  onNavigate,
  onStartChapterQuiz
}) => {
  const activeChapter = CHAPTERS.find((c) => c.id === activeChapterId) ?? CHAPTERS[5];

  const [examDate, setExamDate] = useState(schedule.examDate);
  const [dailyMinutes, setDailyMinutes] = useState<20 | 30 | 45>(schedule.dailyMinutes);
  const [lastLesson, setLastLesson] = useState<number>(schedule.lastLesson);
  const [showToast, setShowToast] = useState(false);
  const [isPlayingVocab, setIsPlayingVocab] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setExamDate(schedule.examDate);
    setDailyMinutes(schedule.dailyMinutes);
    setLastLesson(schedule.lastLesson);
  }, [schedule]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const handlePlayChapterAudio = () => {
    if (isPlayingVocab) {
      stopSpeaking();
      setIsPlayingVocab(false);
      return;
    }
    const vocabText = activeChapter.vocabulary
      .slice(0, 4)
      .map((v) => v.jp)
      .join('。');
    setIsPlayingVocab(true);
    speakJapanese(`${activeChapter.kanaTitle}。${vocabText}`, {
      onEnd: () => setIsPlayingVocab(false)
    });
  };

  const handleSaveSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSchedule({
      examDate: examDate.trim() || '1 Desember 2024',
      dailyMinutes,
      lastLesson
    });
    setShowToast(true);
    window.setTimeout(() => setShowToast(false), 3500);
  };

  const progressPct = Math.min(100, Math.round((todayAnsweredCount / 10) * 100));

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 space-y-8">
      {/* Header Section with Japanese Subtitle */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container text-primary text-[12px] font-semibold">
            <span>Sesi Belajar Aktif</span>
            <span className="text-text-muted" aria-hidden="true">·</span>
            <span className="font-jp text-[11px] font-medium">きょうのべんきょう</span>
          </div>
          <h1 className="font-display text-[28px] sm:text-[36px] lg:text-[40px] leading-[1.2] font-bold text-text-primary tracking-tight text-balance">
            Apa yang mau kamu pelajari hari ini?
          </h1>
          <p className="text-[16px] lg:text-[18px] leading-relaxed text-text-muted">
            Lanjutkan babmu atau ulangi soal yang masih sulit.
          </p>
        </div>

        {/* Quick Target Widget */}
        <div className="flex items-center gap-3 p-3 rounded-2xl bg-surface shadow-sm self-start md:self-auto shrink-0">
          <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center text-primary">
            <Calendar className="w-[22px] h-[22px]" />
          </div>
          <div>
            <p className="text-[12px] font-semibold text-text-muted">Target Ujian</p>
            <p className="text-[14px] font-semibold text-text-primary whitespace-nowrap">
              JLPT N5 · {schedule.examDate}
            </p>
          </div>
        </div>
      </div>

      {/* 1. Hero / Priority Task Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Priority Task Card */}
        <div className="lg:col-span-7 bg-surface rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -right-16 -top-16 w-64 h-64 bg-surface-container rounded-full blur-3xl opacity-60 pointer-events-none" />
          <div className="relative space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="px-2.5 py-1 rounded-full bg-surface-container text-primary text-[12px] font-semibold uppercase tracking-wider">
                Tugas Utama Hari Ini
              </span>
              <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-text-muted tabular-nums">
                <Clock className="w-4 h-4 text-primary" />
                <span>{schedule.dailyMinutes} menit, 10 soal</span>
              </span>
            </div>

            <div className="space-y-1.5">
              <div className="font-jp text-[32px] leading-[44px] font-bold text-text-primary">
                {activeChapter.kanjiTitle}{' '}
                <span className="text-[18px] leading-[32px] font-normal text-text-muted">
                  （{activeChapter.kanaTitle}）
                </span>
              </div>
              <h2 className="font-display text-[24px] leading-[30px] font-bold text-text-primary">
                Bab {activeChapter.id}. {activeChapter.title}
              </h2>
              <p className="text-[16px] leading-[24px] text-text-muted">
                {activeChapter.shortDesc}
              </p>
            </div>

            {/* Micro Progress Bar */}
            <div className="space-y-1.5 pt-1">
              <div className="flex justify-between text-[12px] font-semibold text-text-muted">
                <span>Kemajuan Bab Ini</span>
                <span className="text-primary tabular-nums">{todayAnsweredCount} / 10 Soal</span>
              </div>
              <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>

          <div className="pt-6 relative flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('materi')}
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-primary hover:bg-primary-hover active:scale-[0.98] text-on-primary rounded-xl text-[14px] font-semibold shadow-md transition-all whitespace-nowrap cursor-pointer"
            >
              <span>Lanjut belajar</span>
              <ArrowRight className="w-[18px] h-[18px]" />
            </button>
            <button
              type="button"
              onClick={handlePlayChapterAudio}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-primary bg-surface-container hover:bg-surface-container-high transition-colors text-[14px] font-semibold whitespace-nowrap cursor-pointer"
            >
              <Headphones className="w-[18px] h-[18px]" />
              <span>{isPlayingVocab ? 'Mengucapkan...' : 'Audio Kosakata'}</span>
            </button>
          </div>
        </div>

        {/* Editorial Photo Card */}
        <div className="lg:col-span-5 relative rounded-2xl overflow-hidden shadow-sm min-h-[280px] lg:min-h-full bg-surface-container-low">
          {!imgError ? (
            <img
              alt="Meja belajar bahasa Jepang dengan buku catatan dan kamus di pagi hari"
              className="w-full h-full object-cover rounded-2xl"
              src={studyDeskImg}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="w-full h-full min-h-[280px] bg-gradient-to-br from-surface-container via-surface-container-high to-primary/20 flex items-center justify-center p-8">
              <BookOpen className="w-16 h-16 text-primary/40" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-text-primary/80 via-text-primary/25 to-transparent flex flex-col justify-end p-6">
            <div className="backdrop-blur-md bg-surface/92 rounded-xl p-4 space-y-1">
              <div className="flex items-center gap-1.5 text-primary text-[12px] font-semibold">
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>Suasana Belajar Tenang</span>
              </div>
              <p className="text-[14px] leading-[20px] text-text-primary">
                Fokus {schedule.dailyMinutes} menit tanpa gawai berlebih membantu daya ingat partikel dan kanji lebih tahan lama.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Grid Kartu Aktivitas Hari Ini */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-5 rounded-full bg-primary" aria-hidden="true" />
            <h3 className="font-display text-[20px] leading-[26px] font-semibold text-text-primary">
              Aktivitas Pembelajaran
            </h3>
          </div>
          <span className="text-[12px] font-semibold text-text-muted">
            Tersimpan di perangkat
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Kartu Ulangan (Spaced Repetition) */}
          <div className="bg-surface rounded-2xl p-6 shadow-sm flex flex-col justify-between space-y-6 transition-transform hover:-translate-y-0.5">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-surface-container text-primary flex items-center justify-center">
                <HelpCircle className="w-[26px] h-[26px]" />
              </div>
              <div>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-primary text-[12px] font-semibold">
                  Pengulangan Berkala
                </span>
                <h4 className="font-display text-[20px] leading-[26px] font-semibold text-text-primary mt-2">
                  {pendingReviewCount > 0 ? `${pendingReviewCount} soal siap diulang` : 'Semua ulangan selesai'}
                </h4>
              </div>
              <p className="text-[14px] leading-[20px] text-text-muted">
                Kosakata Bab 4 dan pola kalimat lampau Bab 5 perlu disegarkan kembali agar tidak lupa.
              </p>
            </div>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => onNavigate('progres')}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-surface-container text-primary hover:bg-surface-container-high active:scale-[0.98] rounded-xl text-[14px] font-semibold transition-all cursor-pointer"
              >
                <RotateCcw className="w-[18px] h-[18px]" />
                <span>Ulangi soal</span>
              </button>
            </div>
          </div>

          {/* Kartu Jadwal */}
          <div className="bg-surface rounded-2xl p-6 shadow-sm flex flex-col justify-between space-y-6 transition-transform hover:-translate-y-0.5">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-surface-container text-primary flex items-center justify-center">
                <CalendarCheck className="w-[26px] h-[26px]" />
              </div>
              <div>
                <span className="px-2 py-0.5 rounded bg-surface-container text-primary text-[12px] font-semibold">
                  Rencana Belajar
                </span>
                <h4 className="font-display text-[20px] leading-[26px] font-semibold text-text-primary mt-2">
                  Jadwal belajarmu
                </h4>
              </div>
              <ul className="space-y-1.5 text-[14px] text-text-muted">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  <span>
                    Sesi hari ini: <strong className="text-text-primary">Bab {activeChapter.id}</strong>
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Timer className="w-4 h-4 text-primary shrink-0" />
                  <span>
                    Target: <strong className="text-text-primary">{schedule.dailyMinutes} menit per hari</strong>
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Flag className="w-4 h-4 text-primary shrink-0" />
                  <span>
                    Ujian: <strong className="text-text-primary">JLPT N5 {schedule.examDate}</strong>
                  </span>
                </li>
              </ul>
            </div>
            <div className="pt-1">
              <a
                href="#atur-jadwal"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-surface-container-low text-primary hover:bg-surface-container active:scale-[0.98] rounded-xl text-[14px] font-semibold transition-all"
              >
                <span>Lihat jadwal lengkap</span>
                <ArrowDown className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Kartu Status & Notifikasi */}
          <div className="bg-surface rounded-2xl p-6 shadow-sm flex flex-col justify-between space-y-4 transition-transform hover:-translate-y-0.5">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-surface-container text-primary flex items-center justify-center">
                <BellRing className="w-[26px] h-[26px]" />
              </div>
              <div>
                <span className="px-2 py-0.5 rounded bg-surface-container text-primary text-[12px] font-semibold">
                  Status Harian
                </span>
                <h4 className="font-display text-[20px] leading-[26px] font-semibold text-text-primary mt-2">
                  Notifikasi Sesi
                </h4>
              </div>

              {!missedSessionsResolved && (
                <div className="p-3 rounded-xl bg-tertiary-fixed text-on-tertiary-fixed space-y-1">
                  <div className="flex items-center gap-1.5 text-[12px] font-semibold">
                    <AlertTriangle className="w-4 h-4 text-tertiary shrink-0" />
                    <span>Sesi terlewat</span>
                  </div>
                  <p className="text-[13px] text-on-tertiary-fixed-variant leading-relaxed">
                    Ada sesi yang belum selesai. Pilih sesi yang ingin kamu lanjutkan hari ini.
                  </p>
                </div>
              )}

              <div className="p-3 rounded-xl bg-success-surface text-success space-y-1">
                <div className="flex items-center gap-1.5 text-[12px] font-semibold">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{todayGoalCompleted ? 'Target hari ini selesai' : 'Siap capai target hari ini'}</span>
                </div>
                <p className="text-[13px] leading-relaxed text-success">
                  {todayGoalCompleted
                    ? 'Latihan hari ini selesai. Kamu bisa lanjut ke bab berikutnya atau kembali besok.'
                    : `Selesaikan kuis Bab ${activeChapter.id} untuk menuntaskan target ${schedule.dailyMinutes} menitmu.`}
                </p>
              </div>
            </div>

            <div className="pt-1 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => onStartChapterQuiz(activeChapter.id)}
                className="text-text-muted hover:text-primary text-[12px] font-semibold transition-colors cursor-pointer"
              >
                Mulai kuis Bab {activeChapter.id}
              </button>
              <button
                type="button"
                onClick={onMarkAllDone}
                className="text-primary hover:text-primary-hover text-[12px] font-semibold inline-flex items-center gap-1 cursor-pointer"
              >
                <span>{missedSessionsResolved ? 'Sudah ditandai' : 'Tandai selesai semua'}</span>
                <CheckCheck className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Bagian Pengaturan Awal (Settings Form) */}
      <div className="bg-surface rounded-2xl p-6 sm:p-8 shadow-sm space-y-6" id="atur-jadwal">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-1">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-primary text-[12px] font-semibold">
              <SlidersHorizontal className="w-[18px] h-[18px]" />
              <span>Personalisasi Belajar</span>
            </div>
            <h3 className="font-display text-[24px] leading-[30px] font-bold text-text-primary">
              Atur jadwal belajarmu
            </h3>
            <p className="text-[16px] leading-[24px] text-text-muted">
              Sesuaikan ritme belajarmu agar tetap santai dan konsisten menjelang ujian JLPT N5.
            </p>
          </div>
        </div>

        <form className="grid grid-cols-1 md:grid-cols-3 gap-6" onSubmit={handleSaveSchedule}>
          {/* Input Tanggal Ujian */}
          <div className="space-y-1.5">
            <label className="block text-[14px] font-semibold text-text-primary" htmlFor="examDate">
              Tanggal ujian
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted">
                <Calendar className="w-5 h-5" />
              </div>
              <input
                id="examDate"
                type="text"
                value={examDate}
                onChange={(e) => setExamDate(e.target.value)}
                placeholder="Contoh: 1 Desember 2024"
                className="w-full h-12 pl-11 pr-4 bg-surface-bright rounded-xl text-text-primary text-[16px] focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary transition-all"
              />
            </div>
            <p className="text-[12px] text-text-muted">
              Jadwal ujian JLPT biasanya diadakan minggu pertama Juli &amp; Desember.
            </p>
          </div>

          {/* Pilihan Waktu Belajar Per Hari */}
          <div className="space-y-1.5">
            <span className="block text-[14px] font-semibold text-text-primary">
              Waktu belajar per hari
            </span>
            <div className="grid grid-cols-3 gap-2 h-12 items-center">
              {([20, 30, 45] as const).map((min) => {
                const selected = dailyMinutes === min;
                return (
                  <button
                    key={min}
                    type="button"
                    onClick={() => setDailyMinutes(min)}
                    className={`h-full px-2 rounded-xl text-[13px] font-semibold flex items-center justify-center transition-all duration-150 cursor-pointer whitespace-nowrap ${
                      selected
                        ? 'bg-surface-container text-primary ring-1 ring-primary/20'
                        : 'bg-surface-bright text-text-muted hover:text-text-primary'
                    }`}
                  >
                    {min} menit
                  </button>
                );
              })}
            </div>
            <p className="text-[12px] text-text-muted">
              Rekomendasi pemula: 20 menit per sesi harian.
            </p>
          </div>

          {/* Bab Terakhir yang Dipelajari */}
          <div className="space-y-1.5">
            <label className="block text-[14px] font-semibold text-text-primary" htmlFor="lastLesson">
              Bab terakhir yang kamu pelajari
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted">
                <Bookmark className="w-5 h-5" />
              </div>
              <select
                id="lastLesson"
                value={lastLesson}
                onChange={(e) => setLastLesson(Number(e.target.value))}
                className="w-full h-12 pl-11 pr-10 bg-surface-bright rounded-xl text-text-primary text-[15px] focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary appearance-none transition-all cursor-pointer"
              >
                {CHAPTERS.map((ch) => (
                  <option key={ch.id} value={ch.id}>
                    Bab {ch.id} — {ch.title}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-text-muted">
                <ChevronDown className="w-5 h-5" />
              </div>
            </div>
            <p className="text-[12px] text-text-muted">
              Kurikulum mengacu pada Minna no Nihongo I (Bab 1 - 25).
            </p>
          </div>

          {/* Submit Action Row */}
          <div className="md:col-span-3 flex flex-col sm:flex-row items-center justify-between pt-2 gap-4">
            {showToast ? (
              <div className="inline-flex items-center gap-2 text-success text-[13px] font-semibold">
                <CheckCircle2 className="w-[18px] h-[18px]" />
                <span>Jadwal belajarmu berhasil diperbarui!</span>
              </div>
            ) : (
              <div />
            )}
            <div className="sm:ml-auto w-full sm:w-auto">
              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-2.5 bg-primary hover:bg-primary-hover active:scale-[0.98] text-on-primary rounded-xl text-[14px] font-semibold shadow-md transition-all cursor-pointer whitespace-nowrap"
              >
                <Save className="w-[18px] h-[18px]" />
                <span>Simpan jadwal</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
