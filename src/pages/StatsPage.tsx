import { BarChart3, TrendingUp, Calendar, Star, Zap, Trophy, Target, Flame, CheckCircle, Lightbulb, BookOpen, Sparkles } from 'lucide-react';
import type { Habit, DailyRecord, Journal } from '../types';
import { EvolutionCard, StatCrystal, EnergyProgress } from '../components';

interface StatsPageProps {
  habits: Habit[];
  records: DailyRecord[];
  journals: Journal[];
}

export const StatsPage = ({ habits, records, journals }: StatsPageProps) => {
  const today = new Date().toISOString().split('T')[0];
  const totalCompletedTasks = records.reduce((sum, record) => sum + record.completedHabits.length, 0);
  const todayRecord = records.find(r => r.date === today);
  const todayCompleted = todayRecord?.completedHabits.length || 0;
  const todayCompletionRate = habits.length > 0 ? Math.round((todayCompleted / habits.length) * 100) : 0;
  
  const getMaxStreak = () => {
    if (habits.length === 0) return 0;
    return Math.max(...habits.map(h => {
      if (h.completedDays.length === 0) return 0;
      const sorted = [...h.completedDays].sort((a, b) => b.localeCompare(a));
      let streak = 0;
      for (let i = 0; i < sorted.length; i++) {
        const expectedDate = new Date();
        expectedDate.setDate(expectedDate.getDate() - i);
        if (sorted[i] === expectedDate.toISOString().split('T')[0]) {
          streak++;
        } else {
          break;
        }
      }
      return streak;
    }));
  };

  const maxStreak = getMaxStreak();

  const getLevel = (completedTasks: number): { level: number; name: string; xpNeeded: number } => {
    if (completedTasks >= 100) return { level: 5, name: '稳定体', xpNeeded: 100 };
    if (completedTasks >= 30) return { level: 4, name: '进化期', xpNeeded: 100 };
    if (completedTasks >= 7) return { level: 3, name: '生长期', xpNeeded: 30 };
    if (completedTasks >= 3) return { level: 2, name: '扎根期', xpNeeded: 7 };
    return { level: 1, name: '萌芽期', xpNeeded: 3 };
  };

  const habitXp = totalCompletedTasks * 10;
  const journalXp = journals.length * 5;
  const totalXp = habitXp + journalXp;
  const { level, name: levelName, xpNeeded } = getLevel(totalCompletedTasks);
  
  const getLevelProgress = () => {
    if (level === 5) return 100;
    const thresholds = [0, 3, 7, 30, 100];
    const currentThreshold = thresholds[level - 1];
    const nextThreshold = thresholds[level];
    return Math.min(((totalCompletedTasks - currentThreshold) / (nextThreshold - currentThreshold)) * 100, 100);
  };

  const getLast7DaysData = () => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      const record = records.find(r => r.date === dateStr);
      const completed = record?.completedHabits.length || 0;
      const rate = habits.length > 0 ? Math.round((completed / habits.length) * 100) : 0;
      days.push({
        date: dateStr,
        displayDate: date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' }),
        completed,
        total: habits.length,
        rate
      });
    }
    return days;
  };

  const last7Days = getLast7DaysData();

  const getEvolutionTip = () => {
    if (habits.length === 0) {
      return '开始创建你的第一个习惯，开启进化之旅吧！';
    }
    if (todayCompletionRate === 0) {
      return '今天还没有开始进化，先完成一个两分钟版本。';
    }
    if (todayCompletionRate === 100) {
      return '今日进化能量已满，记得给自己一个即时奖励。';
    }
    if (maxStreak === 0 && totalCompletedTasks > 0) {
      return '不要连续错过两次，今天用最小版本恢复节奏。';
    }
    if (maxStreak >= 7) {
      return `🔥 连续${maxStreak}天进化！保持这个势头，你正在成为传说！`;
    }
    if (maxStreak >= 3) {
      return `✨ 连续${maxStreak}天进化中，继续保持这个节奏！`;
    }
    return '每天进步一点点，积少成多就是大进化。';
  };

  const levelColors = [
    'from-gray-400 to-gray-500',
    'from-green-400 to-green-600',
    'from-blue-400 to-blue-600',
    'from-purple-400 to-purple-600',
    'from-amber-400 to-amber-600',
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-evo-cyan-400 to-evo-primary-500 flex items-center justify-center">
          <BarChart3 className="text-white" size={24} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-evo-text-primary">进化统计</h2>
          <p className="text-sm text-evo-text-muted">追踪你的成长进度</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <StatCrystal
          icon={<Target size={24} />}
          label="总习惯数"
          value={habits.length}
          variant="primary"
        />
        <StatCrystal
          icon={<CheckCircle size={24} />}
          label="总打卡次数"
          value={totalCompletedTasks}
          variant="cyan"
        />
        <StatCrystal
          icon={<TrendingUp size={24} />}
          label="今日完成率"
          value={`${todayCompletionRate}%`}
          variant="accent"
        />
        <StatCrystal
          icon={<Flame size={24} />}
          label="最高连续"
          value={`${maxStreak}天`}
          variant="reward"
        />
        <StatCrystal
          icon={<BookOpen size={24} />}
          label="进化日志"
          value={journals.length}
          variant="primary"
        />
      </div>

      <EvolutionCard glowing className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${levelColors[level - 1]} flex items-center justify-center shadow-lg`}>
              <span className="text-3xl font-bold text-white">Lv.{level}</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-evo-text-primary">{levelName}</h3>
              <p className="text-sm text-evo-text-muted">当前进化阶段</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-gradient-primary">{totalXp} XP</div>
            <div className="text-sm text-evo-text-muted">总经验值</div>
          </div>
        </div>

        <EnergyProgress
          value={getLevelProgress()}
          max={100}
          label={level === 5 ? '已达到最高等级' : `距离下一等级 ${xpNeeded - totalCompletedTasks} 次打卡`}
          height="lg"
        />

        <div className="grid grid-cols-2 gap-4 mt-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-evo-primary-500/20 flex items-center justify-center">
              <CheckCircle className="text-evo-primary-400" size={20} />
            </div>
            <div>
              <div className="text-lg font-semibold text-evo-text-primary">{habitXp} XP</div>
              <div className="text-xs text-evo-text-muted">习惯打卡奖励</div>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-evo-accent-500/20 flex items-center justify-center">
              <BookOpen className="text-evo-accent-400" size={20} />
            </div>
            <div>
              <div className="text-lg font-semibold text-evo-text-primary">{journalXp} XP</div>
              <div className="text-xs text-evo-text-muted">进化日志奖励</div>
            </div>
          </div>
        </div>
      </EvolutionCard>

      <EvolutionCard className="p-6">
        <div className="flex items-center space-x-2 mb-6">
          <Calendar className="text-evo-cyan-400" size={20} />
          <h3 className="font-semibold text-evo-text-primary">最近7天进化情况</h3>
        </div>
        
        <div className="grid grid-cols-7 gap-2">
          {last7Days.map((day) => (
            <div key={day.date} className="text-center">
              <div className="text-xs text-evo-text-muted mb-2">{day.displayDate}</div>
              <div className="relative">
                <div className="w-full aspect-square bg-white/5 rounded-lg overflow-hidden">
                  <div
                    className={`w-full bg-gradient-primary transition-all duration-500 ${
                      day.rate === 100 ? 'rounded-lg' : 'rounded-t-lg'
                    }`}
                    style={{ height: `${day.rate}%` }}
                  />
                </div>
              </div>
              <div className="text-xs text-evo-text-secondary mt-2">
                {day.completed}/{day.total}
              </div>
              <div className={`text-xs mt-1 ${
                day.rate === 100 ? 'text-evo-primary-400' : 
                day.rate >= 50 ? 'text-evo-cyan-400' : 
                day.rate > 0 ? 'text-evo-reward-400' : 'text-evo-text-muted'
              }`}>
                {day.rate}%
              </div>
            </div>
          ))}
        </div>
      </EvolutionCard>

      <EvolutionCard className="p-6">
        <div className="flex items-center space-x-2 mb-6">
          <Sparkles className="text-evo-accent-400" size={20} />
          <h3 className="font-semibold text-evo-text-primary">进化提示</h3>
        </div>
        
        <div className="flex items-start space-x-4 p-4 bg-evo-bg-600/50 rounded-xl">
          <div className="w-10 h-10 rounded-full bg-evo-cyan-500/20 flex items-center justify-center flex-shrink-0">
            <Lightbulb className="text-evo-cyan-400" size={20} />
          </div>
          <p className="text-evo-text-secondary leading-relaxed">
            {getEvolutionTip()}
          </p>
        </div>
      </EvolutionCard>

      <EvolutionCard className="p-6">
        <div className="flex items-center space-x-2 mb-6">
          <Trophy className="text-evo-reward-400" size={20} />
          <h3 className="font-semibold text-evo-text-primary">习惯统计卡片</h3>
        </div>

        {habits.length === 0 ? (
          <div className="text-center py-8">
            <Star className="mx-auto mb-3 opacity-50" size={40} />
            <p className="text-evo-text-muted">还没有创建习惯</p>
            <p className="text-sm text-evo-text-muted mt-1">创建你的第一个习惯开始进化吧</p>
          </div>
        ) : (
          <div className="space-y-4">
            {habits.map((habit) => {
              const streak = getStreakForHabit(habit);
              const lastCompleted = habit.completedDays.length > 0 
                ? [...habit.completedDays].sort((a, b) => b.localeCompare(a))[0]
                : null;

              return (
                <div key={habit.id} className="p-4 bg-white/5 rounded-xl">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-evo-primary-500 to-evo-cyan-400 flex items-center justify-center">
                        <span className="text-lg">{habit.icon}</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-evo-text-primary">{habit.name}</h4>
                        <p className="text-sm text-evo-text-muted">{habit.description}</p>
                      </div>
                    </div>
                    {streak >= 3 && (
                      <span className="flex items-center space-x-1 px-3 py-1 bg-evo-accent-500/20 rounded-full text-sm text-evo-accent-400">
                        <Flame size={14} />
                        <span>{streak}天连续</span>
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-lg font-bold text-evo-primary-400">{streak}</div>
                      <div className="text-xs text-evo-text-muted">连续天数</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-evo-cyan-400">{habit.completedDays.length}</div>
                      <div className="text-xs text-evo-text-muted">总完成次数</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-medium text-evo-text-secondary">
                        {lastCompleted ? formatDate(lastCompleted) : '未完成'}
                      </div>
                      <div className="text-xs text-evo-text-muted">最近完成</div>
                    </div>
                  </div>

                  <div className="mt-3">
                    <div className="flex items-center justify-between text-xs text-evo-text-muted mb-1">
                      <span>完成进度</span>
                      <span>{habit.completedDays.length}/{habit.targetDays}天</span>
                    </div>
                    <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div 
                        className="h-full rounded-full bg-gradient-primary transition-all duration-500"
                        style={{ width: `${Math.round((habit.completedDays.length / habit.targetDays) * 100)}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </EvolutionCard>

      <EvolutionCard className="p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Zap className="text-evo-reward-400" size={20} />
          <h3 className="font-semibold text-evo-text-primary">等级说明</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {[
            { level: 1, name: '萌芽期', range: '0-2次', color: 'from-gray-400 to-gray-500' },
            { level: 2, name: '扎根期', range: '3-6次', color: 'from-green-400 to-green-600' },
            { level: 3, name: '生长期', range: '7-29次', color: 'from-blue-400 to-blue-600' },
            { level: 4, name: '进化期', range: '30-99次', color: 'from-purple-400 to-purple-600' },
            { level: 5, name: '稳定体', range: '100+次', color: 'from-amber-400 to-amber-600' },
          ].map((item) => (
            <div 
              key={item.level} 
              className={`p-3 rounded-xl text-center ${
                item.level === level ? 'bg-evo-bg-600/80 border border-evo-primary-500/30' : 'bg-white/5'
              }`}
            >
              <div className={`inline-flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br ${item.color} text-white text-sm font-bold mb-2`}>
                {item.level}
              </div>
              <div className="font-medium text-evo-text-primary text-sm">{item.name}</div>
              <div className="text-xs text-evo-text-muted">{item.range}</div>
            </div>
          ))}
        </div>
      </EvolutionCard>
    </div>
  );
};

function getStreakForHabit(habit: Habit): number {
  if (habit.completedDays.length === 0) return 0;
  const sorted = [...habit.completedDays].sort((a, b) => b.localeCompare(a));
  let streak = 0;
  for (let i = 0; i < sorted.length; i++) {
    const expectedDate = new Date();
    expectedDate.setDate(expectedDate.getDate() - i);
    if (sorted[i] === expectedDate.toISOString().split('T')[0]) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split('T')[0];
  
  if (dateStr === today) return '今天';
  if (dateStr === yesterdayStr) return '昨天';
  
  return date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' });
}
