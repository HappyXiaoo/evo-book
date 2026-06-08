import { ArrowLeft, Zap, Clock, MapPin, Sparkles, Flame, Star, Heart, Shield, RefreshCw, AlertTriangle, Calendar, BookOpen, Target, Edit3 } from 'lucide-react';
import type { Habit } from '../types';
import { getStreakCount, getTotalCompletions } from '../utils/storage';
import { EvolutionCard, LevelBadge, EnergyProgress, EmptyState } from '../components';

interface HabitDetailPageProps {
  habit: Habit | null;
  onBack: () => void;
  onEdit: (habit: Habit) => void;
}

export const HabitDetailPage = ({ habit, onBack, onEdit }: HabitDetailPageProps) => {
  if (!habit) {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <button
            onClick={onBack}
            className="p-2 bg-white/5 hover:bg-white/10 rounded-xl transition-all"
          >
            <ArrowLeft className="text-evo-text-secondary" size={20} />
          </button>
          <div>
            <h1 className="text-xl font-bold text-evo-text-primary">习惯详情</h1>
            <p className="text-sm text-evo-text-muted">查看完整的习惯信息</p>
          </div>
        </div>
        <EvolutionCard>
          <EmptyState
            title="习惯不存在"
            description="该习惯可能已被删除，请返回习惯列表查看"
          />
        </EvolutionCard>
      </div>
    );
  }

  const streak = getStreakCount(habit.id);
  const totalCompletions = getTotalCompletions(habit.id);
  const progress = Math.round((habit.completedDays.length / habit.targetDays) * 100);

  const getLevel = (completedDays: number): { level: number; name: string } => {
    if (completedDays >= 100) return { level: 5, name: '传说' };
    if (completedDays >= 60) return { level: 4, name: '史诗' };
    if (completedDays >= 30) return { level: 3, name: '稀有' };
    if (completedDays >= 14) return { level: 2, name: '优秀' };
    return { level: 1, name: '普通' };
  };

  const { level, name: levelName } = getLevel(habit.completedDays.length);

  const levelColors = [
    'from-gray-400 to-gray-500',
    'from-green-400 to-green-600',
    'from-blue-400 to-blue-600',
    'from-purple-400 to-purple-600',
    'from-amber-400 to-amber-600',
  ];

  const recentCheckins = [...habit.completedDays]
    .sort((a, b) => b.localeCompare(a))
    .slice(0, 7);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    if (dateStr === today.toISOString().split('T')[0]) return '今天';
    if (dateStr === yesterday.toISOString().split('T')[0]) return '昨天';
    
    return date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' });
  };

  const SectionHeader = ({ icon: Icon, title, subtitle }: { 
    icon: typeof Zap; 
    title: string; 
    subtitle?: string;
  }) => (
    <div className="flex items-center space-x-3 mb-4">
      <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
        <Icon className="text-evo-cyan-400" size={20} />
      </div>
      <div>
        <h3 className="font-semibold text-evo-text-primary">{title}</h3>
        {subtitle && <p className="text-sm text-evo-text-muted">{subtitle}</p>}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <button
          onClick={onBack}
          className="p-2 bg-white/5 hover:bg-white/10 rounded-xl transition-all"
        >
          <ArrowLeft className="text-evo-text-secondary" size={20} />
        </button>
        <div>
          <h1 className="text-xl font-bold text-evo-text-primary">进化书档案</h1>
          <p className="text-sm text-evo-text-muted">查看完整的习惯信息</p>
        </div>
      </div>

      <EvolutionCard glowing className="p-6">
        <div className="flex items-start space-x-4">
          <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${levelColors[level - 1]} flex items-center justify-center shadow-lg`}>
            <span className="text-3xl">{habit.icon}</span>
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <h2 className="text-2xl font-bold text-evo-text-primary">{habit.name}</h2>
                <LevelBadge level={level} name={levelName} />
              </div>
              <button
                onClick={() => onEdit(habit)}
                className="p-2 bg-white/5 hover:bg-white/10 rounded-xl transition-all group"
                title="编辑习惯"
              >
                <Edit3 className="text-evo-text-secondary group-hover:text-evo-cyan-400 transition-colors" size={20} />
              </button>
            </div>
            <p className="text-evo-text-secondary">{habit.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="text-center p-4 bg-white/5 rounded-xl">
            <div className="flex items-center justify-center mb-2">
              <Flame className="text-evo-accent-400" size={20} />
            </div>
            <div className="text-2xl font-bold text-evo-accent-400">{streak}</div>
            <div className="text-xs text-evo-text-muted">连续天数</div>
          </div>
          <div className="text-center p-4 bg-white/5 rounded-xl">
            <div className="flex items-center justify-center mb-2">
              <Star className="text-evo-cyan-400" size={20} />
            </div>
            <div className="text-2xl font-bold text-evo-cyan-400">{totalCompletions}</div>
            <div className="text-xs text-evo-text-muted">总完成次数</div>
          </div>
          <div className="text-center p-4 bg-white/5 rounded-xl">
            <div className="flex items-center justify-center mb-2">
              <Zap className="text-evo-primary-400" size={20} />
            </div>
            <div className="text-2xl font-bold text-evo-primary-400">{progress}%</div>
            <div className="text-xs text-evo-text-muted">完成进度</div>
          </div>
        </div>

        <EnergyProgress
          value={habit.completedDays.length}
          max={habit.targetDays}
          label="成长进度条"
          height="lg"
          className="mt-6"
        />
      </EvolutionCard>

      <EvolutionCard className="p-6">
        <SectionHeader icon={Target} title="基本信息" subtitle="习惯的核心属性" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {habit.why && (
            <div className="p-4 bg-white/5 rounded-xl">
              <div className="flex items-center space-x-2 mb-2">
                <Heart className="text-evo-primary-400" size={16} />
                <span className="text-sm text-evo-text-muted">养成理由</span>
              </div>
              <p className="text-evo-text-secondary">{habit.why}</p>
            </div>
          )}
          {habit.executionTime && (
            <div className="p-4 bg-white/5 rounded-xl">
              <div className="flex items-center space-x-2 mb-2">
                <Clock className="text-evo-cyan-400" size={16} />
                <span className="text-sm text-evo-text-muted">执行时间</span>
              </div>
              <p className="text-evo-text-secondary">{habit.executionTime}</p>
            </div>
          )}
          {habit.location && (
            <div className="p-4 bg-white/5 rounded-xl">
              <div className="flex items-center space-x-2 mb-2">
                <MapPin className="text-evo-accent-400" size={16} />
                <span className="text-sm text-evo-text-muted">执行地点</span>
              </div>
              <p className="text-evo-text-secondary">{habit.location}</p>
            </div>
          )}
          {recentCheckins.length > 0 && (
            <div className="p-4 bg-white/5 rounded-xl">
              <div className="flex items-center space-x-2 mb-2">
                <Calendar className="text-evo-reward-400" size={16} />
                <span className="text-sm text-evo-text-muted">最近打卡</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {recentCheckins.map((date, index) => (
                  <span
                    key={date}
                    className={`px-3 py-1 rounded-full text-xs ${
                      index === 0 
                        ? 'bg-evo-primary-500/20 text-evo-primary-400' 
                        : 'bg-white/10 text-evo-text-secondary'
                    }`}
                  >
                    {formatDate(date)}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </EvolutionCard>

      <EvolutionCard className="p-6">
        <SectionHeader icon={BookOpen} title="第一定律：让它显而易见" subtitle="通过环境设计，让习惯自动发生" />
        <div className="space-y-3">
          {habit.existingHabits && (
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-lg bg-evo-primary-500/20 flex items-center justify-center flex-shrink-0">
                <Star className="text-evo-primary-400" size={16} />
              </div>
              <div>
                <div className="text-sm text-evo-text-muted mb-1">当前已有习惯</div>
                <div className="text-evo-text-secondary">{habit.existingHabits}</div>
              </div>
            </div>
          )}
          {habit.habitStacking && (
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-lg bg-evo-reward-400/20 flex items-center justify-center flex-shrink-0">
                <Sparkles className="text-evo-reward-400" size={16} />
              </div>
              <div>
                <div className="text-sm text-evo-text-muted mb-1">习惯叠加句式</div>
                <div className="text-evo-text-secondary">{habit.habitStacking}</div>
              </div>
            </div>
          )}
          {habit.environmentCue && (
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-lg bg-green-400/20 flex items-center justify-center flex-shrink-0">
                <Zap className="text-green-400" size={16} />
              </div>
              <div>
                <div className="text-sm text-evo-text-muted mb-1">环境提示</div>
                <div className="text-evo-text-secondary">{habit.environmentCue}</div>
              </div>
            </div>
          )}
        </div>
      </EvolutionCard>

      <EvolutionCard className="p-6">
        <SectionHeader icon={Heart} title="第二定律：让它有吸引力" subtitle="让习惯变得令人向往" />
        <div className="space-y-3">
          {habit.temptationBinding && (
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-lg bg-evo-accent-400/20 flex items-center justify-center flex-shrink-0">
                <Sparkles className="text-evo-accent-400" size={16} />
              </div>
              <div>
                <div className="text-sm text-evo-text-muted mb-1">诱惑绑定</div>
                <div className="text-evo-text-secondary">{habit.temptationBinding}</div>
              </div>
            </div>
          )}
          {habit.relatedGroup && (
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-lg bg-evo-primary-500/20 flex items-center justify-center flex-shrink-0">
                <Star className="text-evo-primary-400" size={16} />
              </div>
              <div>
                <div className="text-sm text-evo-text-muted mb-1">相关群体</div>
                <div className="text-evo-text-secondary">{habit.relatedGroup}</div>
              </div>
            </div>
          )}
          {habit.motivationRitual && (
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-lg bg-evo-cyan-400/20 flex items-center justify-center flex-shrink-0">
                <Zap className="text-evo-cyan-400" size={16} />
              </div>
              <div>
                <div className="text-sm text-evo-text-muted mb-1">开始前激励仪式</div>
                <div className="text-evo-text-secondary">{habit.motivationRitual}</div>
              </div>
            </div>
          )}
        </div>
      </EvolutionCard>

      <EvolutionCard className="p-6">
        <SectionHeader icon={Shield} title="第三定律：让它简便易行" subtitle="降低行动门槛，让习惯轻松开始" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {habit.twoMinuteVersion && (
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-lg bg-evo-cyan-400/20 flex items-center justify-center flex-shrink-0">
                <Clock className="text-evo-cyan-400" size={16} />
              </div>
              <div>
                <div className="text-sm text-evo-text-muted mb-1">两分钟版本</div>
                <div className="text-evo-text-secondary">{habit.twoMinuteVersion}</div>
              </div>
            </div>
          )}
          {habit.environmentPrep && (
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-lg bg-evo-primary-500/20 flex items-center justify-center flex-shrink-0">
                <Sparkles className="text-evo-primary-400" size={16} />
              </div>
              <div>
                <div className="text-sm text-evo-text-muted mb-1">环境准备</div>
                <div className="text-evo-text-secondary">{habit.environmentPrep}</div>
              </div>
            </div>
          )}
          {habit.maxResistance && (
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-lg bg-red-400/20 flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="text-red-400" size={16} />
              </div>
              <div>
                <div className="text-sm text-evo-text-muted mb-1">最大阻力</div>
                <div className="text-evo-text-secondary">{habit.maxResistance}</div>
              </div>
            </div>
          )}
          {habit.reduceResistance && (
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-lg bg-green-400/20 flex items-center justify-center flex-shrink-0">
                <Zap className="text-green-400" size={16} />
              </div>
              <div>
                <div className="text-sm text-evo-text-muted mb-1">降低阻力的方法</div>
                <div className="text-evo-text-secondary">{habit.reduceResistance}</div>
              </div>
            </div>
          )}
          {habit.decisiveMoment && (
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-lg bg-evo-reward-400/20 flex items-center justify-center flex-shrink-0">
                <Star className="text-evo-reward-400" size={16} />
              </div>
              <div>
                <div className="text-sm text-evo-text-muted mb-1">决定性时刻</div>
                <div className="text-evo-text-secondary">{habit.decisiveMoment}</div>
              </div>
            </div>
          )}
          {habit.automationTools && (
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-lg bg-evo-accent-400/20 flex items-center justify-center flex-shrink-0">
                <Sparkles className="text-evo-accent-400" size={16} />
              </div>
              <div>
                <div className="text-sm text-evo-text-muted mb-1">自动化工具</div>
                <div className="text-evo-text-secondary">{habit.automationTools}</div>
              </div>
            </div>
          )}
        </div>
      </EvolutionCard>

      <EvolutionCard className="p-6">
        <SectionHeader icon={RefreshCw} title="第四定律：让它令人愉悦" subtitle="建立即时反馈，让习惯持续下去" />
        <div className="space-y-3">
          {habit.immediateReward && (
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-lg bg-evo-reward-400/20 flex items-center justify-center flex-shrink-0">
                <Star className="text-evo-reward-400" size={16} />
              </div>
              <div>
                <div className="text-sm text-evo-text-muted mb-1">即时奖励</div>
                <div className="text-evo-text-secondary">{habit.immediateReward}</div>
              </div>
            </div>
          )}
          {habit.trackingMethod && (
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-lg bg-evo-cyan-400/20 flex items-center justify-center flex-shrink-0">
                <Sparkles className="text-evo-cyan-400" size={16} />
              </div>
              <div>
                <div className="text-sm text-evo-text-muted mb-1">追踪方式</div>
                <div className="text-evo-text-secondary">{habit.trackingMethod}</div>
              </div>
            </div>
          )}
          {habit.recoveryPlan && (
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-lg bg-green-400/20 flex items-center justify-center flex-shrink-0">
                <RefreshCw className="text-green-400" size={16} />
              </div>
              <div>
                <div className="text-sm text-evo-text-muted mb-1">中断后的补救方案</div>
                <div className="text-evo-text-secondary">{habit.recoveryPlan}</div>
              </div>
            </div>
          )}
          {habit.avoidMissingTwice && (
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-lg bg-evo-primary-500/20 flex items-center justify-center flex-shrink-0">
                <Shield className="text-evo-primary-400" size={16} />
              </div>
              <div>
                <div className="text-sm text-evo-text-muted mb-1">避免连续错过两次的计划</div>
                <div className="text-evo-text-secondary">{habit.avoidMissingTwice}</div>
              </div>
            </div>
          )}
        </div>
      </EvolutionCard>

      <div className="text-center py-4">
        <p className="text-sm text-evo-text-muted">
          📅 创建于 {new Date(habit.createdAt).toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>
    </div>
  );
};
