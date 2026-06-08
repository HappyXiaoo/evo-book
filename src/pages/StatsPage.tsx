import { BarChart3, Target, CheckCircle, TrendingUp, Flame, BookOpen, Star, Zap, Trophy, Calendar, Sparkles, Lightbulb, Check, Clock, RefreshCw, CalendarDays, Sun } from 'lucide-react';
import type { Habit, DailyRecord, Journal } from '../types';
import { EvolutionCard, StatCrystal, EnergyProgress } from '../components';
import {
  calculateTotalXP,
  getLevelInfo,
  getLevelProgress,
  getXPToNextLevel,
  calculateTotalCheckins,
  calculateTodayCompletionRate,
  getMaxStreak,
  getLast7DaysData,
  getHabitStatsWithPeriod,
  getEvolutionTipWithPeriod,
  getOverallPeriodStats,
  formatDateDisplay,
  LEVELS,
} from '../utils/stats';

interface StatsPageProps {
  habits: Habit[];
  records: DailyRecord[];
  journals: Journal[];
}

export const StatsPage = ({ habits, records, journals }: StatsPageProps) => {
  const totalXP = calculateTotalXP(records, journals);
  const levelInfo = getLevelInfo(totalXP);
  const levelProgress = getLevelProgress(totalXP);
  const xpToNextLevel = getXPToNextLevel(totalXP);
  const totalCheckins = calculateTotalCheckins(records);
  const todayStats = calculateTodayCompletionRate(habits, records);
  const maxStreak = getMaxStreak(habits);
  const last7Days = getLast7DaysData(habits, records);
  const evolutionTip = getEvolutionTipWithPeriod(habits, records);
  const habitStatsList = habits.map(habit => getHabitStatsWithPeriod(habit, records));
  const overallPeriodStats = getOverallPeriodStats(habits, records);

  const getStatusInfo = (status: string, periodStats?: { period: string; isAchieved: boolean }) => {
    if (periodStats?.isAchieved) {
      return { 
        label: periodStats.period === 'weekly' ? '本周目标已达成' : 
               periodStats.period === 'monthly' ? '本月目标已达成' : '今日已进化', 
        color: 'bg-evo-reward-500/20 text-evo-reward-400' 
      };
    }
    switch (status) {
      case 'stable':
        return { label: '稳定进化', color: 'bg-evo-primary-500/20 text-evo-primary-400' };
      case 'pending':
        return { label: '今日待完成', color: 'bg-evo-reward-500/20 text-evo-reward-400' };
      case 'recovering':
        return { label: '节奏恢复中', color: 'bg-red-500/20 text-red-400' };
      default:
        return { label: '未开始', color: 'bg-white/10 text-evo-text-muted' };
    }
  };

  const getRatingColor = (rate: number) => {
    if (rate === 100) return 'text-evo-primary-400';
    if (rate >= 50) return 'text-evo-cyan-400';
    if (rate > 0) return 'text-evo-reward-400';
    return 'text-evo-text-muted';
  };

  const getPeriodLabel = (period: string) => {
    switch (period) {
      case 'daily': return '今日';
      case 'weekly': return '本周';
      case 'monthly': return '本月';
      default: return '今日';
    }
  };

  const getTargetLabel = (period: string, count: number) => {
    switch (period) {
      case 'daily': return `每日 ${count} 次`;
      case 'weekly': return `每周 ${count} 次`;
      case 'monthly': return `每月 ${count} 次`;
      default: return `每日 ${count} 次`;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-evo-cyan-400 to-evo-primary-500 flex items-center justify-center">
            <BarChart3 className="text-white" size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-evo-text-primary">进化仪表盘</h2>
            <p className="text-sm text-evo-text-muted">追踪你的成长进度</p>
          </div>
        </div>
        <button
          onClick={() => window.location.reload()}
          className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          title="刷新数据"
        >
          <RefreshCw className="text-evo-text-muted hover:text-evo-text-primary" size={20} />
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <StatCrystal icon={<Target size={24} />} label="总习惯数" value={habits.length} variant="primary" />
        <StatCrystal icon={<CheckCircle size={24} />} label="总打卡次数" value={totalCheckins} variant="cyan" />
        <StatCrystal icon={<BookOpen size={24} />} label="进化日志" value={journals.length} variant="accent" />
        <StatCrystal icon={<TrendingUp size={24} />} label="今日完成率" value={`${todayStats.rate}%`} variant="reward" />
        <StatCrystal icon={<Flame size={24} />} label="最高连续" value={`${maxStreak}天`} variant="primary" />
        <StatCrystal icon={<Star size={24} />} label="当前等级" value={`Lv.${levelInfo.level}`} variant="cyan" />
      </div>

      <EvolutionCard className="p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Zap className="text-evo-cyan-400" size={20} />
          <h3 className="font-semibold text-evo-text-primary">目标达成概览</h3>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-4 bg-white/5 rounded-xl">
            <div className="flex items-center justify-center mb-2">
              <Clock className="text-evo-primary-400" size={20} />
            </div>
            <div className="text-2xl font-bold text-evo-primary-400">{todayStats.rate}%</div>
            <div className="text-xs text-evo-text-muted">今日完成率</div>
          </div>
          <div className="text-center p-4 bg-white/5 rounded-xl">
            <div className="flex items-center justify-center mb-2">
              <Sun className="text-evo-cyan-400" size={20} />
            </div>
            <div className="text-2xl font-bold text-evo-cyan-400">
              {overallPeriodStats.weeklyGoalsAchieved}/{overallPeriodStats.weeklyGoalsTotal}
            </div>
            <div className="text-xs text-evo-text-muted">本周目标达成</div>
          </div>
          <div className="text-center p-4 bg-white/5 rounded-xl">
            <div className="flex items-center justify-center mb-2">
              <CalendarDays className="text-evo-accent-400" size={20} />
            </div>
            <div className="text-2xl font-bold text-evo-accent-400">
              {overallPeriodStats.monthlyGoalsAchieved}/{overallPeriodStats.monthlyGoalsTotal}
            </div>
            <div className="text-xs text-evo-text-muted">本月目标达成</div>
          </div>
        </div>
      </EvolutionCard>

      <EvolutionCard glowing className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${levelInfo.color} flex items-center justify-center shadow-lg`}>
              <span className="text-3xl font-bold text-white">Lv.{levelInfo.level}</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-evo-text-primary">{levelInfo.name}</h3>
              <p className="text-sm text-evo-text-muted">当前进化阶段</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-gradient-primary">{totalXP} XP</div>
            <div className="text-sm text-evo-text-muted">总经验值</div>
          </div>
        </div>

        <div className="mb-4">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-evo-text-secondary">等级进度</span>
            <span className="text-evo-text-primary font-medium">
              {xpToNextLevel > 0 ? `距离下一等级还需 ${xpToNextLevel} XP` : '已达到最高等级'}
            </span>
          </div>
          <EnergyProgress
            value={levelProgress.percentage}
            max={100}
            height="lg"
            showPercentage={false}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center space-x-3 p-3 bg-evo-primary-500/10 rounded-xl">
            <div className="w-10 h-10 rounded-xl bg-evo-primary-500/20 flex items-center justify-center">
              <CheckCircle className="text-evo-primary-400" size={20} />
            </div>
            <div>
              <div className="text-sm text-evo-text-muted">习惯打卡奖励</div>
              <div className="font-semibold text-evo-primary-400">+10 XP/次</div>
            </div>
          </div>
          <div className="flex items-center space-x-3 p-3 bg-evo-accent-500/10 rounded-xl">
            <div className="w-10 h-10 rounded-xl bg-evo-accent-500/20 flex items-center justify-center">
              <BookOpen className="text-evo-accent-400" size={20} />
            </div>
            <div>
              <div className="text-sm text-evo-text-muted">进化日志奖励</div>
              <div className="font-semibold text-evo-accent-400">+5 XP/篇</div>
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
              <div className={`text-xs mt-1 ${getRatingColor(day.rate)}`}>
                {day.rate}%
              </div>
            </div>
          ))}
        </div>
      </EvolutionCard>

      <EvolutionCard className="p-6">
        <div className="flex items-center space-x-2 mb-6">
          <Sparkles className="text-evo-accent-400" size={20} />
          <h3 className="font-semibold text-evo-text-primary">进化建议</h3>
        </div>

        <div className="flex items-start space-x-4 p-4 bg-evo-bg-600/50 rounded-xl">
          <div className="w-10 h-10 rounded-full bg-evo-cyan-500/20 flex items-center justify-center flex-shrink-0">
            <Lightbulb className="text-evo-cyan-400" size={20} />
          </div>
          <p className="text-evo-text-secondary leading-relaxed">
            {evolutionTip}
          </p>
        </div>
      </EvolutionCard>

      <EvolutionCard className="p-6">
        <div className="flex items-center space-x-2 mb-6">
          <Trophy className="text-evo-reward-400" size={20} />
          <h3 className="font-semibold text-evo-text-primary">习惯进化卡片</h3>
        </div>

        {habits.length === 0 ? (
          <div className="text-center py-8">
            <Star className="mx-auto mb-3 opacity-50" size={40} />
            <p className="text-evo-text-muted">还没有创建习惯</p>
            <p className="text-sm text-evo-text-muted mt-1">创建你的第一个习惯开始进化吧</p>
          </div>
        ) : (
          <div className="space-y-4">
            {habitStatsList.map((stats) => {
              const statusInfo = getStatusInfo(stats.status, stats.periodStats);
              return (
                <div key={stats.habit.id} className="p-4 bg-white/5 rounded-xl">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-evo-primary-500 to-evo-cyan-400 flex items-center justify-center">
                        <span className="text-lg">{stats.habit.icon}</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-evo-text-primary">{stats.habit.name}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={`px-2 py-0.5 rounded-full text-xs ${statusInfo.color}`}>
                            {statusInfo.label}
                          </span>
                          <span className="text-xs text-evo-text-muted">
                            {getTargetLabel(stats.periodStats.period, stats.periodStats.target)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div className="text-center">
                      <div className="flex items-center justify-center space-x-1">
                        <Flame className="text-evo-reward-400" size={16} />
                        <span className="text-lg font-bold text-evo-reward-400">{stats.streak}</span>
                      </div>
                      <div className="text-xs text-evo-text-muted">连续天数</div>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center space-x-1">
                        <CheckCircle className="text-evo-primary-400" size={16} />
                        <span className="text-lg font-bold text-evo-primary-400">{stats.totalCompletions}</span>
                      </div>
                      <div className="text-xs text-evo-text-muted">总完成次数</div>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center space-x-1">
                        <Target className="text-evo-cyan-400" size={16} />
                        <span className="text-lg font-bold text-evo-cyan-400">
                          {stats.periodStats.completed}/{stats.periodStats.target}
                        </span>
                      </div>
                      <div className="text-xs text-evo-text-muted">{getPeriodLabel(stats.periodStats.period)}进度</div>
                    </div>
                    <div className="text-center">
                      <div className={`text-lg font-bold ${stats.periodStats.isAchieved ? 'text-evo-reward-400' : 'text-evo-text-muted'}`}>
                        {stats.periodStats.isAchieved ? '已达成' : '进行中'}
                      </div>
                      <div className="text-xs text-evo-text-muted">周期状态</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <div className="flex items-center justify-between text-xs text-evo-text-muted mb-1">
                        <span>{getPeriodLabel(stats.periodStats.period)}完成率</span>
                        <span>{stats.periodStats.rate}%</span>
                      </div>
                      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            stats.periodStats.isAchieved ? 'bg-gradient-to-r from-evo-reward-400 to-evo-reward-500' : 'bg-gradient-primary'
                          }`}
                          style={{ width: `${stats.periodStats.rate}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between text-xs text-evo-text-muted mb-1">
                        <span>累计完成进度</span>
                        <span>{stats.totalCompletions}/{stats.habit.targetDays}天</span>
                      </div>
                      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-primary transition-all duration-500"
                          style={{ width: `${Math.round((stats.totalCompletions / stats.habit.targetDays) * 100)}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between">
                    <div className="flex items-center space-x-1 text-sm text-evo-text-secondary">
                      <Clock size={14} />
                      <span>最近完成: {formatDateDisplay(stats.lastCompleted)}</span>
                    </div>
                    {stats.isCompletedToday && (
                      <span className="flex items-center space-x-1 px-3 py-1 bg-evo-primary-500/20 rounded-full text-sm text-evo-primary-400">
                        <Check size={14} />
                        <span>今日已完成</span>
                      </span>
                    )}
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
          {LEVELS.map((item) => (
            <div
              key={item.level}
              className={`p-3 rounded-xl text-center transition-all ${
                item.level === levelInfo.level
                  ? 'bg-evo-bg-600/80 border border-evo-primary-500/30 scale-105'
                  : 'bg-white/5'
              }`}
            >
              <div className={`inline-flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br ${item.color} text-white text-sm font-bold mb-2`}>
                {item.level}
              </div>
              <div className="font-medium text-evo-text-primary text-sm">{item.name}</div>
              <div className="text-xs text-evo-text-muted">
                {item.maxXP === Infinity ? `${item.minXP}+ XP` : `${item.minXP}-${item.maxXP} XP`}
              </div>
            </div>
          ))}
        </div>
      </EvolutionCard>
    </div>
  );
};
