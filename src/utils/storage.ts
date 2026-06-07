import type { AppState, Habit, DailyRecord, Journal } from '../types';

const STORAGE_KEY = 'evolution-book-data';

const defaultState: AppState = {
  habits: [],
  records: [],
  journals: [],
};

export const getStoredData = (): AppState => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return defaultState;
    const parsed = JSON.parse(data);
    return {
      ...defaultState,
      ...parsed,
      journals: parsed.journals || [],
    };
  } catch {
    return defaultState;
  }
};

export const saveData = (data: AppState): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export const formatDate = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

export const getTodayString = (): string => {
  return formatDate(new Date());
};

export const getAllHabits = (): Habit[] => {
  const data = getStoredData();
  return data.habits;
};

export const getHabitById = (habitId: string): Habit | undefined => {
  const data = getStoredData();
  return data.habits.find(h => h.id === habitId);
};

export const createHabit = (habit: Omit<Habit, 'id' | 'createdAt' | 'completedDays'>): Habit => {
  const data = getStoredData();
  const newHabit: Habit = {
    ...habit,
    id: generateId(),
    createdAt: getTodayString(),
    completedDays: [],
  };
  data.habits.push(newHabit);
  saveData(data);
  return newHabit;
};

export const updateHabit = (habitId: string, updates: Partial<Omit<Habit, 'id' | 'createdAt'>>): Habit | undefined => {
  const data = getStoredData();
  const index = data.habits.findIndex(h => h.id === habitId);
  if (index !== -1) {
    data.habits[index] = { ...data.habits[index], ...updates };
    saveData(data);
    return data.habits[index];
  }
  return undefined;
};

export const deleteHabit = (habitId: string): boolean => {
  const data = getStoredData();
  const initialLength = data.habits.length;
  data.habits = data.habits.filter(h => h.id !== habitId);
  if (data.habits.length !== initialLength) {
    data.records = data.records.map(record => ({
      ...record,
      completedHabits: record.completedHabits.filter(id => id !== habitId),
    }));
    saveData(data);
    return true;
  }
  return false;
};

export const isHabitCompleted = (habitId: string, date: string): boolean => {
  const data = getStoredData();
  const record = data.records.find(r => r.date === date);
  return record?.completedHabits.includes(habitId) ?? false;
};

export const completeHabit = (habitId: string, date: string): boolean => {
  if (isHabitCompleted(habitId, date)) {
    return false;
  }

  const data = getStoredData();
  
  let recordIndex = data.records.findIndex(r => r.date === date);
  if (recordIndex === -1) {
    const newRecord: DailyRecord = {
      date,
      completedHabits: [habitId],
      note: '',
    };
    data.records.push(newRecord);
    recordIndex = data.records.length - 1;
  } else {
    data.records[recordIndex].completedHabits.push(habitId);
  }

  const habit = data.habits.find(h => h.id === habitId);
  if (habit && !habit.completedDays.includes(date)) {
    habit.completedDays.push(date);
  }

  saveData(data);
  return true;
};

export const uncompleteHabit = (habitId: string, date: string): boolean => {
  if (!isHabitCompleted(habitId, date)) {
    return false;
  }

  const data = getStoredData();
  
  const recordIndex = data.records.findIndex(r => r.date === date);
  if (recordIndex !== -1) {
    data.records[recordIndex].completedHabits = 
      data.records[recordIndex].completedHabits.filter(id => id !== habitId);
    
    if (data.records[recordIndex].completedHabits.length === 0) {
      data.records.splice(recordIndex, 1);
    }
  }

  const habit = data.habits.find(h => h.id === habitId);
  if (habit) {
    habit.completedDays = habit.completedDays.filter(d => d !== date);
  }

  saveData(data);
  return true;
};

export const toggleHabit = (habitId: string, date: string): boolean => {
  if (isHabitCompleted(habitId, date)) {
    return uncompleteHabit(habitId, date);
  }
  return completeHabit(habitId, date);
};

export const getStreakCount = (habitId: string): number => {
  const data = getStoredData();
  const habit = data.habits.find(h => h.id === habitId);
  if (!habit || habit.completedDays.length === 0) {
    return 0;
  }

  const sortedDays = [...habit.completedDays].sort((a, b) => b.localeCompare(a));
  const today = new Date();
  let streak = 0;

  for (let i = 0; i < sortedDays.length; i++) {
    const expectedDate = new Date(today);
    expectedDate.setDate(expectedDate.getDate() - i);
    const expectedStr = formatDate(expectedDate);
    
    if (sortedDays[i] === expectedStr) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
};

export const getTotalCompletions = (habitId: string): number => {
  const data = getStoredData();
  const habit = data.habits.find(h => h.id === habitId);
  return habit?.completedDays.length ?? 0;
};

export const getCompletionProgress = (habitId: string): number => {
  const data = getStoredData();
  const habit = data.habits.find(h => h.id === habitId);
  if (!habit) {
    return 0;
  }
  return Math.round((habit.completedDays.length / habit.targetDays) * 100);
};

export const getAllRecords = (): DailyRecord[] => {
  const data = getStoredData();
  return data.records;
};

export const getRecordByDate = (date: string): DailyRecord | undefined => {
  const data = getStoredData();
  return data.records.find(r => r.date === date);
};

export const updateRecordNote = (date: string, note: string): void => {
  const data = getStoredData();
  const recordIndex = data.records.findIndex(r => r.date === date);
  if (recordIndex !== -1) {
    data.records[recordIndex].note = note;
    saveData(data);
  }
};

export const getAllJournals = (): Journal[] => {
  const data = getStoredData();
  return data.journals;
};

export const getJournalByDate = (date: string): Journal | undefined => {
  const data = getStoredData();
  return data.journals.find(j => j.date === date);
};

export const createOrUpdateJournal = (journalData: Omit<Journal, 'id'>): Journal => {
  const data = getStoredData();
  const existingIndex = data.journals.findIndex(j => j.date === journalData.date);
  
  if (existingIndex !== -1) {
    data.journals[existingIndex] = {
      ...data.journals[existingIndex],
      ...journalData,
    };
  } else {
    const newJournal: Journal = {
      ...journalData,
      id: generateId(),
    };
    data.journals.push(newJournal);
  }
  
  saveData(data);
  return data.journals.find(j => j.date === journalData.date)!;
};

export const deleteJournal = (journalId: string): boolean => {
  const data = getStoredData();
  const initialLength = data.journals.length;
  data.journals = data.journals.filter(j => j.id !== journalId);
  if (data.journals.length !== initialLength) {
    saveData(data);
    return true;
  }
  return false;
};
