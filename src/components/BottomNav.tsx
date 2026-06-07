import { Home, BookOpen, Plus, ScrollText, BarChart3 } from 'lucide-react';

interface BottomNavProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export const BottomNav = ({ currentPage, onNavigate }: BottomNavProps) => {
  const navItems = [
    { id: 'today', label: '今日', icon: Home },
    { id: 'habits', label: '习惯', icon: BookOpen },
    { id: 'create', label: '创建', icon: Plus, isCenter: true },
    { id: 'logs', label: '日志', icon: ScrollText },
    { id: 'stats', label: '统计', icon: BarChart3 },
  ];

  const isActive = (pageId: string) => {
    if (currentPage === 'habit-detail') return pageId === 'habits';
    return currentPage === pageId;
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-evo-bg-900/95 backdrop-blur-xl border-t border-white/5 px-2 py-2 z-50 md:hidden">
      <div className="max-w-lg mx-auto flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.id);
          
          if (item.isCenter) {
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className="relative -top-4 w-14 h-14 rounded-full bg-gradient-primary shadow-glow-primary flex items-center justify-center"
              >
                <Icon className="text-white" size={24} />
              </button>
            );
          }

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center justify-center w-14 h-14 rounded-xl transition-all ${
                active ? 'text-evo-primary-400' : 'text-evo-text-muted hover:text-evo-text-secondary'
              }`}
            >
              <Icon size={22} />
              <span className="text-xs mt-1">{item.label}</span>
              {active && (
                <div className="absolute bottom-2 w-1 h-1 rounded-full bg-evo-primary-400" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
