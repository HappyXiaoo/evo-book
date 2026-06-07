import { useState, useEffect } from 'react';
import { AppShell } from './components/AppShell';
import { TodayPage } from './pages/TodayPage';
import { HabitsPage } from './pages/HabitsPage';
import { HabitDetailPage } from './pages/HabitDetailPage';
import { CreateHabitPage } from './pages/CreateHabitPage';
import { LogsPage } from './pages/LogsPage';
import { StatsPage } from './pages/StatsPage';
import { getStoredData } from './utils/storage';
import type { Habit, DailyRecord } from './types';

type PageType = 'today' | 'habits' | 'habit-detail' | 'create' | 'logs' | 'stats';

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('today');
  const [habits, setHabits] = useState<Habit[]>([]);
  const [records, setRecords] = useState<DailyRecord[]>([]);
  const [selectedHabit, setSelectedHabit] = useState<Habit | null>(null);

  const loadData = () => {
    const data = getStoredData();
    setHabits(data.habits);
    setRecords(data.records);
  };

  useEffect(() => {
    loadData();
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

  const renderPage = () => {
    switch (currentPage) {
      case 'today':
        return <TodayPage habits={habits} onRefresh={handleRefresh} />;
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
          <HabitDetailPage habit={selectedHabit} onBack={handleBackFromDetail} />
        );
      case 'create':
        return <CreateHabitPage onCreated={handleHabitCreated} />;
      case 'logs':
        return <LogsPage records={records} habits={habits} />;
      case 'stats':
        return <StatsPage habits={habits} records={records} />;
      default:
        return <TodayPage habits={habits} onRefresh={handleRefresh} />;
    }
  };

  return (
    <AppShell currentPage={currentPage === 'habit-detail' ? 'habits' : currentPage} onNavigate={handleNavigate}>
      {renderPage()}
    </AppShell>
  );
}

export default App;
