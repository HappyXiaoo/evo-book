import type { ReactNode } from 'react';
import { Navbar } from './Navbar';
import { BottomNav } from './BottomNav';

interface AppShellProps {
  children: ReactNode;
  currentPage: string;
  onNavigate: (page: string) => void;
}

export const AppShell = ({ children, currentPage, onNavigate }: AppShellProps) => {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="fixed inset-0 bg-gradient-to-br from-evo-bg-950 via-evo-bg-900 via-evo-bg-800 to-evo-bg-700" />
      
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-evo-primary-500/5 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute top-1/3 right-0 w-80 h-80 bg-evo-cyan-400/5 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-evo-accent-400/5 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '0.5s' }} />
      </div>
      
      <div className="relative z-10">
        <Navbar currentPage={currentPage} onNavigate={onNavigate} />
        
        <main className="max-w-4xl mx-auto px-3 sm:px-4 lg:px-6 pt-16 md:pt-24 pb-24 md:pb-8">
          {children}
        </main>
        
        <BottomNav currentPage={currentPage} onNavigate={onNavigate} />
      </div>
    </div>
  );
};
