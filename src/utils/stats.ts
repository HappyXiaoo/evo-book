import type { Habit, DailyRecord, Journal, HabitTarget } from '../types';

export interface LevelInfo {
  level: number;
  name: string;
  minXP: number;
  maxXP: number;
  color: string;
}

export interface PeriodStats {
  period: HabitTarget['period'];
  completed: number;
  target: number;
  rate: number;
  isAchieved: boolean;
}

export const LEVELS: LevelInfo[] = [
  { level: 1, name: '萌芽期', minXP: 0, maxXP: 29, color: 'from-gray-400 to-gray-500' },
  { level: 2, name: '扎根期', minXP: 30, maxXP: 99, color: 'from-green-400 to-green-600' },
  { level: 3, name: '生长期', minXP: 100, maxXP: 299, color: 'from-blue-400 to-blue-600' },
  { level: 4, name: '进化期', minXP: 300, maxXP: 999, color: 'from-purple-400 to-purple-600' },
  { level: 5, name: '稳定体', minXP: 1000, maxXP: Infinity, color: 'from-amber-400 to-amber-600' },
];

export const formatDate = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

export const getTodayString = (): string => {
  return formatDate(new Date());
};

export const calculateTotalXP = (records: DailyRecord[], journals: Journal[]): number => {
  const habitXP = records.reduce((sum, record) => sum + record.completedHabits.length * 10, 0);
  const journalXP = journals.length * 5;
  return habitXP + journalXP;
};

export const getLevelInfo = (totalXP: number): LevelInfo => {
  for (const level of LEVELS) {
    if (totalXP >= level.minXP && totalXP <= level.maxXP) {
      return level;
    }
  }
  return LEVELS[LEVELS.length - 1];
};

export const getLevelProgress = (totalXP: number): { current: number; max: number; percentage: number } => {
  const level = getLevelInfo(totalXP);
  
  if (level.level === LEVELS.length) {
    return { current: totalXP, max: level.minXP, percentage: 100 };
  }
  
  const currentInLevel = totalXP - level.minXP;
  const maxInLevel = level.maxXP - level.minXP + 1;
  
  return {
    current: currentInLevel,
    max: maxInLevel,
    percentage: Math.min((currentInLevel / maxInLevel) * 100, 100),
  };
};

export const getXPToNextLevel = (totalXP: number): number => {
  const level = getLevelInfo(totalXP);
  
  if (level.level === LEVELS.length) {
    return 0;
  }
  
  return level.maxXP - totalXP + 1;
};

export const calculateTotalCheckins = (records: DailyRecord[]): number => {
  return records.reduce((sum, record) => sum + record.completedHabits.length, 0);
};

export const calculateTodayCompletionRate = (habits: Habit[], records: DailyRecord[]): { completed: number; total: number; rate: number } => {
  const today = getTodayString();
  const todayRecord = records.find(r => r.date === today);
  const completed = todayRecord?.completedHabits.length || 0;
  const total = habits.length;
  const rate = total > 0 ? Math.round((completed / total) * 100) : 0;
  
  return { completed, total, rate };
};

export const getMaxStreak = (habits: Habit[]): number => {
  if (habits.length === 0) return 0;
  
  return Math.max(...habits.map(habit => calculateStreak(habit)));
};

export const calculateStreak = (habit: Habit): number => {
  if (habit.completedDays.length === 0) return 0;
  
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

export const getLast7DaysData = (habits: Habit[], records: DailyRecord[]): Array<{
  date: string;
  displayDate: string;
  completed: number;
  total: number;
  rate: number;
}> => {
  const days = [];
  const today = new Date();
  
  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = formatDate(date);
    const record = records.find(r => r.date === dateStr);
    const completed = record?.completedHabits.length || 0;
    const total = habits.length;
    const rate = total > 0 ? Math.round((completed / total) * 100) : 0;
    
    days.push({
      date: dateStr,
      displayDate: i === 0 ? '今天' : i === 1 ? '昨天' : date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' }),
      completed,
      total,
      rate,
    });
  }
  
  return days;
};

