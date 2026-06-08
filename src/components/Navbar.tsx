import { BookOpen, Settings } from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export const Navbar = ({ currentPage, onNavigate }: NavbarProps) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-evo-bg-950/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-lg mx-auto px-3 md:max-w-4xl md:px-4">
        <div className="flex items-center justify-between h-14 md:h-16">
          <div className="flex items-center space-x-2">
            <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow-primary">
              <BookOpen className="text-white md:hidden" size={18} />
              <BookOpen className="text-white hidden md:block" size={20} />
            </div>
            <span className="text-lg md:text-xl font-bold text-gradient-primary">进化书</span>
          </div>

          <div className="hidden md:flex items-center space-x-1">
            {['today', 'habits', 'create', 'logs', 'stats', 'settings'].map((pageId) => {
              const labels: Record<string, string> = {
                today: '今日',
                habits: '进化书',
                create: '新习惯',
                logs: '日志',
                stats: '统计',
                settings: '设置',
              };
              const isActive = currentPage === pageId;
              return (
                <button
                  key={pageId}
                  onClick={() => onNavigate(pageId)}
                  className={`px-4 py-2 rounded-xl transition-all duration-300 text-sm font-medium ${
                    isActive
                      ? 'bg-gradient-primary text-white shadow-glow-primary'
                      : 'text-evo-text-secondary hover:text-evo-text-primary hover:bg-white/5'
                  }`}
                >
                  {labels[pageId]}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => onNavigate('settings')}
            className="md:hidden p-2 rounded-lg transition-colors"
            title="设置"
          >
            <Settings className={`size-5 ${currentPage === 'settings' ? 'text-evo-primary-400' : 'text-evo-text-secondary'}`} />
          </button>
        </div>
      </div>
    </nav>
  );
};
