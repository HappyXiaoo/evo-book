import type { AppState, Habit, DailyRecord, Journal } from '../types';

const STORAGE_KEY = 'evolution-book-data';
const ONBOARDING_KEY = 'evolution-book-onboarding';

const defaultState: AppState = {
  habits: [],
  records: [],
  journals: [],
};

export const getOnboardingCompleted = (): boolean => {
  try {
    const data = localStorage.getItem(ONBOARDING_KEY);
    return data === 'true';
  } catch {
    return false;
  }
};

export const setOnboardingCompleted = (completed: boolean): void => {
  localStorage.setItem(ONBOARDING_KEY, completed.toString());
};

export const getStoredData = (): AppState => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return defaultState;
    const parsed = JSON.parse(data);
    
    const habits = (parsed.habits || []).map((habit: Habit) => ({
      ...habit,
      target: habit.target || { period: 'daily' as const, count: 1 },
    }));
    
    return {
      ...defaultState,
      ...parsed,
      habits,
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

export const createExampleHabits = (): void => {
  const data = getStoredData();
  
  const exampleHabits = [
    {
      name: '阅读 10 分钟',
      description: '每天阅读10分钟，积累知识',
      icon: '📚',
      color: '#34d399',
      targetDays: 21,
      why: '阅读能拓宽视野，增长知识，提升思考能力',
      existingHabits: '早上起床后、睡前',
      executionTime: '每天早上 7:30',
      location: '书房',
      habitStacking: '喝完一杯水后，开始阅读',
      environmentCue: '把书放在床头',
      temptationBinding: '阅读后可以看一集喜欢的节目',
      relatedGroup: '加入读书社群',
      motivationRitual: '泡一杯茶，营造阅读氛围',
      twoMinuteVersion: '至少读两页书',
      environmentPrep: '提前把书翻开到上次读到的地方',
      maxResistance: '没有时间、太累',
      reduceResistance: '设置固定的阅读时间，从2分钟开始',
      decisiveMoment: '闹钟响起时',
      automationTools: '使用阅读打卡APP提醒',
      immediateReward: '完成后给自己一个小奖励',
      trackingMethod: '记录阅读时长和页数',
      recoveryPlan: '如果中断，第二天重新开始',
      avoidMissingTwice: '连续错过两天后一定要恢复',
    },
    {
      name: '每日运动',
      description: '每天运动，保持健康活力',
      icon: '💪',
      color: '#22d3ee',
      targetDays: 21,
      why: '运动能保持身体健康，释放压力',
      existingHabits: '下班后、早上',
      executionTime: '每天晚上 8:00',
      location: '健身房/公园',
      habitStacking: '吃完晚饭后休息30分钟开始运动',
      environmentCue: '换上运动服',
      temptationBinding: '运动后可以看喜欢的电影',
      relatedGroup: '加入健身社群',
      motivationRitual: '听喜欢的音乐',
      twoMinuteVersion: '做10个俯卧撑',
      environmentPrep: '提前准备好运动装备',
      maxResistance: '太累了不想动',
      reduceResistance: '告诉自己只做5分钟',
      decisiveMoment: '下班到家时',
      automationTools: '使用运动APP记录',
      immediateReward: '运动后冲个热水澡',
      trackingMethod: '记录运动时长和消耗的卡路里',
      recoveryPlan: '休息一天后继续',
      avoidMissingTwice: '连续两天不运动就要重新开始',
    },
    {
      name: '每日复盘',
      description: '每天回顾总结，持续改进',
      icon: '✍️',
      color: '#a78bfa',
      targetDays: 21,
      why: '复盘能帮助反思，发现问题，持续进步',
      existingHabits: '睡前',
      executionTime: '每天晚上 10:00',
      location: '书房',
      habitStacking: '刷完牙后开始复盘',
      environmentCue: '打开笔记本',
      temptationBinding: '复盘完可以玩一会儿手机',
      relatedGroup: '加入复盘社群',
      motivationRitual: '点一支香薰',
      twoMinuteVersion: '写下三件今天完成的事',
      environmentPrep: '提前准备好笔记本和笔',
      maxResistance: '太累了想直接睡觉',
      reduceResistance: '只写三个要点',
      decisiveMoment: '洗完澡后',
      automationTools: '使用笔记APP记录',
      immediateReward: '完成后可以早点睡觉',
      trackingMethod: '记录每天的复盘内容',
      recoveryPlan: '第二天补上',
      avoidMissingTwice: '连续两天不复盘就要重新开始',
    },
  ];

  exampleHabits.forEach(habitData => {
    const newHabit: Habit = {
      ...habitData,
      id: generateId(),
      createdAt: getTodayString(),
      completedDays: [],
    };
    data.habits.push(newHabit);
  });

  saveData(data);
};

export const getWeekStart = (date: Date): string => {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  d.setDate(diff);
  return formatDate(d);
};

export const getMonthStart = (date: Date): string => {
  const d = new Date(date);
  d.setDate(1);
  return formatDate(d);
};

export const getWeekDays = (date: Date): string[] => {
  const days: string[] = [];
  const start = new Date(date);
  const day = start.getDay();
  const diff = start.getDate() - day + (day === 0 ? -6 : 1);
  start.setDate(diff);
  
  for (let i = 0; i < 7; i++) {
    days.push(formatDate(start));
    start.setDate(start.getDate() + 1);
  }
  return days;
};

export const getMonthDays = (date: Date): string[] => {
  const days: string[] = [];
  const d = new Date(date.getFullYear(), date.getMonth(), 1);
  
  while (d.getMonth() === date.getMonth()) {
    days.push(formatDate(d));
    d.setDate(d.getDate() + 1);
  }
  return days;
};

export const getPeriodDays = (habit: Habit, date: Date): string[] => {
  const target = habit.target || { period: 'daily', count: 1 };
  
  switch (target.period) {
    case 'daily':
      return [formatDate(date)];
    case 'weekly':
      return getWeekDays(date);
    case 'monthly':
      return getMonthDays(date);
    default:
      return [formatDate(date)];
  }
};

export const getPeriodCompletionCount = (habitId: string, date: string): number => {
  const data = getStoredData();
  const habit = data.habits.find(h => h.id === habitId);
  if (!habit) return 0;
  
  const periodDays = getPeriodDays(habit, new Date(date));
  let count = 0;
  
  periodDays.forEach(day => {
    const record = data.records.find(r => r.date === day);
    if (record?.completedHabits.includes(habitId)) {
      count++;
    }
  });
  
  return count;
};

export const getTodayCompletion = (habitId: string): boolean => {
  return isHabitCompleted(habitId, getTodayString());
};

export const getWeeklyCompletion = (habitId: string): number => {
  return getPeriodCompletionCount(habitId, getTodayString());
};

export const getMonthlyCompletion = (habitId: string): number => {
  return getPeriodCompletionCount(habitId, getTodayString());
};

export const getPeriodProgress = (habitId: string, date: string): number => {
  const data = getStoredData();
  const habit = data.habits.find(h => h.id === habitId);
  if (!habit) return 0;
  
  const target = habit.target || { period: 'daily', count: 1 };
  const completed = getPeriodCompletionCount(habitId, date);
  
  return Math.min(Math.round((completed / target.count) * 100), 100);
};

export const isPeriodGoalAchieved = (habitId: string, date: string): boolean => {
  const data = getStoredData();
  const habit = data.habits.find(h => h.id === habitId);
  if (!habit) return false;
  
  const target = habit.target || { period: 'daily', count: 1 };
  const completed = getPeriodCompletionCount(habitId, date);
  
  return completed >= target.count;
};
