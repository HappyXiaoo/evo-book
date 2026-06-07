import type { HTMLAttributes } from 'react';

interface LevelBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  level: number;
  name?: string;
  size?: 'sm' | 'md';
  className?: string;
}

const levelConfig = [
  { level: 1, name: '普通', gradient: 'from-gray-400 to-gray-500', textColor: 'text-white' },
  { level: 2, name: '优秀', gradient: 'from-green-400 to-green-600', textColor: 'text-white' },
  { level: 3, name: '稀有', gradient: 'from-blue-400 to-blue-600', textColor: 'text-white' },
  { level: 4, name: '史诗', gradient: 'from-purple-400 to-purple-600', textColor: 'text-white' },
  { level: 5, name: '传说', gradient: 'from-amber-400 to-amber-600', textColor: 'text-gray-900' },
];

export const LevelBadge = ({ level, name, size = 'md', className = '', ...props }: LevelBadgeProps) => {
  const config = levelConfig[Math.min(level - 1, levelConfig.length - 1)];

  const sizeStyles = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
  };

  return (
    <span
      className={`inline-flex items-center space-x-1.5 rounded-full font-medium bg-gradient-to-r ${config.gradient} ${config.textColor} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      <span className="font-bold">Lv.{level}</span>
      <span className="opacity-90">{name || config.name}</span>
    </span>
  );
};
