import type { ReactNode } from 'react';
import { Sparkles } from 'lucide-react';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}

export const EmptyState = ({ icon, title, description, action }: EmptyStateProps) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center mb-6 backdrop-blur-sm border border-white/10">
        {icon || <Sparkles className="text-evo-accent-400" size={40} />}
      </div>
      <h3 className="text-xl font-semibold text-evo-text-primary mb-2">{title}</h3>
      <p className="text-evo-text-secondary mb-6 max-w-xs">{description}</p>
      {action}
    </div>
  );
};
