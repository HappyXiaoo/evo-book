import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface StatCrystalProps {
  icon: ReactNode;
  label: string;
  value: string | number;
  variant?: 'primary' | 'cyan' | 'accent' | 'reward';
  className?: string;
}

const variantStyles = {
  primary: {
    bg: 'bg-evo-primary-500/20',
    iconColor: 'text-evo-primary-400',
    valueColor: 'text-evo-primary-400',
    glow: 'shadow-glow-primary',
  },
  cyan: {
    bg: 'bg-evo-cyan-400/20',
    iconColor: 'text-evo-cyan-400',
    valueColor: 'text-evo-cyan-400',
    glow: 'shadow-glow-cyan',
  },
  accent: {
    bg: 'bg-evo-accent-400/20',
    iconColor: 'text-evo-accent-400',
    valueColor: 'text-evo-accent-400',
    glow: 'shadow-glow-accent',
  },
  reward: {
    bg: 'bg-evo-reward-400/20',
    iconColor: 'text-evo-reward-400',
    valueColor: 'text-evo-reward-400',
    glow: 'shadow-glow-reward',
  },
};

export const StatCrystal = ({
  icon,
  label,
  value,
  variant = 'primary',
  className = '',
}: StatCrystalProps) => {
  const style = variantStyles[variant];

  return (
    <motion.div
      className={`rounded-xl p-4 text-center bg-evo-bg-700/80 backdrop-blur-xl border border-white/8 ${className}`}
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
    >
      <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 ${style.bg}`}>
        <span className={style.iconColor}>{icon}</span>
      </div>
      <div className={`text-2xl font-bold ${style.valueColor}`}>{value}</div>
      <div className="text-sm text-evo-text-muted mt-1">{label}</div>
    </motion.div>
  );
};
