import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface EvolutionCardProps {
  children: ReactNode;
  glowing?: boolean;
  hoverable?: boolean;
  className?: string;
  onClick?: () => void;
}

export const EvolutionCard = ({
  children,
  glowing = false,
  hoverable = false,
  className = '',
  onClick,
}: EvolutionCardProps) => {
  const baseStyles = 'rounded-xl p-5 backdrop-blur-xl';
  
  const variantStyles = glowing
    ? 'bg-evo-bg-700/90 border border-evo-primary-500/15 shadow-[0_4px_24px_rgba(0,0,0,0.3),0_0_30px_rgba(52,211,153,0.08)]'
    : 'bg-evo-bg-700/80 border border-white/8 shadow-[0_4px_24px_rgba(0,0,0,0.3)]';
  
  const hoverStyles = hoverable ? 'cursor-pointer' : '';

  return (
    <motion.div
      className={`${baseStyles} ${variantStyles} ${hoverStyles} ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      whileHover={hoverable ? { scale: 1.01, y: -2 } : {}}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
};
