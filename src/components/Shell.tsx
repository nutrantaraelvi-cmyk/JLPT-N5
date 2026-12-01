import React from 'react';
import {
  BookOpen,
  CalendarDays,
  Flame,
  GraduationCap,
  HelpCircle,
  Timer,
  TrendingUp,
  User
} from 'lucide-react';
import { NavTab } from '../types/jlpt';

interface ShellProps {
  activeTab: NavTab;
  onNavigate: (tab: NavTab) => void;
  streakDays: number;
  syllabusPercent: number;
  examDateLabel: string;
  children: React.ReactNode;
}

const NAV_ITEMS: { id: NavTab; label: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'hari-ini', label: 'Hari Ini', icon: CalendarDays },
  { id: 'materi', label: 'Materi', icon: BookOpen },
  { id: 'latihan', label: 'Latihan', icon: HelpCircle },
  { id: 'progres', label: 'Progres', icon: TrendingUp },
  { id: 'simulasi', label: 'Simulasi', icon: Timer }
];

function BrandEmblem() {
  return (
    <svg
      viewBox="0 0 36 36"
      className="h-8 w-8 shrink-0"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="10" fill="#1f108e" />
      <path
        d="M11 12.5H25M18 9.5V26.5M12.5 18.5C12.5 21.5 14.5 24 18 24C21.5 24 23.5 21.5 23.5 18.5"
        stroke="#ffffff"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="24.5" cy="11.5" r="2" fill="#fe9562" />
    </svg>
  );
}

export const Shell: React.FC<ShellProps> = ({
  activeTab,
  onNavigate,
  streakDays,
  syllabusPercent,
  examDateLabel,
  children
}) => {
  const shortTarget = examDateLabel.toLowerCase().includes('juli')
    ? 'Juli'
    : examDateLabel.toLowerCase().includes('desember')
    ? 'Desember'
    : examDateLabel;

  return (
    <div className="min-h-screen bg-background text-on-surface">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex fixed left-0 top-0 h-full w-64 bg-surface z-50 flex-col py-6 shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
        <div className="px-6 flex items-center gap-2.5 mb-6">
          <BrandEmblem />
          <div className="flex flex-col">
            <span className="font-display text-[20px] font-semibold tracking-tight text-primary leading-none">
              JLPT N5
            </span>
            <span className="text-[12px] font-semibold text-text-muted mt-0.5">
              Minna no Nihongo 1
            </span>
          </div>
        </div>

        <div className="px-4 mb-4">
          <div className="p-2.5 rounded-xl bg-surface-container flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Flame className="w-[18px] h-[18px] text-primary" />
              <span className="text-[12px] font-semibold text-primary">
                Target Hari ke-{streakDays}
              </span>
            </div>
            <span className="text-[12px] font-semibold text-primary tabular-nums">
              {syllabusPercent}%
            </span>
          </div>
        </div>

        <nav className="flex-1 px-2.5 flex flex-col gap-1" aria-label="Navigasi Utama">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onNavigate(item.id)}
                className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-[14px] transition-colors whitespace-nowrap text-left cursor-pointer ${
                  isActive
                    ? 'bg-surface-container text-primary font-semibold'
                    : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface font-medium'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="px-4 pt-3">
          <div className="p-2.5 rounded-xl bg-surface-container-low flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0">
              <User className="w-[18px] h-[18px] text-on-primary" />
            </div>
            <div className="overflow-hidden flex-1">
              <p className="text-[12px] font-semibold text-text-primary truncate">
                Pembelajar Mandiri
              </p>
              <p className="font-jp text-[11px] font-medium text-text-muted truncate">
                がんばってください！
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Wrapper */}
      <div className="lg:pl-64 flex flex-col min-h-screen">
        {/* Top Fixed Header */}
        <header className="fixed top-0 left-0 lg:left-64 right-0 h-16 bg-surface/80 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] z-40 flex items-center justify-between px-4 lg:px-8">
          <div className="flex items-center gap-2.5">
            <div className="flex lg:hidden items-center gap-2">
              <BrandEmblem />
              <span className="font-display text-[20px] font-semibold tracking-tight text-primary">
                JLPT N5
              </span>
            </div>
            <div className="hidden lg:flex items-center gap-1.5 text-text-muted text-[14px]">
              <BookOpen className="w-[18px] h-[18px] shrink-0" />
              <span>Kurikulum: Minna no Nihongo I (Bab 1 - 25)</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('hari-ini')}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-primary text-[12px] font-semibold whitespace-nowrap hover:bg-surface-container-high transition-colors cursor-pointer"
            >
              <GraduationCap className="w-4 h-4 shrink-0" />
              <span>JLPT N5 Target: {shortTarget}</span>
            </button>
            <div
              className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0"
              title="Pembelajar Mandiri"
            >
              <User className="w-[18px] h-[18px] text-on-primary" />
            </div>
          </div>
        </header>

        {/* Page Main Body */}
        <main className="flex-1 w-full pt-16 pb-20 lg:pb-8 bg-background">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 h-16 bg-surface/95 backdrop-blur-xl z-50 flex items-center justify-around px-1 shadow-[0_-1px_8px_rgba(0,0,0,0.04)]"
        aria-label="Navigasi Bawah"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-current={isActive ? 'page' : undefined}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center justify-center flex-1 h-full py-1 text-[11px] transition-colors cursor-pointer ${
                isActive
                  ? 'bg-surface-container text-primary font-semibold'
                  : 'text-on-surface-variant hover:text-on-surface font-medium'
              }`}
            >
              <Icon className="w-5 h-5 mb-0.5" />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
