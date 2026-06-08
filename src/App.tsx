import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { AppShell } from './components/AppShell';
import { OnboardingGuide } from './components/OnboardingGuide';
import { TodayPage } from './pages/TodayPage';
import { HabitsPage } from './pages/HabitsPage';
import { HabitDetailPage } from './pages/HabitDetailPage';
import { CreateHabitPage } from './pages/CreateHabitPage';
import { EditHabitPage } from './pages/EditHabitPage';
import { LogsPage } from './pages/LogsPage';
import { StatsPage } from './pages/StatsPage';
import { SettingsPage } from './pages/SettingsPage';
import { getStoredData, getOnboardingCompleted, createExampleHabits } from './utils/storage';
import type { Habit, DailyRecord, Journal } from './types';

type PageType = 'today' | 'habits' | 'habit-detail' | 'create' | 'edit-habit' | 'logs' | 'stats' | 'settings';

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('today');
  const [habits, setHabits] = useState<Habit[]>([]);
  const [records, setRecords] = useState<DailyRecord[]>([]);
  const [journals, setJournals] = useState<Journal[]>([]);
  const [selectedHabit, setSelectedHabit] = useState<Habit | null>(null);
  const [showOnboarding, setShowOnboarding] = useState(false);

  const loadData = () => {
    const data = getStoredData();
    setHabits(data.habits);
    setRecords(data.records);
    setJournals(data.journals);
  };

  useEffect(() => {
    loadData();
    
    const onboardingCompleted = getOnboardingCompleted();
    const data = getStoredData();
    const hasData = data.habits.length > 0 || data.journals.length > 0;
    
    if (!onboardingCompleted && !hasData) {
      setTimeout(() => setShowOnboarding(true), 500);
    }
  }, []);

  const handleNavigate = (page: string) => {
    setCurrentPage(page as PageType);
    setSelectedHabit(null);
  };

  const handleRefresh = () => {
    loadData();
  };

  const handleHabitCreated = () => {
    loadData();
    setCurrentPage('habits');
  };

  const handleViewDetail = (habit: Habit) => {
    setSelectedHabit(habit);
    setCurrentPage('habit-detail');
  };

  const handleBackFromDetail = () => {
    setSelectedHabit(null);
    setCurrentPage('habits');
  };

  const handleEditHabit = (habit: Habit) => {
    setSelectedHabit(habit);
    setCurrentPage('edit-habit');
  };

  const handleHabitEdited = () => {
    loadData();
    setSelectedHabit(null);
    setCurrentPage('habits');
  };

  const handleOnboardingClose = () => {
    setShowOnboarding(false);
  };

  const handleCreateExampleHabits = () => {
    createExampleHabits();
    loadData();
    setShowOnboarding(false);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'today':
        return <TodayPage habits={habits} onRefresh={handleRefresh} onNavigate={handleNavigate} />;
      case 'habits':
        return (
          <HabitsPage 
            habits={habits} 
            onRefresh={handleRefresh}
            onNavigate={handleNavigate}
            onViewDetail={handleViewDetail}
          />
        );
      case 'habit-detail':
        return (
          <HabitDetailPage 
            habit={selectedHabit} 
            onBack={handleBackFromDetail} 
            onEdit={handleEditHabit}
          />
        );
      case 'create':
        return <CreateHabitPage onCreated={handleHabitCreated} />;
      case 'edit-habit':
        return selectedHabit ? (
          <EditHabitPage 
            habit={selectedHabit} 
            onSaved={handleHabitEdited} 
            onCancel={handleBackFromDetail}
          />
        ) : null;
      case 'logs':
        return <LogsPage />;
      case 'stats':
        return <StatsPage habits={habits} records={records} journals={journals} />;
      case 'settings':
        return <SettingsPage onRefresh={handleRefresh} />;
      default:
        return <TodayPage habits={habits} onRefresh={handleRefresh} onNavigate={handleNavigate} />;
    }
  };

  return (
    <>
      <AppShell currentPage={currentPage === 'habit-detail' ? 'habits' : currentPage} onNavigate={handleNavigate}>
        {renderPage()}
      </AppShell>
      
      <AnimatePresence>
        {showOnboarding && (
          <OnboardingGuide
            onClose={handleOnboardingClose}
            onCreateExample={handleCreateExampleHabits}
          />
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
