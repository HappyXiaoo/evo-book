import { useState } from 'react';
import { Plus, Sparkles, Zap, Eye, Heart, ZapOff, Smile, LayoutTemplate } from 'lucide-react';
import { createHabit, getAllHabits } from '../utils/storage';
import { EvolutionCard, GlowButton } from '../components';
import { habitTemplates, type HabitTemplate } from '../data/habitTemplates';

interface CreateHabitPageProps {
  onCreated: () => void;
}

const availableIcons = ['🌱', '💪', '📚', '🏃', '💧', '🍎', '💤', '✍️', '🎯', '🌟'];
const availableColors = ['#34d399', '#22d3ee', '#a78bfa', '#f59e0b', '#ef4444', '#ec4899'];

export const CreateHabitPage = ({ onCreated }: CreateHabitPageProps) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [icon, setIcon] = useState(availableIcons[0]);
  const [color, setColor] = useState(availableColors[0]);
  const [targetDays, setTargetDays] = useState(21);
  const [showError, setShowError] = useState(false);

  const [why, setWhy] = useState('');
  const [existingHabits, setExistingHabits] = useState('');
  const [executionTime, setExecutionTime] = useState('');
  const [location, setLocation] = useState('');
  const [habitStacking, setHabitStacking] = useState('');
  const [environmentCue, setEnvironmentCue] = useState('');

  const [temptationBinding, setTemptationBinding] = useState('');
  const [relatedGroup, setRelatedGroup] = useState('');
  const [motivationRitual, setMotivationRitual] = useState('');

  const [twoMinuteVersion, setTwoMinuteVersion] = useState('');
  const [environmentPrep, setEnvironmentPrep] = useState('');
  const [maxResistance, setMaxResistance] = useState('');
  const [reduceResistance, setReduceResistance] = useState('');
  const [decisiveMoment, setDecisiveMoment] = useState('');
  const [automationTools, setAutomationTools] = useState('');

  const [immediateReward, setImmediateReward] = useState('');
  const [trackingMethod, setTrackingMethod] = useState('');
  const [recoveryPlan, setRecoveryPlan] = useState('');
  const [avoidMissingTwice, setAvoidMissingTwice] = useState('');

  const habits = getAllHabits();

  const applyTemplate = (template: HabitTemplate) => {
    setName(template.name);
    setDescription(template.description);
    setIcon(template.icon);
    setColor(template.color);
    setTargetDays(template.targetDays);
    setWhy(template.why);
    setExistingHabits(template.existingHabits);
    setExecutionTime(template.executionTime);
    setLocation(template.location);
    setHabitStacking(template.habitStacking);
    setEnvironmentCue(template.environmentCue);
    setTemptationBinding(template.temptationBinding);
    setRelatedGroup(template.relatedGroup);
    setMotivationRitual(template.motivationRitual);
    setTwoMinuteVersion(template.twoMinuteVersion);
    setEnvironmentPrep(template.environmentPrep);
    setMaxResistance(template.maxResistance);
    setReduceResistance(template.reduceResistance);
    setDecisiveMoment(template.decisiveMoment);
    setAutomationTools(template.automationTools);
    setImmediateReward(template.immediateReward);
    setTrackingMethod(template.trackingMethod);
    setRecoveryPlan(template.recoveryPlan);
    setAvoidMissingTwice(template.avoidMissingTwice);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim()) {
      setShowError(true);
      setTimeout(() => setShowError(false), 3000);
      return;
    }

    createHabit({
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
    });

    onCreated();
  };

  const SectionTitle = ({ icon: Icon, title, subtitle }: { icon: typeof Eye; title: string; subtitle: string }) => (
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

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-evo-primary-500 via-evo-cyan-400 to-evo-accent-400 rounded-2xl mb-4 shadow-glow-primary">
          <Sparkles className="text-white" size={32} />
        </div>
        <h2 className="text-xl font-bold text-evo-text-primary mb-2">创建新进化任务</h2>
        <p className="text-evo-text-secondary">培养好习惯，开启你的进化之旅</p>
      </div>

      {showError && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm text-center">
          请填写习惯名称
        </div>
      )}

      <EvolutionCard className="p-6">
        <div className="flex items-center space-x-2 mb-4">
          <div className="w-10 h-10 rounded-xl bg-evo-accent-500/20 flex items-center justify-center">
            <LayoutTemplate className="text-evo-accent-400" size={20} />
          </div>
          <div>
            <h3 className="font-semibold text-evo-text-primary">选择习惯模板</h3>
            <p className="text-sm text-evo-text-muted">点击模板快速填充表单内容</p>
          </div>
        </div>

        <div className="overflow-x-auto pb-2 -mx-2 px-2 scrollbar-hide">
          <div className="flex space-x-3 min-w-max">
            {habitTemplates.map((template) => (
              <button
                key={template.id}
                type="button"
                onClick={() => applyTemplate(template)}
                className="flex-shrink-0 w-44 p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-all text-left group border border-white/5 hover:border-evo-accent-500/20"
              >
                <div className="text-3xl mb-2">{template.icon}</div>
                <div className="font-medium text-evo-text-primary group-hover:text-evo-cyan-400 transition-colors text-sm">
                  {template.name}
                </div>
                <div className="text-xs text-evo-text-muted mt-1 line-clamp-2">
                  {template.description}
                </div>
              </button>
            ))}
          </div>
        </div>
      </EvolutionCard>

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

        <div className="grid grid-cols-2 gap-6">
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
                  <Zap size={14} />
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

      {habits.length > 0 && (
        <EvolutionCard className="p-4">
          <h4 className="text-sm font-medium text-evo-text-secondary mb-3">参考已有习惯</h4>
          <div className="flex flex-wrap gap-2">
            {habits.map((habit) => (
              <button
                key={habit.id}
                type="button"
                onClick={() => {
                  setName(habit.name);
                  setDescription(habit.description);
                  setIcon(habit.icon);
                  setColor(habit.color);
                  setTargetDays(habit.targetDays);
                  setWhy(habit.why);
                  setExistingHabits(habit.existingHabits);
                  setExecutionTime(habit.executionTime);
                  setLocation(habit.location);
                  setHabitStacking(habit.habitStacking);
                  setEnvironmentCue(habit.environmentCue);
                  setTemptationBinding(habit.temptationBinding);
                  setRelatedGroup(habit.relatedGroup);
                  setMotivationRitual(habit.motivationRitual);
                  setTwoMinuteVersion(habit.twoMinuteVersion);
                  setEnvironmentPrep(habit.environmentPrep);
                  setMaxResistance(habit.maxResistance);
                  setReduceResistance(habit.reduceResistance);
                  setDecisiveMoment(habit.decisiveMoment);
                  setAutomationTools(habit.automationTools);
                  setImmediateReward(habit.immediateReward);
                  setTrackingMethod(habit.trackingMethod);
                  setRecoveryPlan(habit.recoveryPlan);
                  setAvoidMissingTwice(habit.avoidMissingTwice);
                }}
                className="flex items-center space-x-2 px-3 py-2 bg-white/5 hover:bg-white/10 rounded-lg transition-all text-sm"
              >
                <span>{habit.icon}</span>
                <span className="text-evo-text-primary">{habit.name}</span>
              </button>
            ))}
          </div>
        </EvolutionCard>
      )}

      <div className="flex justify-center">
        <GlowButton type="submit" onClick={handleSubmit} size="lg">
          <Plus size={20} />
          <span>创建进化任务</span>
        </GlowButton>
      </div>

      <EvolutionCard className="p-4">
        <h4 className="text-sm font-medium text-evo-text-secondary mb-2">💡 习惯养成小贴士</h4>
        <ul className="text-xs text-evo-text-muted space-y-1">
          <li>• 连续坚持7天可获得传说级称号</li>
          <li>• 每天完成任务可获得10点经验值</li>
          <li>• 连续完成可获得额外奖励加成</li>
          <li>• 参考习惯叠加句式："在我[已有习惯]之后，我将[新习惯]"</li>
        </ul>
      </EvolutionCard>
    </div>
  );
};
