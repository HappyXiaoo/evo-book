import { useState } from 'react';
import { ArrowLeft, Save, Eye, Heart, ZapOff, Smile } from 'lucide-react';
import { updateHabit } from '../utils/storage';
import type { Habit, HabitTarget } from '../types';
import { EvolutionCard, GlowButton } from '../components';

interface EditHabitPageProps {
  habit: Habit;
  onSaved: () => void;
  onCancel: () => void;
}

const availableIcons = ['🌱', '💪', '📚', '🏃', '💧', '🍎', '💤', '✍️', '🎯', '🌟'];
const availableColors = ['#34d399', '#22d3ee', '#a78bfa', '#f59e0b', '#ef4444', '#ec4899'];

const SectionTitle = ({ icon: Icon, title, subtitle }: { icon: React.ElementType; title: string; subtitle: string }) => (
  <div className="flex items-start space-x-3 mb-4">
    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
      <Icon className="text-evo-cyan-400" size={20} />
    </div>
    <div>
      <h3 className="font-semibold text-evo-text-primary">{title}</h3>
      <p className="text-sm text-evo-text-muted">{subtitle}</p>
    </div>
  </div>
);

const FormField = ({ label, placeholder, value, onChange, type = 'textarea' }: { 
  label: string; 
  placeholder: string; 
  value: string; 
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => void;
  type?: 'textarea' | 'text';
}) => (
  <div className="mb-3">
    <label className="block text-sm font-medium text-evo-text-secondary mb-1.5">{label}</label>
    {type === 'textarea' ? (
      <textarea
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={2}
        className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-evo-text-primary placeholder-evo-text-muted focus:ring-2 focus:ring-evo-primary-400 focus:border-transparent outline-none transition-all resize-none text-sm"
      />
    ) : (
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-evo-text-primary placeholder-evo-text-muted focus:ring-2 focus:ring-evo-primary-400 focus:border-transparent outline-none transition-all text-sm"
      />
    )}
  </div>
);