export interface HabitStats {
  habit: Habit;
  streak: number;
  totalCompletions: number;
  lastCompleted: string | null;
  isCompletedToday: boolean;
  status: 'stable' | 'pending' | 'recovering';
}

export const getHabitStats = (habit: Habit): HabitStats => {
  const streak = calculateStreak(habit);
  const totalCompletions = habit.completedDays.length;
  
  const sortedDays = [...habit.completedDays].sort((a, b) => b.localeCompare(a));
  const lastCompleted = sortedDays.length > 0 ? sortedDays[0] : null;
  
  const today = getTodayString();
  const isCompletedToday = habit.completedDays.includes(today);
  
  let status: 'stable' | 'pending' | 'recovering' = 'pending';
  if (isCompletedToday) {
    status = 'stable';
  } else if (streak > 0) {
    status = 'pending';
  } else if (totalCompletions > 0) {
    status = 'recovering';
  }
  
  return {
    habit,
    streak,
    totalCompletions,
    lastCompleted,
    isCompletedToday,
    status,
  };
};

export const getEvolutionTip = (
  habits: Habit[],
  records: DailyRecord[]
): string => {
  if (habits.length === 0) {
    return '开始创建你的第一个习惯，开启进化之旅吧！';
  }
  
  const todayStats = calculateTodayCompletionRate(habits, records);
  
  if (todayStats.rate === 0) {
    return '今天还没有开始进化，先完成一个两分钟版本。';
  }
  
  if (todayStats.rate === 100) {
    return '今日进化能量已满，记得给自己一个即时奖励。';
  }
  
  const hasRecoveringHabit = habits.some(h => {
    const stats = getHabitStats(h);
    return stats.status === 'recovering';
  });
  
  if (hasRecoveringHabit) {
    return '不要连续错过两次，今天用最小版本恢复节奏。';
  }
  
  const maxStreak = getMaxStreak(habits);
  
  if (maxStreak >= 7) {
    return `🔥 连续${maxStreak}天进化！保持这个势头，你正在成为传说！`;
  }
  
  if (maxStreak >= 3) {
    return `✨ 连续${maxStreak}天进化中，继续保持这个节奏！`;
  }
  
  return '每天进步一点点，积少成多就是大进化。';
};

