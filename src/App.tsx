import { HariIniPage } from './components/HariIniPage';
import { LatihanPage } from './components/LatihanPage';
import { MateriPage } from './components/MateriPage';
import { ProgresPage } from './components/ProgresPage';
import { Shell } from './components/Shell';
import { SimulasiPage } from './components/SimulasiPage';
import { useAppState } from './hooks/useAppState';

export default function App() {
  const {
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
  } = useAppState();

  const unlockedCount = new Set([...state.completedChapters, state.activeChapterId]).size;
  const syllabusPercent = Math.min(100, Math.round((unlockedCount / 25) * 100));
  const pendingReviewCount = state.reviewItems.filter((r) => !r.solved).length;

  return (
    <Shell
      activeTab={activeTab}
      onNavigate={navigateTo}
      streakDays={state.streakDays}
      syllabusPercent={Math.max(56, syllabusPercent)}
      examDateLabel={state.schedule.examDate}
    >
      {activeTab === 'hari-ini' && (
        <HariIniPage
          activeChapterId={state.activeChapterId}
          todayAnsweredCount={state.todayAnsweredCount}
          missedSessionsResolved={state.missedSessionsResolved}
          todayGoalCompleted={state.todayGoalCompleted}
          pendingReviewCount={pendingReviewCount}
          schedule={state.schedule}
          onUpdateSchedule={updateSchedule}
          onMarkAllDone={markAllDailyDone}
          onNavigate={navigateTo}
          onStartChapterQuiz={(chapterId) =>
            launchLatihan({
              mode: 'chapter',
              chapterId,
              title: `Kuis Bab ${chapterId}`
            })
          }
        />
      )}

      {activeTab === 'materi' && (
        <MateriPage
          completedChapters={state.completedChapters}
          activeChapterId={state.activeChapterId}
          onSelectChapter={setActiveChapter}
          onCompleteChapter={completeChapter}
          onStartChapterQuiz={(chapterId) =>
            launchLatihan({
              mode: 'chapter',
              chapterId,
              title: `Kuis Bab ${chapterId}`
            })
          }
        />
      )}

      {activeTab === 'latihan' && (
        <LatihanPage
          launchConfig={latihanLaunch}
          activeChapterId={state.activeChapterId}
          streakDays={state.streakDays}
          onRecordQuizResult={recordQuizResult}
          onNavigate={navigateTo}
        />
      )}

      {activeTab === 'progres' && (
        <ProgresPage
          vocabMastered={state.vocabMastered}
          kanjiMastered={state.kanjiMastered}
          completedChaptersCount={state.completedChapters.length}
          skillScores={state.skillScores}
          reviewItems={state.reviewItems}
          simulationHistory={state.simulationHistory}
          onMarkReviewSolved={markReviewSolved}
          onResetReviewSession={resetReviewSolved}
          onLaunchSkillPractice={(skill, chapterId) =>
            launchLatihan({
              mode: chapterId ? 'chapter' : skill,
              chapterId,
              title: chapterId ? `Latihan Bab ${chapterId}` : undefined
            })
          }
          onNavigate={navigateTo}
        />
      )}

      {activeTab === 'simulasi' && (
        <SimulasiPage
          onRecordSimulation={recordSimulationAttempt}
          onRetryWrongQuestions={(wrongQs) =>
            launchLatihan({
              mode: 'mixed',
              customQuestions: wrongQs,
              title: 'Ulangi Soal Simulasi yang Salah'
            })
          }
        />
      )}
    </Shell>
  );
}