export const EditHabitPage = ({ habit, onSaved, onCancel }: EditHabitPageProps) => {
  const [name, setName] = useState(habit.name);
  const [description, setDescription] = useState(habit.description);
  const [icon, setIcon] = useState(habit.icon);
  const [color, setColor] = useState(habit.color);
  const [targetDays, setTargetDays] = useState(habit.targetDays);
  const [showError, setShowError] = useState(false);

  const [why, setWhy] = useState(habit.why);
  const [existingHabits, setExistingHabits] = useState(habit.existingHabits);
  const [executionTime, setExecutionTime] = useState(habit.executionTime);
  const [location, setLocation] = useState(habit.location);
  const [habitStacking, setHabitStacking] = useState(habit.habitStacking);
  const [environmentCue, setEnvironmentCue] = useState(habit.environmentCue);

  const [temptationBinding, setTemptationBinding] = useState(habit.temptationBinding);
  const [relatedGroup, setRelatedGroup] = useState(habit.relatedGroup);
  const [motivationRitual, setMotivationRitual] = useState(habit.motivationRitual);

  const [twoMinuteVersion, setTwoMinuteVersion] = useState(habit.twoMinuteVersion);
  const [environmentPrep, setEnvironmentPrep] = useState(habit.environmentPrep);
  const [maxResistance, setMaxResistance] = useState(habit.maxResistance);
  const [reduceResistance, setReduceResistance] = useState(habit.reduceResistance);
  const [decisiveMoment, setDecisiveMoment] = useState(habit.decisiveMoment);
  const [automationTools, setAutomationTools] = useState(habit.automationTools);

  const [immediateReward, setImmediateReward] = useState(habit.immediateReward);
  const [trackingMethod, setTrackingMethod] = useState(habit.trackingMethod);
  const [recoveryPlan, setRecoveryPlan] = useState(habit.recoveryPlan);
  const [avoidMissingTwice, setAvoidMissingTwice] = useState(habit.avoidMissingTwice);

  const [targetPeriod, setTargetPeriod] = useState((habit.target?.period) || 'daily');
  const [targetCount, setTargetCount] = useState((habit.target?.count) || 1);

  const handleTargetPeriodChange = (period: 'daily' | 'weekly' | 'monthly') => {
    setTargetPeriod(period);
    if (period === 'daily') {
      setTargetCount(1);
    } else if (period === 'weekly') {
      setTargetCount(Math.min(targetCount, 7));
    } else {
      setTargetCount(Math.min(targetCount, 31));
    }
  };

  const getMaxCount = () => {
    switch (targetPeriod) {
      case 'daily': return 1;
      case 'weekly': return 7;
      case 'monthly': return 31;
      default: return 1;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim()) {
      setShowError(true);
      setTimeout(() => setShowError(false), 3000);
      return;
    }

    const target: HabitTarget = {
      period: targetPeriod,
      count: targetCount,
    };

    updateHabit(habit.id, {
      name: name.trim(),
      description: description.trim(),
      icon,
      color,
      targetDays,
      why,
      existingHabits,
      executionTime,
      location,
      habitStacking,
      environmentCue,
      temptationBinding,
      relatedGroup,
      motivationRitual,
      twoMinuteVersion,
      environmentPrep,
      maxResistance,
      reduceResistance,
      decisiveMoment,
      automationTools,
      immediateReward,
      trackingMethod,
      recoveryPlan,
      avoidMissingTwice,
      target,
    });

    onSaved();
  };

  const periodOptions = [
    { value: 'daily', label: '每日' },
    { value: 'weekly', label: '每周' },
    { value: 'monthly', label: '每月' },
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center space-x-4">
        <button
          onClick={onCancel}
          className="p-2 bg-white/5 hover:bg-white/10 rounded-xl transition-all"
        >
          <ArrowLeft className="text-evo-text-secondary" size={20} />
        </button>
        <div>
          <h1 className="text-xl font-bold text-evo-text-primary">编辑进化任务</h1>
          <p className="text-sm text-evo-text-muted">修改习惯信息，优化你的进化计划</p>
        </div>
      </div>

      {showError && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm text-center">
          请填写习惯名称
        </div>
      )}

      <EvolutionCard className="p-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-evo-text-secondary mb-2">习惯名称</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="输入习惯名称"
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-evo-text-primary placeholder-evo-text-muted focus:ring-2 focus:ring-evo-primary-400 focus:border-transparent outline-none transition-all"
            />
          </div>
          
          <div className="space-y-3">
            <label className="block text-sm font-medium text-evo-text-secondary">选择图标</label>
            <div className="flex flex-wrap gap-2">
              {availableIcons.map((iconItem) => (
                <button
                  key={iconItem}
                  type="button"
                  onClick={() => setIcon(iconItem)}
                  className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl transition-all ${
                    icon === iconItem
                      ? 'bg-gradient-primary shadow-glow-primary scale-110'
                      : 'bg-white/5 hover:bg-white/10'
                  }`}
                >
                  {iconItem}
                </button>
              ))}
            </div>
          </div>
          
          <div className="space-y-3">
            <label className="block text-sm font-medium text-evo-text-secondary">选择颜色</label>
            <div className="flex flex-wrap gap-2">
              {availableColors.map((colorItem) => (
                <button
                  key={colorItem}
                  type="button"
                  onClick={() => setColor(colorItem)}
                  className={`w-10 h-10 rounded-lg transition-all ${
                    color === colorItem
                      ? 'ring-3 ring-white/30 scale-110'
                      : 'hover:scale-105'
                  }`}
                  style={{ backgroundColor: colorItem }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <div>
            <label className="block text-sm font-medium text-evo-text-secondary mb-2">任务描述</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="简单描述这个习惯..."
              rows={3}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-evo-text-primary placeholder-evo-text-muted focus:ring-2 focus:ring-evo-primary-400 focus:border-transparent outline-none transition-all resize-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-evo-text-secondary mb-3">
              <div className="flex items-center justify-between">
                <span>目标天数</span>
                <span className="flex items-center space-x-1 text-evo-cyan-400 font-semibold">
                  <Heart size={14} />
                  <span>{targetDays} 天</span>
                </span>
              </div>
            </label>
            <input
              type="range"
              min="7"
              max="100"
              value={targetDays}
              onChange={(e) => setTargetDays(Number(e.target.value))}
              className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, ${color} 0%, ${color} ${((targetDays - 7) / 93) * 100}%, rgba(255,255,255,0.1) ${((targetDays - 7) / 93) * 100}%, rgba(255,255,255,0.1) 100%)`
              }}
            />
            <div className="flex justify-between text-xs text-evo-text-muted mt-2">
              <span>7天</span>
              <span>21天</span>
              <span>100天</span>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-white/10">
          <label className="block text-sm font-medium text-evo-text-secondary mb-3">目标频次</label>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-evo-text-muted mb-2">目标周期</label>
              <div className="flex space-x-2">
                {periodOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => handleTargetPeriodChange(option.value as 'daily' | 'weekly' | 'monthly')}
                    className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                      targetPeriod === option.value
                        ? 'bg-gradient-primary text-white'
                        : 'bg-white/5 text-evo-text-secondary hover:bg-white/10'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-xs text-evo-text-muted mb-2">
                目标次数 ({targetPeriod === 'daily' ? '固定为1' : `1-${getMaxCount()}`})
              </label>
              <div className="flex items-center space-x-3">
                <button
                  type="button"
                  onClick={() => setTargetCount(Math.max(1, targetCount - 1))}
                  disabled={targetCount <= 1 || targetPeriod === 'daily'}
                  className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center text-evo-text-secondary"
                >
                  -
                </button>
                <span className="flex-1 text-center text-xl font-bold text-evo-text-primary">
                  {targetCount}
                </span>
                <button
                  type="button"
                  onClick={() => setTargetCount(Math.min(getMaxCount(), targetCount + 1))}
                  disabled={targetCount >= getMaxCount() || targetPeriod === 'daily'}
                  className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center text-evo-text-secondary"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </div>
      </EvolutionCard>

      <EvolutionCard className="p-6">
        <SectionTitle 
          icon={Eye} 
          title="一、让它显而易见" 
          subtitle="通过环境设计，让习惯自动发生" 
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            label="为什么要养成这个习惯"
            placeholder="例如：阅读可以开阔视野，提升知识储备..."
            value={why}
            onChange={(e) => setWhy(e.target.value)}
          />
          <FormField
            label="当前已有习惯"
            placeholder="例如：每天早上起床、刷牙、喝咖啡..."
            value={existingHabits}
            onChange={(e) => setExistingHabits(e.target.value)}
          />
          <FormField
            label="执行时间"
            placeholder="例如：早上7:30、午饭后、晚上睡前..."
            value={executionTime}
            onChange={(e) => setExecutionTime(e.target.value)}
          />
          <FormField
            label="执行地点"
            placeholder="例如：书房、办公室、健身房..."
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
          <FormField
            label="习惯叠加句式"
            placeholder="例如：在我[已有习惯]之后，我将[新习惯]..."
            value={habitStacking}
            onChange={(e) => setHabitStacking(e.target.value)}
          />
          <FormField
            label="环境提示"
            placeholder="例如：把书放在枕边、在日历上标记..."
            value={environmentCue}
            onChange={(e) => setEnvironmentCue(e.target.value)}
          />
        </div>
      </EvolutionCard>

      <EvolutionCard className="p-6">
        <SectionTitle 
          icon={Heart} 
          title="二、让它有吸引力" 
          subtitle="让习惯变得令人向往" 
        />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <FormField
            label="诱惑绑定"
            placeholder="例如：完成后可以看一集喜欢的剧集..."
            value={temptationBinding}
            onChange={(e) => setTemptationBinding(e.target.value)}
          />
          <FormField
            label="相关群体"
            placeholder="例如：加入读书俱乐部、健身社群..."
            value={relatedGroup}
            onChange={(e) => setRelatedGroup(e.target.value)}
          />
          <FormField
            label="开始前激励仪式"
            placeholder="例如：听一首振奋的音乐、做几个深呼吸..."
            value={motivationRitual}
            onChange={(e) => setMotivationRitual(e.target.value)}
          />
        </div>
      </EvolutionCard>

      <EvolutionCard className="p-6">
        <SectionTitle 
          icon={ZapOff} 
          title="三、让它简便易行" 
          subtitle="降低行动门槛，让习惯轻松开始" 
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            label="两分钟版本"
            placeholder="例如：只打开书翻一页、只穿上跑鞋..."
            value={twoMinuteVersion}
            onChange={(e) => setTwoMinuteVersion(e.target.value)}
          />
          <FormField
            label="环境准备"
            placeholder="例如：提前准备好运动装备、把书桌整理干净..."
            value={environmentPrep}
            onChange={(e) => setEnvironmentPrep(e.target.value)}
          />
          <FormField
            label="最大阻力"
            placeholder="例如：太累了不想动、觉得浪费时间..."
            value={maxResistance}
            onChange={(e) => setMaxResistance(e.target.value)}
          />
          <FormField
            label="降低阻力的方法"
            placeholder="例如：把运动时间缩短、找朋友一起..."
            value={reduceResistance}
            onChange={(e) => setReduceResistance(e.target.value)}
          />
          <FormField
            label="决定性时刻"
            placeholder="例如：闹钟响后10秒内起身、下班回家后立即..."
            value={decisiveMoment}
            onChange={(e) => setDecisiveMoment(e.target.value)}
          />
          <FormField
            label="自动化工具"
            placeholder="例如：使用APP提醒、设置自动订阅..."
            value={automationTools}
            onChange={(e) => setAutomationTools(e.target.value)}
          />
        </div>
      </EvolutionCard>

      <EvolutionCard className="p-6">
        <SectionTitle 
          icon={Smile} 
          title="四、让它令人愉悦" 
          subtitle="建立即时反馈，让习惯持续下去" 
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            label="即时奖励"
            placeholder="例如：完成后奖励自己一块巧克力、看5分钟短视频..."
            value={immediateReward}
            onChange={(e) => setImmediateReward(e.target.value)}
          />
          <FormField
            label="追踪方式"
            placeholder="例如：使用打卡APP、在日历上打勾、记录在日记本..."
            value={trackingMethod}
            onChange={(e) => setTrackingMethod(e.target.value)}
          />
          <FormField
            label="中断后的补救方案"
            placeholder="例如：错过一天后第二天加倍努力、调整目标..."
            value={recoveryPlan}
            onChange={(e) => setRecoveryPlan(e.target.value)}
          />
          <FormField
            label="避免连续错过两次的计划"
            placeholder="例如：设置双重提醒、找一个问责伙伴..."
            value={avoidMissingTwice}
            onChange={(e) => setAvoidMissingTwice(e.target.value)}
          />
        </div>
      </EvolutionCard>

      <div className="flex justify-center space-x-4">
        <button
          onClick={onCancel}
          className="px-6 py-3 bg-white/5 hover:bg-white/10 rounded-xl text-evo-text-secondary font-medium transition-all"
        >
          取消
        </button>
        <GlowButton type="submit" onClick={handleSubmit} size="lg">
          <Save size={20} />
          <span>保存修改</span>
        </GlowButton>
      </div>
    </div>
  );
};