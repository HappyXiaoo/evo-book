import { BarChart3, TrendingUp, Calendar, Award, Star, Zap, Trophy, Target } from 'lucide-react';
import type { Habit, DailyRecord } from '../types';
import { EvolutionCard, StatCrystal, LevelBadge } from '../components';

interface StatsPageProps {
  habits: Habit[];
  records: DailyRecord[];
}

export const StatsPage = ({ habits, records }: StatsPageProps) => {
  const totalCompletedDays = records.reduce((sum, record) => sum + record.completedHabits.length, 0);
  const activeHabits = habits.filter(h => h.completedDays.length > 0).length;
  const totalXp = totalCompletedDays * 10;

  const getBestStreak = () => {
    let maxStreak = 0;
    let currentStreak = 0;
    const sortedDates = [...records.map(r => r.date)].sort();

    for (let i = 0; i < sortedDates.length; i++) {
      if (i === 0) currentStreak = 1;
      else {
        const prevDate = new Date(sortedDates[i - 1]);
        const currDate = new Date(sortedDates[i]);
        const diffDays = Math.round((currDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24));
        if (diffDays === 1) currentStreak++;
        else if (diffDays > 1) currentStreak = 1;
      }
      maxStreak = Math.max(maxStreak, currentStreak);
    }
    return maxStreak;
  };

  const getLevel = (completedDays: number): { level: number; name: string } => {
    if (completedDays >= 100) return { level: 5, name: '传说' };
    if (completedDays >= 60) return { level: 4, name: '史诗' };
    if (completedDays >= 30) return { level: 3, name: '稀有' };
    if (completedDays >= 14) return { level: 2, name: '优秀' };
    return { level: 1, name: '普通' };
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
          <h2 className="text-xl font-bold text-evo-text-primary">数据统计</h2>
          <p className="text-sm text-evo-text-muted">追踪你的进化进度</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCrystal
          icon={<Calendar size={24} />}
          label="记录天数"
          value={records.length}
          variant="primary"
        />
        <StatCrystal
          icon={<Target size={24} />}
          label="活跃习惯"
          value={activeHabits}
          variant="cyan"
        />
        <StatCrystal
          icon={<TrendingUp size={24} />}
          label="最佳连续"
          value={`${getBestStreak()} 天`}
          variant="accent"
        />
        <StatCrystal
          icon={<Star size={24} />}
          label="总经验值"
          value={`${totalXp} XP`}
          variant="reward"
        />
      </div>

      <EvolutionCard>
        <div className="flex items-center space-x-2 mb-4">
          <Trophy className="text-evo-reward-400" size={24} />
          <h3 className="font-semibold text-evo-text-primary">习惯完成统计</h3>
        </div>
        <div className="space-y-4">
          {habits.length === 0 ? (
            <div className="text-center py-8 text-evo-text-muted">
              <Star className="mx-auto mb-2 opacity-50" size={32} />
              <p>还没有创建习惯</p>
            </div>
          ) : (
            habits.map((habit) => {
              const progress = Math.round((habit.completedDays.length / habit.targetDays) * 100);
              const { level, name: levelName } = getLevel(habit.completedDays.length);

              return (
                <div key={habit.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg">{habit.icon}</span>
                      <span className="font-medium text-evo-text-primary">{habit.name}</span>
                      <LevelBadge level={level} name={levelName} size="sm" />
                    </div>
                    <span className="text-sm text-evo-text-muted">
                      {habit.completedDays.length}/{habit.targetDays} ({progress}%)
                    </span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 bg-gradient-to-r ${levelColors[level - 1]}`}
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              );
            })
          )}
        </div>
      </EvolutionCard>

      <EvolutionCard className="relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-evo-primary-500/10 rounded-full blur-3xl" />
        <div className="relative">
          <div className="flex items-center space-x-2 mb-3">
            <Zap className="text-evo-cyan-400" size={24} />
            <h3 className="font-semibold text-evo-text-primary">今日成就</h3>
          </div>
          <p className="text-evo-text-secondary text-sm">
            {habits.length === 0
              ? '开始创建你的第一个进化任务吧！'
              : `你已经坚持了 ${records.length} 天，完成了 ${totalCompletedDays} 个任务，累计获得 ${totalXp} 点经验值。继续加油，成为更好的自己！`}
          </p>
          {getBestStreak() >= 7 && (
            <div className="mt-4 p-3 bg-evo-accent-500/10 rounded-xl border border-evo-accent-500/20">
              <div className="flex items-center space-x-2">
                <Award className="text-evo-accent-400" size={18} />
                <span className="text-sm text-evo-accent-400 font-medium">
                  🎉 成就解锁：连续7天坚持！传说级养成中...
                </span>
              </div>
            </div>
          )}
        </div>
      </EvolutionCard>
    </div>
  );
};
