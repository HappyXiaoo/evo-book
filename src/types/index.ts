export type HabitPeriod = 'daily' | 'weekly' | 'monthly';

export interface HabitTarget {
  period: HabitPeriod;
  count: number;
}

export interface Habit {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  targetDays: number;
  createdAt: string;
  completedDays: string[];
  target?: HabitTarget;
  
  why: string;
  existingHabits: string;
  executionTime: string;
  location: string;
  habitStacking: string;
  environmentCue: string;
  
  temptationBinding: string;
  relatedGroup: string;
  motivationRitual: string;
  
  twoMinuteVersion: string;
  environmentPrep: string;
  maxResistance: string;
  reduceResistance: string;
  decisiveMoment: string;
  automationTools: string;
  
  immediateReward: string;
  trackingMethod: string;
  recoveryPlan: string;
  avoidMissingTwice: string;
}

export interface DailyRecord {
  date: string;
  completedHabits: string[];
  note: string;
}

export interface Journal {
  id: string;
  date: string;
  completed: string;
  resistance: string;
  optimization: string;
  rating: number;
  keywords: string[];
}

export interface AppState {
  habits: Habit[];
  records: DailyRecord[];
  journals: Journal[];
}
