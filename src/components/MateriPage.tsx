import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  GraduationCap,
  HelpCircle,
  Languages,
  Lightbulb,
  Lock,
  Pause,
  PenTool,
  Search,
  Volume2,
  X
} from 'lucide-react';
import { CHAPTERS } from '../data/chapters';
import { ChapterData, ChapterStatus, KanjiItem } from '../types/jlpt';
import { speakJapanese, stopSpeaking } from '../utils/audio';

interface MateriPageProps {
  completedChapters: number[];
  activeChapterId: number;
  onSelectChapter: (chapterId: number) => void;
  onStartChapterQuiz: (chapterId: number) => void;
  onCompleteChapter: (chapterId: number) => void;
}

type FilterTab = 'semua' | 'sedang dipelajari' | 'selesai' | 'belum dibuka';

export const MateriPage: React.FC<MateriPageProps> = ({
  completedChapters,
  activeChapterId,
  onSelectChapter,
  onStartChapterQuiz,
  onCompleteChapter
}) => {
  const [focusedChapterId, setFocusedChapterId] = useState<number>(activeChapterId);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterTab>('semua');
  const [isPlayingSentence, setIsPlayingSentence] = useState(false);
  const [activeVocabModal, setActiveVocabModal] = useState(false);
  const [activeNotesModal, setActiveNotesModal] = useState(false);
  const [selectedKanji, setSelectedKanji] = useState<KanjiItem | null>(null);

  useEffect(() => {
    setFocusedChapterId(activeChapterId);
  }, [activeChapterId]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const getChapterStatus = (id: number): ChapterStatus => {
    if (completedChapters.includes(id)) return 'selesai';
    if (id === activeChapterId) return 'sedang dipelajari';
    return 'belum dibuka';
  };

  const focusedChapter: ChapterData =
    CHAPTERS.find((c) => c.id === focusedChapterId) ?? CHAPTERS[5];

  const focusedStatus = getChapterStatus(focusedChapter.id);

  const unlockedCount = useMemo(() => {
    const set = new Set([...completedChapters, activeChapterId]);
    return set.size;
  }, [completedChapters, activeChapterId]);

  const progressPercent = Math.round((unlockedCount / 25) * 100);

  const statusCounts = useMemo(() => {
    let selesai = 0;
    let aktif = 0;
    let terkunci = 0;
    CHAPTERS.forEach((ch) => {
      const st = getChapterStatus(ch.id);
      if (st === 'selesai') selesai++;
      else if (st === 'sedang dipelajari') aktif++;
      else terkunci++;
    });
    return { selesai, aktif, terkunci };
  }, [completedChapters, activeChapterId]);

  const filteredPrimaryChapters = useMemo(() => {
    return CHAPTERS.slice(0, 12).filter((ch) => {
      const status = getChapterStatus(ch.id);
      const matchesFilter = activeFilter === 'semua' || status === activeFilter;
      const q = searchTerm.trim().toLowerCase();
      const matchesSearch =
        !q ||
        `bab ${ch.id}`.includes(q) ||
        ch.title.toLowerCase().includes(q) ||
        ch.summary.toLowerCase().includes(q) ||
        ch.tagJp.toLowerCase().includes(q);
      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchTerm, completedChapters, activeChapterId]);

  const filteredAdvancedChapters = useMemo(() => {
    return CHAPTERS.slice(12).filter((ch) => {
      const status = getChapterStatus(ch.id);
      const matchesFilter = activeFilter === 'semua' || status === activeFilter;
      const q = searchTerm.trim().toLowerCase();
      const matchesSearch =
        !q ||
        `bab ${ch.id}`.includes(q) ||
        ch.title.toLowerCase().includes(q) ||
        ch.summary.toLowerCase().includes(q);
      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchTerm, completedChapters, activeChapterId]);

  const handleOpenChapter = (chId: number) => {
    setFocusedChapterId(chId);
    onSelectChapter(chId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePlaySentence = () => {
    if (isPlayingSentence) {
      stopSpeaking();
      setIsPlayingSentence(false);
      return;
    }
    setIsPlayingSentence(true);
    speakJapanese(focusedChapter.exampleSentenceJp, {
      onEnd: () => setIsPlayingSentence(false)
    });
  };

  return (
    <div className="w-full px-4 lg:px-8 py-4 lg:py-6 max-w-[1240px] mx-auto space-y-6">
      {/* Top Editorial Header & Progress Ring */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-1">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface-container text-primary text-[12px] font-semibold">
            <span>Silabus Dasar JLPT N5</span>
          </div>
          <h1 className="font-display text-[32px] sm:text-[40px] leading-[1.2] font-bold text-text-primary tracking-tight">
            Materi per bab
          </h1>
          <p className="text-[16px] text-text-muted">
            Pilih bab Minna no Nihongo 1 yang sedang kamu pelajari.
          </p>
        </div>

        {/* Quick Progress Stat */}
        <div className="flex items-center gap-4 p-3 bg-surface rounded-xl shadow-sm shrink-0">
          <div className="flex flex-col text-right">
            <span className="text-[12px] font-semibold text-text-muted">Progres Silabus</span>
            <span className="font-display text-[20px] font-semibold text-primary leading-tight tabular-nums">
              {unlockedCount} / 25 Bab
            </span>
          </div>
          <div className="relative w-11 h-11 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-surface-container"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.5"
              />
              <path
                className="text-primary transition-all duration-500"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="currentColor"
                strokeDasharray={`${progressPercent}, 100`}
                strokeLinecap="round"
                strokeWidth="3.5"
              />
            </svg>
            <span className="absolute text-[10px] font-bold text-primary tabular-nums">
              {progressPercent}%
            </span>
          </div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-surface rounded-xl p-4 shadow-sm">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Cari nomor bab atau topik..."
              className="w-full pl-10 pr-4 py-2.5 bg-surface-bright rounded-xl text-text-primary placeholder:text-text-muted text-[14px] outline-none focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            {(
              [
                { id: 'semua', label: 'Semua bab' },
                { id: 'sedang dipelajari', label: 'Sedang dipelajari' },
                { id: 'selesai', label: 'Selesai' },
                { id: 'belum dibuka', label: 'Belum dibuka' }
              ] as { id: FilterTab; label: string }[]
            ).map((tab) => {
              const active = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`shrink-0 px-4 py-2 rounded-xl text-[14px] font-semibold transition-all whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-surface-container text-primary'
                      : 'bg-surface-bright text-text-muted hover:text-text-primary'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Focused Chapter Editorial Unit */}
      <section className="relative bg-surface rounded-xl shadow-md overflow-hidden p-4 lg:p-8 space-y-6">
        <div
          className="absolute -right-6 -top-8 select-none pointer-events-none opacity-5"
          aria-hidden="true"
        >
          <span className="font-jp text-[150px] leading-none font-bold text-primary">
            {focusedChapter.kanjiTitle}
          </span>
        </div>

        {/* Chapter Header Meta */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span
                className={`px-2.5 py-0.5 rounded-full text-[12px] font-semibold flex items-center gap-1.5 ${
                  focusedStatus === 'selesai'
                    ? 'bg-success-surface text-success'
                    : 'bg-surface-container text-primary'
                }`}
              >
                {focusedStatus === 'selesai'
                  ? 'Selesai dipelajari'
                  : focusedStatus === 'sedang dipelajari'
                  ? 'Sedang dipelajari'
                  : 'Pratinjau bab'}
              </span>
              <span className="text-text-muted text-[14px] flex items-center gap-1 tabular-nums">
                <Clock className="w-4 h-4" />
                <span>{focusedChapter.durationMinutes} menit</span>
              </span>
              <span className="text-text-muted text-[14px]">• Target N5 Aplikatif</span>
            </div>
            <h2 className="font-display text-[24px] leading-[30px] font-bold text-text-primary tracking-tight">
              Bab {focusedChapter.id}. {focusedChapter.title}
            </h2>
            <p className="text-[16px] leading-[24px] text-text-muted">
              {focusedChapter.summary}
            </p>
          </div>

          {/* PDF & Book References */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-1.5 bg-surface-bright p-3 rounded-xl shrink-0">
            <div className="flex items-center gap-1.5 text-text-muted text-[14px]">
              <BookOpen className="w-[18px] h-[18px] text-primary shrink-0" />
              <span>
                Buku paket, <strong className="text-text-primary font-medium">halaman PDF {focusedChapter.bookPdfPage}</strong>
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-text-muted text-[14px]">
              <GraduationCap className="w-[18px] h-[18px] text-primary shrink-0" />
              <span>
                Materi kelas, <strong className="text-text-primary font-medium">halaman PDF {focusedChapter.classPdfPage}</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Core Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 relative z-10">
          {/* Left: Grammar Patterns & Audio Showcase */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="bg-surface-bright rounded-xl p-4 space-y-4 flex-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Compass className="w-5 h-5 text-primary" />
                  <h3 className="font-display text-[20px] font-semibold text-text-primary">
                    Pola Kalimat Utama
                  </h3>
                </div>
                <span className="text-[12px] font-semibold text-text-muted">
                  {focusedChapter.patterns.length} Rumus Kunci
                </span>
              </div>

              <div className="space-y-2.5">
                {focusedChapter.patterns.map((pattern, idx) => (
                  <div key={idx} className="p-3 bg-surface rounded-xl shadow-sm space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[12px] text-primary font-semibold">
                        {pattern.title}
                      </span>
                      <span className="font-jp text-[11px] font-medium text-text-muted" lang="ja">
                        {pattern.japaneseLabel}
                      </span>
                    </div>
                    <p className="text-[16px] font-semibold text-text-primary">
                      {pattern.formula}
                    </p>
                    <div className="flex items-center gap-1.5 text-text-muted text-[14px] pt-0.5 flex-wrap">
                      <ChevronRight className="w-4 h-4 text-primary shrink-0" />
                      <span className="font-jp font-medium text-text-primary" lang="ja">
                        {pattern.exampleJp}
                      </span>
                      <span>({pattern.exampleId})</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Featured Full Sentence Audio Context */}
            <div className="p-4 bg-surface-container rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[12px] text-primary font-semibold uppercase tracking-wider">
                  Contoh Kalimat Terapan
                </span>
                <p className="font-jp text-[20px] sm:text-[22px] text-text-primary font-medium tracking-wide leading-snug" lang="ja">
                  {focusedChapter.exampleSentenceJp}
                </p>
                <p className="text-[15px] text-text-muted italic">
                  {focusedChapter.exampleSentenceId}
                </p>
              </div>
              <button
                type="button"
                onClick={handlePlaySentence}
                className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface text-primary text-[14px] font-semibold shadow-sm hover:bg-surface-bright active:scale-95 transition-all whitespace-nowrap cursor-pointer"
              >
                {isPlayingSentence ? (
                  <Pause className="w-5 h-5" />
                ) : (
                  <Volume2 className="w-5 h-5" />
                )}
                <span>{isPlayingSentence ? 'Memutar contoh...' : 'Dengarkan Audio'}</span>
              </button>
            </div>
          </div>

          {/* Right: Vocabulary & Essential Kanji */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {/* Vocabulary Focus */}
            <div className="bg-surface-bright rounded-xl p-4 space-y-3 flex-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Languages className="w-5 h-5 text-primary" />
                  <h3 className="font-display text-[20px] font-semibold text-text-primary">
                    Kosakata Prioritas
                  </h3>
                </div>
                <span className="text-[12px] font-semibold text-text-muted">
                  {focusedChapter.vocabulary.length} Kata (klik untuk suara)
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {focusedChapter.vocabulary.map((item, idx) => {
                  const isLastFull =
                    idx === focusedChapter.vocabulary.length - 1 &&
                    focusedChapter.vocabulary.length % 2 === 1;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => speakJapanese(item.jp)}
                      title={`Dengarkan ${item.jp} (${item.romaji})`}
                      className={`${
                        isLastFull ? 'col-span-2 flex-row items-center justify-between' : 'flex-col items-start'
                      } p-2.5 px-3 bg-surface hover:bg-surface-container rounded-lg shadow-sm flex text-left transition-colors cursor-pointer`}
                    >
                      <div className={isLastFull ? 'flex items-baseline gap-2 flex-wrap' : ''}>
                        <span className="font-jp text-[17px] font-medium text-text-primary block" lang="ja">
                          {item.jp}
                        </span>
                        <span className="text-[12px] font-medium text-text-muted">
                          {item.meaning}
                        </span>
                      </div>
                      {isLastFull && <Volume2 className="w-4 h-4 text-primary shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Target Kanji */}
            <div className="bg-surface-bright rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <PenTool className="w-5 h-5 text-primary" />
                  <h3 className="font-display text-[20px] font-semibold text-text-primary">
                    Kanji Penting Bab {focusedChapter.id}
                  </h3>
                </div>
                <span className="text-[12px] font-semibold text-text-muted">N5 Level</span>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {focusedChapter.kanji.map((k) => (
                  <button
                    key={k.char}
                    type="button"
                    onClick={() => {
                      setSelectedKanji(k);
                      speakJapanese(k.char);
                    }}
                    className="p-2.5 bg-surface rounded-xl text-center shadow-sm hover:bg-surface-container transition-colors group cursor-pointer"
                  >
                    <span
                      className="font-jp text-[28px] leading-none font-bold text-primary block mb-1.5 group-hover:scale-110 transition-transform"
                      lang="ja"
                    >
                      {k.char}
                    </span>
                    <span className="text-[11px] font-semibold text-text-muted block truncate">
                      {k.meaning}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Action Footer and Quick Nav */}
        <div className="pt-2 flex flex-col md:flex-row items-center justify-between gap-4 relative z-10">
          <div className="flex items-center gap-2 w-full md:w-auto justify-between md:justify-start">
            <button
              type="button"
              disabled={focusedChapter.id <= 1}
              onClick={() => handleOpenChapter(Math.max(1, focusedChapter.id - 1))}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-surface-bright hover:bg-surface-container disabled:opacity-40 text-text-primary text-[14px] font-semibold transition-all active:scale-95 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
            >
              <ArrowLeft className="w-[18px] h-[18px]" />
              <span>Buka Bab {Math.max(1, focusedChapter.id - 1)}</span>
            </button>
            <button
              type="button"
              disabled={focusedChapter.id >= 25}
              onClick={() => handleOpenChapter(Math.min(25, focusedChapter.id + 1))}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-surface-bright hover:bg-surface-container disabled:opacity-40 text-text-primary text-[14px] font-semibold transition-all active:scale-95 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
            >
              <span>Buka Bab {Math.min(25, focusedChapter.id + 1)}</span>
              <ArrowRight className="w-[18px] h-[18px]" />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto justify-end">
            <button
              type="button"
              onClick={() => setActiveVocabModal(true)}
              className="flex-1 md:flex-none px-4 py-2.5 rounded-xl bg-surface-container text-primary hover:bg-surface-variant text-[14px] font-semibold transition-all whitespace-nowrap cursor-pointer"
            >
              Lihat semua kosakata
            </button>
            {focusedStatus !== 'selesai' && (
              <button
                type="button"
                onClick={() => onCompleteChapter(focusedChapter.id)}
                className="flex-1 md:flex-none px-4 py-2.5 rounded-xl bg-success-surface text-success hover:bg-success/15 text-[14px] font-semibold transition-all whitespace-nowrap cursor-pointer"
              >
                Tandai bab selesai
              </button>
            )}
            <button
              type="button"
              onClick={() => onStartChapterQuiz(focusedChapter.id)}
              className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-primary text-on-primary hover:bg-primary-hover text-[14px] font-semibold shadow-sm active:scale-95 transition-all whitespace-nowrap cursor-pointer"
            >
              <HelpCircle className="w-5 h-5" />
              <span>Mulai kuis bab</span>
            </button>
          </div>
        </div>
      </section>

      {/* Catalog Section Header */}
      <div className="pt-2 space-y-1">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-[24px] leading-[30px] font-bold text-text-primary tracking-tight">
              Katalog Bab (1 - 25)
            </h2>
            <p className="text-[14px] text-text-muted">
              Akses cepat seluruh materi Minna no Nihongo I
            </p>
          </div>
          <div className="flex items-center gap-4 text-[12px] font-semibold text-text-muted">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-success" />
              Selesai ({statusCounts.selesai})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-primary" />
              Aktif ({statusCounts.aktif})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-outline" />
              Terkunci ({statusCounts.terkunci})
            </span>
          </div>
        </div>
      </div>

      {/* Chapter Grid (Bab 1 to Bab 12 + Bab 13-25 Batch) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredPrimaryChapters.map((ch) => {
          const st = getChapterStatus(ch.id);
          const isFocused = ch.id === focusedChapter.id;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => handleOpenChapter(ch.id)}
              className={`text-left rounded-xl p-4 shadow-sm hover:shadow-md transition-all space-y-2.5 cursor-pointer flex flex-col justify-between ${
                st === 'sedang dipelajari' || isFocused
                  ? 'bg-surface-container ring-1 ring-primary/20'
                  : st === 'belum dibuka'
                  ? 'bg-surface opacity-90 hover:opacity-100'
                  : 'bg-surface'
              }`}
            >
              <div className="space-y-2 w-full">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-8 h-8 rounded-lg flex items-center justify-center font-display text-[18px] font-semibold tabular-nums ${
                        st === 'selesai'
                          ? 'bg-success-surface text-success'
                          : st === 'sedang dipelajari'
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface-bright text-text-muted'
                      }`}
                    >
                      {ch.id}
                    </span>
                    <div>
                      <span
                        className={`text-[12px] font-semibold block ${
                          st === 'sedang dipelajari' ? 'text-primary' : 'text-text-muted'
                        }`}
                      >
                        Bab {ch.id} {st === 'sedang dipelajari' ? '• Aktif' : ''}
                      </span>
                      <span className="font-jp text-[11px] font-medium text-text-muted" lang="ja">
                        {ch.tagJp}
                      </span>
                    </div>
                  </div>

                  {st === 'selesai' && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success-surface text-success text-[11px] font-semibold shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Selesai
                    </span>
                  )}
                  {st === 'sedang dipelajari' && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-surface text-primary text-[11px] font-semibold shrink-0">
                      Sedang dipelajari
                    </span>
                  )}
                  {st === 'belum dibuka' && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-surface-bright text-text-muted text-[11px] font-semibold shrink-0">
                      <Lock className="w-3.5 h-3.5" />
                      Belum dibuka
                    </span>
                  )}
                </div>

                <p className="text-[14px] font-semibold text-text-primary line-clamp-1">
                  {ch.title}
                </p>
                <p className="text-[13px] text-text-muted line-clamp-2 leading-relaxed">
                  {ch.summary}
                </p>
              </div>

              <div className="pt-1 flex items-center justify-between w-full text-[12px] font-semibold text-text-muted">
                <span>
                  {ch.vocabCount} Kosakata • {ch.kanjiCount} Kanji
                </span>
                {isFocused ? (
                  <span className="inline-flex items-center gap-1 text-primary">
                    <span>Dibuka di atas</span>
                    <ArrowUp className="w-4 h-4" />
                  </span>
                ) : st === 'belum dibuka' ? (
                  <span className="inline-flex items-center gap-1 text-primary">
                    <span>Pratinjau</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>
                ) : (
                  <ArrowRight className="w-4 h-4 text-primary" />
                )}
              </div>
            </button>
          );
        })}

        {/* Bab 13 - 25 Overview Batch Container */}
        {filteredAdvancedChapters.length > 0 && (
          <div className="col-span-1 sm:col-span-2 lg:col-span-3 bg-surface rounded-xl p-4 lg:p-6 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-[20px] font-semibold text-text-primary">
                  Bab Lanjutan (Bab 13 s.d. Bab 25)
                </h3>
                <p className="text-[14px] text-text-muted">
                  Kurikulum tata bahasa tingkat lanjut untuk kelulusan penuh JLPT N5
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-surface-bright text-text-muted text-[12px] font-semibold w-fit">
                {filteredAdvancedChapters.length} Bab Tersedia
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {filteredAdvancedChapters.map((ch) => {
                const st = getChapterStatus(ch.id);
                const isFinal = ch.id === 25;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => handleOpenChapter(ch.id)}
                    className={`p-3 rounded-xl text-left transition-colors flex items-center justify-between cursor-pointer ${
                      ch.id === focusedChapter.id
                        ? 'bg-surface-container ring-1 ring-primary/20'
                        : 'bg-surface-bright hover:bg-surface-container'
                    } ${isFinal ? 'md:col-span-2 lg:col-span-3' : ''}`}
                  >
                    <div className="min-w-0 pr-2">
                      <span className="text-[12px] font-semibold text-text-muted block">
                        Bab {ch.id}
                        {isFinal ? ' • Bab Penutup Minna no Nihongo 1' : ''}
                      </span>
                      <p className="text-[14px] font-semibold text-text-primary truncate">
                        {ch.title}
                      </p>
                    </div>
                    {st === 'selesai' ? (
                      <CheckCircle2 className="w-[18px] h-[18px] text-success shrink-0" />
                    ) : isFinal ? (
                      <Award className="w-[18px] h-[18px] text-primary shrink-0" />
                    ) : (
                      <Lock className="w-[18px] h-[18px] text-text-muted shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Motivational Learning Tip Banner */}
      <div className="p-4 lg:p-6 rounded-xl bg-surface-bright flex flex-col md:flex-row items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-surface-container text-primary flex items-center justify-center shrink-0">
          <Lightbulb className="w-6 h-6" />
        </div>
        <div className="space-y-0.5 flex-1">
          <h4 className="font-display text-[20px] font-semibold text-text-primary">
            Tips Belajar Bab {focusedChapter.id}
          </h4>
          <p className="text-[14px] text-text-muted leading-relaxed">
            {focusedChapter.tip}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setActiveNotesModal(true)}
          className="shrink-0 px-4 py-2.5 rounded-xl bg-surface text-primary text-[14px] font-semibold shadow-sm hover:bg-surface-container transition-colors whitespace-nowrap cursor-pointer"
        >
          Buka Catatan Tata Bahasa
        </button>
      </div>

      {/* Modal: Lihat Semua Kosakata */}
      {activeVocabModal && (
        <div
          className="fixed inset-0 z-50 bg-on-surface/40 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-surface rounded-2xl max-w-xl w-full p-6 shadow-xl space-y-4 max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display text-[20px] font-bold text-text-primary">
                  Daftar Kosakata — Bab {focusedChapter.id}
                </h3>
                <p className="text-[13px] text-text-muted">{focusedChapter.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveVocabModal(false)}
                className="w-9 h-9 rounded-xl bg-surface-bright hover:bg-surface-container flex items-center justify-center text-text-primary cursor-pointer"
                aria-label="Tutup"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="overflow-y-auto space-y-2 pr-1">
              {focusedChapter.vocabulary.map((v, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-surface-container-low flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="font-jp text-[18px] font-semibold text-text-primary" lang="ja">
                      {v.jp}
                    </p>
                    <p className="text-[12px] text-text-muted">
                      {v.romaji} · {v.meaning}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakJapanese(v.jp)}
                    className="p-2 rounded-lg bg-surface text-primary hover:bg-surface-container transition-colors cursor-pointer"
                    aria-label={`Putar suara ${v.jp}`}
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Modal: Catatan Tata Bahasa */}
      {activeNotesModal && (
        <div
          className="fixed inset-0 z-50 bg-on-surface/40 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-surface rounded-2xl max-w-xl w-full p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display text-[20px] font-bold text-text-primary">
                  Catatan Tata Bahasa Bab {focusedChapter.id}
                </h3>
                <p className="text-[13px] text-text-muted">{focusedChapter.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveNotesModal(false)}
                className="w-9 h-9 rounded-xl bg-surface-bright hover:bg-surface-container flex items-center justify-center text-text-primary cursor-pointer"
                aria-label="Tutup"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <ul className="space-y-2.5 text-[14px] text-text-primary">
              {focusedChapter.grammarNotes.map((note, idx) => (
                <li key={idx} className="p-3 rounded-xl bg-surface-container-low flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{note}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setActiveNotesModal(false);
                  onStartChapterQuiz(focusedChapter.id);
                }}
                className="px-5 py-2.5 rounded-xl bg-primary text-on-primary text-[14px] font-semibold hover:bg-primary-hover transition-colors cursor-pointer"
              >
                Latihan soal Bab {focusedChapter.id}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Detail Kanji */}
      {selectedKanji && (
        <div
          className="fixed inset-0 z-50 bg-on-surface/40 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-surface rounded-2xl max-w-sm w-full p-6 shadow-xl space-y-4 text-center">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedKanji(null)}
                className="w-8 h-8 rounded-lg bg-surface-bright hover:bg-surface-container flex items-center justify-center text-text-primary cursor-pointer"
                aria-label="Tutup"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="w-20 h-20 mx-auto rounded-2xl bg-surface-container flex items-center justify-center font-jp text-[48px] font-bold text-primary">
              {selectedKanji.char}
            </div>
            <div>
              <h4 className="font-display text-[22px] font-bold text-text-primary capitalize">
                {selectedKanji.meaning}
              </h4>
              <p className="text-[13px] text-text-muted mt-1">
                Onyomi: <strong className="text-text-primary">{selectedKanji.onyomi}</strong> · Kunyomi:{' '}
                <strong className="text-text-primary">{selectedKanji.kunyomi}</strong>
              </p>
              <p className="font-jp text-[16px] text-primary font-medium mt-2">
                Contoh: {selectedKanji.example}
              </p>
            </div>
            <button
              type="button"
              onClick={() => speakJapanese(selectedKanji.example)}
              className="w-full py-2.5 rounded-xl bg-surface-container text-primary font-semibold text-[14px] inline-flex items-center justify-center gap-2 hover:bg-surface-container-high cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              <span>Dengarkan pelafalan</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
