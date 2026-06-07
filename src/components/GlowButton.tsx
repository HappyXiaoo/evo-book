import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface GlowButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'accent' | 'reward' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

export const GlowButton = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled,
  type = 'button',
  onClick,
}: GlowButtonProps) => {
  const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-evo-bg-900 disabled:opacity-50 disabled:cursor-not-allowed';

  const sizeStyles = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const variantStyles = {
    primary: 'bg-gradient-primary text-white shadow-glow-primary hover:shadow-[0_0_30px_rgba(52,211,153,0.6)]',
    accent: 'bg-gradient-accent text-white shadow-glow-accent hover:shadow-[0_0_30px_rgba(167,139,250,0.6)]',
    reward: 'bg-gradient-reward text-gray-900 shadow-glow-reward hover:shadow-[0_0_30px_rgba(251,191,36,0.6)]',
    ghost: 'bg-transparent text-evo-text-secondary hover:text-evo-text-primary hover:bg-white/5 border border-white/10',
  };

  return (
    <motion.button
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      disabled={disabled}
      type={type}
      onClick={onClick}
      whileHover={!disabled ? { scale: 1.02, y: -2 } : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
    >
      {children}
    </motion.button>
  );
};