export const formatDateDisplay = (dateStr: string | null): string => {
  if (!dateStr) return '未完成';
  
  const date = new Date(dateStr);
  const today = getTodayString();
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = formatDate(yesterday);
  
  if (dateStr === today) return '今天';
  if (dateStr === yesterdayStr) return '昨天';
  
  return date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' });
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

export const getPeriodStats = (habit: Habit, records: DailyRecord[]): PeriodStats => {
  const target = habit.target || { period: 'daily', count: 1 };
  const today = new Date();
  
  let startDate: string;
  switch (target.period) {
    case 'daily':
      startDate = getTodayString();
      break;
    case 'weekly':
      startDate = getWeekStart(today);
      break;
    case 'monthly':
      startDate = getMonthStart(today);
      break;
    default:
      startDate = getTodayString();
  }
  
  let completed = 0;
  records.forEach(record => {
    if (record.date >= startDate && record.completedHabits.includes(habit.id)) {
      completed++;
    }
  });
  
  const rate = Math.min(Math.round((completed / target.count) * 100), 100);
  
  return {
    period: target.period,
    completed,
    target: target.count,
    rate,
    isAchieved: completed >= target.count,
  };
};

export interface HabitStatsWithPeriod extends HabitStats {
  periodStats: PeriodStats;
}

export const getHabitStatsWithPeriod = (habit: Habit, records: DailyRecord[]): HabitStatsWithPeriod => {
  const streak = calculateStreak(habit);
  const totalCompletions = habit.completedDays.length;
  
  const sortedDays = [...habit.completedDays].sort((a, b) => b.localeCompare(a));
  const lastCompleted = sortedDays.length > 0 ? sortedDays[0] : null;
  
  const today = getTodayString();
  const isCompletedToday = habit.completedDays.includes(today);
  
  let status: 'stable' | 'pending' | 'recovering' = 'pending';
  if (isCompletedToday) {
    status = 'stable';
  } else if (streak > 0) {
    status = 'pending';
  } else if (totalCompletions > 0) {
    status = 'recovering';
  }
  
  const periodStats = getPeriodStats(habit, records);
  
  return {
    habit,
    streak,
    totalCompletions,
    lastCompleted,
    isCompletedToday,
    status,
    periodStats,
  };
};

export interface OverallPeriodStats {
  todayCompletionRate: number;
  weeklyGoalsAchieved: number;
  weeklyGoalsTotal: number;
  monthlyGoalsAchieved: number;
  monthlyGoalsTotal: number;
}

export const getOverallPeriodStats = (habits: Habit[], records: DailyRecord[]): OverallPeriodStats => {
  const todayStats = calculateTodayCompletionRate(habits, records);
  
  const weeklyHabits = habits.filter(h => (h.target?.period) === 'weekly');
  const monthlyHabits = habits.filter(h => (h.target?.period) === 'monthly');
  
  const weeklyGoalsAchieved = weeklyHabits.filter(h => getPeriodStats(h, records).isAchieved).length;
  const monthlyGoalsAchieved = monthlyHabits.filter(h => getPeriodStats(h, records).isAchieved).length;
  
  return {
    todayCompletionRate: todayStats.rate,
    weeklyGoalsAchieved,
    weeklyGoalsTotal: weeklyHabits.length,
    monthlyGoalsAchieved,
    monthlyGoalsTotal: monthlyHabits.length,
  };
};

export const getEvolutionTipWithPeriod = (
  habits: Habit[],
  records: DailyRecord[]
): string => {
  if (habits.length === 0) {
    return '开始创建你的第一个习惯，开启进化之旅吧！';
  }
  
  const todayStats = calculateTodayCompletionRate(habits, records);
  
  if (todayStats.rate === 0) {
    return '今天还没有开始进化，先完成一个两分钟版本。';
  }
  
  if (todayStats.rate === 100) {
    return '今日进化能量已满，记得给自己一个即时奖励。';
  }
  
  const hasRecoveringHabit = habits.some(h => {
    const stats = getHabitStats(h);
    return stats.status === 'recovering';
  });
  
  if (hasRecoveringHabit) {
    return '不要连续错过两次，今天用最小版本恢复节奏。';
  }
  
  const today = new Date();
  const dayOfWeek = today.getDay();
  if (dayOfWeek >= 5) {
    const weeklyHabits = habits.filter(h => (h.target?.period) === 'weekly');
    const uncompletedWeekly = weeklyHabits.filter(h => {
      const stats = getPeriodStats(h, records);
      return !stats.isAchieved;
    });
    
    if (uncompletedWeekly.length > 0) {
      return `周末快到了，${uncompletedWeekly.length}个每周目标还未完成，用两分钟版本快速恢复节奏吧。`;
    }
  }
  
  const achievedHabits = habits.filter(h => getPeriodStats(h, records).isAchieved);
  if (achievedHabits.length > 0) {
    return `🎉 ${achievedHabits.length}个习惯本周期目标已达成！记得给予自己即时奖励，庆祝一下！`;
  }
  
  const maxStreak = getMaxStreak(habits);
  
  if (maxStreak >= 7) {
    return `🔥 连续${maxStreak}天进化！保持这个势头，你正在成为传说！`;
  }
  
  if (maxStreak >= 3) {
    return `✨ 连续${maxStreak}天进化中，继续保持这个节奏！`;
  }
  
  return '每天进步一点点，积少成多就是大进化。';
};
