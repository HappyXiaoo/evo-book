import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Circle, Zap, Flame, Star, Trophy, Sparkles, Clock, MapPin, Plus, Target } from 'lucide-react';
import type { Habit } from '../types';
import { isHabitCompleted, completeHabit, getTodayString, getStreakCount, getWeeklyCompletion, getMonthlyCompletion } from '../utils/storage';
import { EvolutionCard, EnergyProgress, StatCrystal, EmptyState, GlowButton } from '../components';

interface TodayPageProps {
  habits: Habit[];
  onRefresh: () => void;
  onNavigate: (page: string) => void;
}

interface SuccessFeedback {
  habitName: string;
  xp: number;
  streak: number;
}

interface FloatingXp {
  id: number;
  xp: number;
  x: number;
  y: number;
}

export const TodayPage = ({ habits, onRefresh, onNavigate }: TodayPageProps) => {
  const today = getTodayString();
  const todayDate = new Date();
  const formattedDate = todayDate.toLocaleDateString('zh-CN', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric',
    weekday: 'long'
  });
  
  const completedCount = habits.filter(h => isHabitCompleted(h.id, today)).length;
  const totalCount = habits.length;
  const progress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const [successFeedback, setSuccessFeedback] = useState<SuccessFeedback | null>(null);
  const [floatingXps, setFloatingXps] = useState<FloatingXp[]>([]);
  const cardRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const isAllCompleted = completedCount === totalCount && totalCount > 0;

  const getTotalXp = () => completedCount * 10;

  const handleComplete = (habit: Habit) => {
    const wasCompleted = isHabitCompleted(habit.id, today);
    if (wasCompleted) return;

    const success = completeHabit(habit.id, today);
    if (!success) return;

    const streak = getStreakCount(habit.id);
    const bonusXp = streak >= 7 ? 20 : streak >= 3 ? 15 : 10;
    
    const cardElement = cardRefs.current.get(habit.id);
    if (cardElement) {
      const rect = cardElement.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      
      const newId = Date.now();
      setFloatingXps(prev => [...prev, { id: newId, xp: bonusXp, x, y }]);
      
      setTimeout(() => {
        setFloatingXps(prev => prev.filter(item => item.id !== newId));
      }, 1500);
    }
    
    setSuccessFeedback({ habitName: habit.name, xp: bonusXp, streak });
    setTimeout(() => setSuccessFeedback(null), 2000);
    
    onRefresh();
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <motion.div
          className="inline-flex items-center space-x-2 px-4 py-2 bg-evo-accent-500/10 rounded-full mb-4"
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <Sparkles className="text-evo-accent-400" size={16} />
          <span className="text-sm text-evo-accent-400">欢迎回来，今天继续进化</span>
        </motion.div>
        
        <h1 className="text-3xl font-bold text-evo-text-primary mb-2">今日进化能量</h1>
        <p className="text-evo-text-secondary mb-6">{formattedDate}</p>
        
        <motion.div
          className="inline-flex flex-col items-center md:flex-row md:space-x-4"
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ repeat: Infinity, duration: 3 }}
        >
          <div className={`w-28 h-28 md:w-24 md:h-24 rounded-full flex items-center justify-center ${
            progress === 100 
              ? 'bg-gradient-reward shadow-glow-reward' 
              : 'bg-gradient-primary shadow-glow-primary'
          }`}>
            <span className={`text-4xl md:text-3xl font-bold ${progress === 100 ? 'text-gray-900' : 'text-white'}`}>
              {progress}%
            </span>
          </div>
          <div className="mt-4 md:mt-0 text-center md:text-left">
            <div className="text-sm text-evo-text-secondary">当前能量</div>
            <div className="text-3xl md:text-2xl font-semibold text-gradient-primary">{getTotalXp()} XP</div>
            <div className="text-xs md:text-sm text-evo-text-muted mt-1">{completedCount}/{totalCount} 已完成</div>
          </div>
        </motion.div>
        
        {isAllCompleted && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-6 inline-flex items-center space-x-2 px-4 py-2 bg-evo-reward-500/10 rounded-full"
          >
            <Star className="text-evo-reward-400" size={18} />
            <span className="text-sm text-evo-reward-400 font-medium">今日已进化</span>
          </motion.div>
        )}
      </motion.div>

      {totalCount > 0 && (
        <div className="grid grid-cols-3 gap-4">
          <StatCrystal
            icon={<Circle size={24} />}
            label="完成进度"
            value={`${completedCount}/${totalCount}`}
            variant="primary"
          />
          <StatCrystal
            icon={<Sparkles size={24} />}
            label="完成率"
            value={`${progress}%`}
            variant="cyan"
          />
          <StatCrystal
            icon={<Flame size={24} />}
            label="连续天数"
            value={Math.max(0, ...habits.map(h => getStreakCount(h.id)))}
            variant="accent"
          />
        </div>
      )}

      {totalCount > 0 && (
        <EnergyProgress
          value={completedCount}
          max={totalCount}
          label="今日进化能量条"
          height="lg"
        />
      )}

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Zap className="text-evo-primary-400" size={24} />
          <h3 className="text-lg font-semibold text-evo-text-primary">进化任务</h3>
        </div>
        <span className="text-sm text-evo-text-muted">{completedCount}/{totalCount} 已完成</span>
      </div>

      {habits.length === 0 ? (
        <EvolutionCard>
          <EmptyState
            title="还没有进化任务"
            description="创建你的第一个习惯，开始你的进化之旅吧"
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
        <div className="space-y-4">
          {habits.map((habit) => {
            const isCompleted = isHabitCompleted(habit.id, today);
            const streak = getStreakCount(habit.id);
            const completionProgress = Math.round((habit.completedDays.length / habit.targetDays) * 100);
            
            const target = habit.target || { period: 'daily' as const, count: 1 };
            const weeklyCompleted = getWeeklyCompletion(habit.id);
            const monthlyCompleted = getMonthlyCompletion(habit.id);
            
            const getTargetLabel = () => {
              switch (target.period) {
                case 'daily':
                  return `每日 ${target.count} 次`;
                case 'weekly':
                  return `每周 ${target.count} 次`;
                case 'monthly':
                  return `每月 ${target.count} 次`;
                default:
                  return `每日 ${target.count} 次`;
              }
            };
            
            const getPeriodProgress = () => {
              switch (target.period) {
                case 'daily':
                  return isCompleted ? '今日已完成' : '今日待完成';
                case 'weekly':
                  return `${weeklyCompleted}/${target.count}`;
                case 'monthly':
                  return `${monthlyCompleted}/${target.count}`;
                default:
                  return isCompleted ? '今日已完成' : '今日待完成';
              }
            };
            
            const getStatusLabel = () => {
              if (isCompleted && target.period === 'daily') {
                return { label: '今日已进化', color: 'text-evo-primary-400', bg: 'bg-evo-primary-500/20' };
              }
              
              if (!isCompleted && target.period === 'daily') {
                return { label: '今日待完成', color: 'text-evo-text-secondary', bg: 'bg-white/10' };
              }
              
              if (target.period === 'weekly' && weeklyCompleted >= target.count) {
                return { label: '本周目标已达成', color: 'text-evo-reward-400', bg: 'bg-evo-reward-500/20' };
              }
              
              if (target.period === 'monthly' && monthlyCompleted >= target.count) {
                return { label: '本月目标已达成', color: 'text-evo-reward-400', bg: 'bg-evo-reward-500/20' };
              }
              
              if (streak === 0 && habit.completedDays.length > 0) {
                return { label: '节奏恢复中', color: 'text-evo-accent-400', bg: 'bg-evo-accent-500/20' };
              }
              
              return { label: '进行中', color: 'text-evo-cyan-400', bg: 'bg-evo-cyan-500/20' };
            };
            
            const status = getStatusLabel();
            
            return (
              <div
                key={habit.id}
                ref={(el) => {
                  if (el) cardRefs.current.set(habit.id, el);
                }}
              >
                <EvolutionCard className={`${isCompleted ? 'border-evo-primary-500/20' : ''}`}>
                  <div className="flex flex-col space-y-4">
                    <div className="flex items-start space-x-4">
                      <div
                        className={`w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center transition-all duration-300 ${
                          isCompleted
                            ? 'bg-gradient-primary shadow-glow-primary'
                            : 'bg-white/5'
                        }`}
                      >
                        {isCompleted ? (
                          <CheckCircle2 className="text-white md:hidden" size={24} />
                        ) : (
                          <Circle className="text-evo-text-muted md:hidden" size={24} />
                        )}
                        {isCompleted ? (
                          <CheckCircle2 className="text-white hidden md:block" size={28} />
                        ) : (
                          <Circle className="text-evo-text-muted hidden md:block" size={28} />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2 flex-wrap">
                          <h4 className={`font-semibold text-base ${isCompleted ? 'text-evo-text-muted line-through' : 'text-evo-text-primary'}`}>
                            {habit.name}
                          </h4>
                          {streak >= 3 && (
                            <span className="flex items-center space-x-1 px-2 py-0.5 bg-evo-accent-500/20 rounded-full text-xs text-evo-accent-400">
                              <Flame size={12} />
                              <span>{streak}天连续</span>
                            </span>
                          )}
                        </div>
                        
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className={`px-2 py-0.5 rounded-full ${status.bg} ${status.color}`}>
                            {status.label}
                          </span>
                          <span className="flex items-center space-x-1 text-evo-text-muted">
                            <Target size={12} />
                            <span>{getTargetLabel()}</span>
                          </span>
                        </div>
                        
                        <div className="hidden md:flex flex-wrap items-center gap-3 text-sm mt-2">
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

                        <div className="flex items-center space-x-2 text-xs mt-2 md:hidden">
                          {habit.executionTime && (
                            <span className="text-evo-text-secondary">{habit.executionTime}</span>
                          )}
                          {habit.location && (
                            <span className="text-evo-text-muted">· {habit.location}</span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                      <div className="flex-1">
                        <div className="flex items-center justify-between text-xs text-evo-text-muted mb-1">
                          <span>进化进度</span>
                          <span>{habit.completedDays.length}/{habit.targetDays}天</span>
                        </div>
                        <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full rounded-full"
                            style={{ backgroundColor: habit.color }}
                            initial={{ width: 0 }}
                            animate={{ width: `${completionProgress}%` }}
                            transition={{ duration: 0.7, ease: 'easeOut' }}
                          />
                        </div>
                        
                        {target.period !== 'daily' && (
                          <div className="mt-2 flex items-center justify-between text-xs">
                            <span className="text-evo-text-muted">
                              {target.period === 'weekly' ? '本周进度' : '本月进度'}
                            </span>
                            <span className="text-evo-cyan-400 font-medium">
                              {getPeriodProgress()}
                            </span>
                          </div>
                        )}
                      </div>
                      
                      <GlowButton
                        size="md"
                        variant={isCompleted ? 'ghost' : 'primary'}
                        disabled={isCompleted}
                        onClick={() => handleComplete(habit)}
                        className={`${isCompleted ? 'text-evo-text-muted cursor-default bg-white/5' : 'w-full md:w-auto'}`}
                      >
                        {isCompleted ? (
                          <>
                            <CheckCircle2 size={20} />
                            <span>今日已进化</span>
                          </>
                        ) : (
                          <>
                            <Zap size={20} />
                            <span>完成今日进化</span>
                          </>
                        )}
                      </GlowButton>
                    </div>
                  </div>
                </EvolutionCard>
              </div>
            );
          })}
        </div>
      )}

      {!isAllCompleted && totalCount > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <p className="text-sm text-evo-text-secondary mb-4">完成所有任务，获得额外奖励</p>
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-evo-reward-500/10 rounded-full">
            <Star className="text-evo-reward-400" size={16} />
            <span className="text-sm text-evo-reward-400">全部完成 +30 XP</span>
          </div>
        </motion.div>
      )}

      <AnimatePresence>
        {floatingXps.map((item) => (
          <motion.div
            key={item.id}
            className="fixed pointer-events-none z-50 flex items-center space-x-1 px-3 py-1.5 bg-evo-primary-500/90 rounded-full shadow-glow-primary"
            initial={{ 
              x: item.x - 50, 
              y: item.y - 20, 
              scale: 0.5, 
              opacity: 1 
            }}
            animate={{ 
              x: item.x - 50, 
              y: item.y - 150, 
              scale: 1.2, 
              opacity: 0 
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          >
            <Star className="text-yellow-300" size={16} />
            <span className="text-white font-bold">+{item.xp} XP</span>
          </motion.div>
        ))}
      </AnimatePresence>

      <AnimatePresence>
        {successFeedback && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center z-50 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="rounded-2xl p-8 text-center max-w-sm mx-4 bg-evo-bg-700/95 backdrop-blur-xl border border-evo-primary-500/15 shadow-[0_4px_24px_rgba(0,0,0,0.3),0_0_30px_rgba(52,211,153,0.1)]"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', damping: 17 }}
            >
              <motion.div
                className="w-20 h-20 rounded-full bg-gradient-primary flex items-center justify-center mx-auto mb-4 shadow-glow-primary"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: 2, duration: 0.5 }}
              >
                <Trophy className="text-white" size={40} />
              </motion.div>
              <h3 className="text-xl font-bold text-gradient-primary mb-2">进化成功!</h3>
              <p className="text-evo-text-secondary mb-4">{successFeedback.habitName}</p>
              <div className="flex items-center justify-center space-x-6">
                <motion.div
                  className="text-center"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="text-2xl font-bold text-evo-primary-400">+{successFeedback.xp}</div>
                  <div className="text-xs text-evo-text-muted">经验值</div>
                </motion.div>
                {successFeedback.streak >= 3 && (
                  <>
                    <div className="w-px h-10 bg-white/20" />
                    <motion.div
                      className="text-center"
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      <div className="text-2xl font-bold text-evo-accent-400">{successFeedback.streak}天</div>
                      <div className="text-xs text-evo-text-muted">连续进化</div>
                    </motion.div>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
