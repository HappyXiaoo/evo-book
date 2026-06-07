import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, BookOpen, Zap, ScrollText, BarChart3, X, ArrowRight, CheckCircle2 } from 'lucide-react';
import { setOnboardingCompleted } from '../utils/storage';
import { GlowButton } from './GlowButton';

interface OnboardingGuideProps {
  onClose: () => void;
  onCreateExample: () => void;
}

const steps = [
  {
    icon: BookOpen,
    title: '创建你的第一条进化路线',
    description: '选择一个习惯模板，或者创建属于你自己的习惯。每一个好习惯都是一次进化的开始。',
    color: 'from-evo-primary-500 to-evo-cyan-400',
    bgColor: 'bg-evo-primary-500/10',
    iconColor: 'text-evo-primary-400',
  },
  {
    icon: Zap,
    title: '每天完成今日进化',
    description: '打开今日页面，完成你的每日任务。每次完成都会获得经验值，让你的进化能量不断提升。',
    color: 'from-evo-cyan-400 to-evo-accent-400',
    bgColor: 'bg-evo-cyan-500/10',
    iconColor: 'text-evo-cyan-400',
  },
  {
    icon: ScrollText,
    title: '写下进化日志',
    description: '记录每天的完成情况、遇到的阻力和优化方案。反思是进化的加速器。',
    color: 'from-evo-accent-400 to-evo-reward-400',
    bgColor: 'bg-evo-accent-500/10',
    iconColor: 'text-evo-accent-400',
  },
  {
    icon: BarChart3,
    title: '查看统计仪表盘',
    description: '追踪你的等级和进度，见证自己的成长。每一次进步都值得被看见。',
    color: 'from-evo-reward-400 to-evo-primary-400',
    bgColor: 'bg-evo-reward-500/10',
    iconColor: 'text-evo-reward-400',
  },
];

export const OnboardingGuide = ({ onClose, onCreateExample }: OnboardingGuideProps) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCompletedSteps([...completedSteps, currentStep]);
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handleComplete = () => {
    setOnboardingCompleted(true);
    onClose();
  };

  const handleSkip = () => {
    setOnboardingCompleted(true);
    onClose();
  };

  const currentStepData = steps[currentStep];
  const Icon = currentStepData.icon;

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="w-full max-w-md bg-evo-bg-800/95 backdrop-blur-xl rounded-2xl border border-white/10 shadow-[0_4px_24px_rgba(0,0,0,0.4)] overflow-hidden"
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
      >
        <div className="relative">
          <button
            onClick={handleSkip}
            className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-lg transition-colors"
            title="跳过引导"
          >
            <X className="text-evo-text-muted hover:text-evo-text-primary" size={20} />
          </button>

          <div className={`p-8 ${currentStepData.bgColor}`}>
            <div className="flex items-center justify-center mb-6">
              <motion.div
                className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${currentStepData.color} flex items-center justify-center shadow-[0_0_30px_rgba(52,211,153,0.3)]`}
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                <Icon className="text-white" size={36} />
              </motion.div>
            </div>

            <h2 className="text-xl font-bold text-evo-text-primary text-center mb-3">
              {currentStepData.title}
            </h2>
            <p className="text-evo-text-secondary text-center">
              {currentStepData.description}
            </p>
          </div>

          <div className="px-6 py-4">
            <div className="flex items-center justify-center space-x-2 mb-6">
              {steps.map((_, index) => (
                <motion.div
                  key={index}
                  className={`h-2 rounded-full transition-all ${
                    completedSteps.includes(index) || index < currentStep
                      ? 'bg-gradient-primary w-6'
                      : index === currentStep
                      ? 'bg-evo-primary-400 w-6'
                      : 'bg-white/20 w-4'
                  }`}
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                />
              ))}
            </div>

            <div className="space-y-3">
              <GlowButton onClick={handleNext} className="w-full">
                {currentStep === steps.length - 1 ? (
                  <>
                    <CheckCircle2 size={20} />
                    <span>开始进化</span>
                  </>
                ) : (
                  <>
                    <span>下一步</span>
                    <ArrowRight size={20} />
                  </>
                )}
              </GlowButton>

              <GlowButton variant="ghost" onClick={onCreateExample} className="w-full">
                <Sparkles size={20} />
                <span>创建示例习惯</span>
              </GlowButton>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
