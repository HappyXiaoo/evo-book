import { motion } from 'framer-motion';

interface EnergyProgressProps {
  value: number;
  max?: number;
  label?: string;
  showPercentage?: boolean;
  height?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const EnergyProgress = ({
  value,
  max = 100,
  label,
  showPercentage = true,
  height = 'md',
  className = '',
}: EnergyProgressProps) => {
  const percentage = Math.min((value / max) * 100, 100);

  const heightStyles = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4',
  };

  return (
    <div className={`space-y-2 ${className}`}>
      {label && (
        <div className="flex items-center justify-between text-sm">
          <span className="text-evo-text-secondary">{label}</span>
          {showPercentage && (
            <span className="text-gradient-primary font-medium">{Math.round(percentage)}%</span>
          )}
        </div>
      )}
      <div className={`${heightStyles[height]} bg-white/10 rounded-full overflow-hidden`}>
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-evo-primary-500 via-evo-cyan-400 to-evo-accent-400"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
};
