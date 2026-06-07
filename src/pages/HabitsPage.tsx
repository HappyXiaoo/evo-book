import { Target, Calendar, Trash2, Flame, Clock, MapPin, Zap, ArrowRight, Sparkles, Plus } from 'lucide-react';
import type { Habit } from '../types';
import { deleteHabit, isHabitCompleted, getTodayString, getStreakCount } from '../utils/storage';
import { EvolutionCard, LevelBadge, EnergyProgress, EmptyState, GlowButton } from '../components';

interface HabitsPageProps {
  habits: Habit[];
  onRefresh: () => void;
  onNavigate: (page: string) => void;
  onViewDetail: (habit: Habit) => void;
}

export const HabitsPage = ({ habits, onRefresh, onNavigate, onViewDetail }: HabitsPageProps) => {
  const today = getTodayString();

  const handleDelete = (habitId: string) => {
    if (confirm('确定要删除这个进化卡片吗？此操作无法撤销。')) {
      deleteHabit(habitId);
      onRefresh();
    }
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
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-evo-primary-500 to-evo-accent-500 flex items-center justify-center">
            <Target className="text-white" size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-evo-text-primary">进化卡片</h2>
            <p className="text-sm text-evo-text-muted">培养习惯，升级自我</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <span className="text-evo-text-muted">共 {habits.length} 张卡片</span>
          <GlowButton size="sm" onClick={() => onNavigate('create')}>
            <Plus size={18} />
            <span>新习惯</span>
          </GlowButton>
        </div>
      </div>

      {habits.length === 0 ? (
        <EvolutionCard className="p-8">
          <EmptyState
            icon={<Sparkles className="text-evo-accent-400" size={40} />}
            title="还没有进化卡片"
            description="创建你的第一张习惯卡片，开启你的进化之旅吧！每一个好习惯都是通往更好自我的阶梯。"
            action={
              <div className="flex flex-col space-y-3">
                <GlowButton onClick={() => onNavigate('create')} className="w-full">
                  <Sparkles size={20} />
                  <span>使用模板创建习惯</span>
                </GlowButton>
                <GlowButton variant="ghost" onClick={() => onNavigate('create')} className="w-full">
                  <Plus size={20} />
                  <span>手动创建习惯</span>
                </GlowButton>
              </div>
            }
          />
        </EvolutionCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {habits.map((habit) => {
            const streak = getStreakCount(habit.id);
            const isCompletedToday = isHabitCompleted(habit.id, today);
            const { level, name: levelName } = getLevel(habit.completedDays.length);

            return (
              <EvolutionCard
                key={habit.id}
                className="relative overflow-hidden group cursor-pointer"
                onClick={() => onViewDetail(habit)}
              >
                <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${levelColors[level - 1]} opacity-10 rounded-bl-full`} />
                
                <div className="relative">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${levelColors[level - 1]} flex items-center justify-center`}>
                        <span className="text-xl">{habit.icon}</span>
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <h3 className="font-semibold text-evo-text-primary">{habit.name}</h3>
                          <LevelBadge level={level} name={levelName} size="sm" />
                        </div>
                        <p className="text-sm text-evo-text-secondary line-clamp-1">{habit.description}</p>
                      </div>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(habit.id);
                      }}
                      className="p-2 text-evo-text-muted hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>

                  <div className="space-y-2">
                    {habit.why && (
                      <div className="flex items-start space-x-2 text-sm">
                        <Zap className="text-evo-primary-400 mt-0.5" size={14} />
                        <span className="text-evo-text-secondary">
                          <span className="text-evo-text-muted">理由：</span>
                          {habit.why}
                        </span>
                      </div>
                    )}

                    <div className="flex items-center space-x-4 text-sm">
                      {habit.executionTime && (
                        <div className="flex items-center space-x-1 text-evo-text-secondary">
                          <Clock size={14} />
                          <span>{habit.executionTime}</span>
                        </div>
                      )}
                      {habit.location && (
                        <div className="flex items-center space-x-1 text-evo-text-secondary">
                          <MapPin size={14} />
                          <span>{habit.location}</span>
                        </div>
                      )}
                    </div>

                    {habit.twoMinuteVersion && (
                      <div className="flex items-start space-x-2 text-sm">
                        <Sparkles className="text-evo-cyan-400 mt-0.5" size={14} />
                        <span className="text-evo-text-secondary">
                          <span className="text-evo-text-muted">两分钟版本：</span>
                          {habit.twoMinuteVersion}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 pt-4 border-t border-white/5">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-1 text-evo-text-muted">
                        <Flame size={14} />
                        <span className="text-sm">连续天数</span>
                      </div>
                      <span className={`font-medium ${streak >= 7 ? 'text-evo-accent-400' : streak >= 3 ? 'text-evo-cyan-400' : 'text-evo-text-primary'}`}>
                        {streak} 天
                      </span>
                    </div>

                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-1 text-evo-text-muted">
                        <Calendar size={14} />
                        <span className="text-sm">总完成次数</span>
                      </div>
                      <span className="font-medium text-evo-text-primary">
                        {habit.completedDays.length} 次
                      </span>
                    </div>

                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-1 text-evo-text-muted">
                        <Zap size={14} />
                        <span className="text-sm">今日状态</span>
                      </div>
                      <span className={`font-medium ${isCompletedToday ? 'text-evo-primary-400' : 'text-evo-text-muted'}`}>
                        {isCompletedToday ? '已完成' : '待完成'}
                      </span>
                    </div>

                    <EnergyProgress
                      value={habit.completedDays.length}
                      max={habit.targetDays}
                      label="成长进度"
                      height="sm"
                    />
                  </div>

                  <div className="mt-4 flex items-center justify-center text-evo-text-muted text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    <span>点击查看详情</span>
                    <ArrowRight size={14} />
                  </div>

                  {streak >= 7 && (
                    <div className="mt-4 p-3 bg-evo-accent-500/10 rounded-xl border border-evo-accent-500/20">
                      <div className="flex items-center space-x-2">
                        <Flame className="text-evo-accent-400" size={16} />
                        <span className="text-sm text-evo-accent-400 font-medium">
                          🔥 连续7天！传说级养成中...
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </EvolutionCard>
            );
          })}
        </div>
      )}
    </div>
  );
};
