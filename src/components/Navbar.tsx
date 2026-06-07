import { Home, BookOpen, Plus, ScrollText, BarChart3, Settings } from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export const Navbar = ({ currentPage, onNavigate }: NavbarProps) => {
  const navItems = [
    { id: 'today', icon: Home, label: '今日' },
    { id: 'habits', icon: BookOpen, label: '进化书' },
    { id: 'create', icon: Plus, label: '新习惯' },
    { id: 'logs', icon: ScrollText, label: '日志' },
    { id: 'stats', icon: BarChart3, label: '统计' },
    { id: 'settings', icon: Settings, label: '设置' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-evo-bg-950/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow-primary">
              <BookOpen className="text-white" size={20} />
            </div>
            <span className="text-xl font-bold text-gradient-primary">进化书</span>
          </div>

          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                    isActive
                      ? 'bg-gradient-primary text-white shadow-glow-primary'
                      : 'text-evo-text-secondary hover:text-evo-text-primary hover:bg-white/5'
                  }`}
                >
                  <Icon size={18} />
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="md:hidden flex items-center space-x-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`p-2.5 rounded-xl transition-all duration-300 ${
                    isActive
                      ? 'bg-gradient-primary text-white shadow-glow-primary'
                      : 'text-evo-text-secondary hover:text-evo-text-primary hover:bg-white/5'
                  }`}
                >
                  <Icon size={20} />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};
