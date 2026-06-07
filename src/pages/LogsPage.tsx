import { BookOpen, Calendar, CheckCircle2, Sparkles } from 'lucide-react';
import type { DailyRecord, Habit } from '../types';
import { EvolutionCard } from '../components';

interface LogsPageProps {
  records: DailyRecord[];
  habits: Habit[];
}

export const LogsPage = ({ records, habits }: LogsPageProps) => {
  const sortedRecords = [...records].sort((a, b) => b.date.localeCompare(a.date));

  const getHabitName = (habitId: string): string => {
    const habit = habits.find(h => h.id === habitId);
    return habit?.name || habitId;
  };

  const getHabitColor = (habitId: string): string => {
    const habit = habits.find(h => h.id === habitId);
    return habit?.color || '#34d399';
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (dateStr === today.toISOString().split('T')[0]) return '今天';
    if (dateStr === yesterday.toISOString().split('T')[0]) return '昨天';

    return date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric', weekday: 'short' });
  };

  const formatFullDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-evo-accent-400 to-evo-cyan-400 flex items-center justify-center">
            <BookOpen className="text-white" size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-evo-text-primary">进化日志</h2>
            <p className="text-sm text-evo-text-muted">记录你的成长足迹</p>
          </div>
        </div>
        <span className="text-evo-text-muted">共 {records.length} 天记录</span>
      </div>

      {sortedRecords.length === 0 ? (
        <EvolutionCard className="p-12 text-center">
          <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
            <Sparkles className="text-evo-text-muted" size={32} />
          </div>
          <p className="text-evo-text-secondary mb-2">还没有任何记录</p>
          <p className="text-sm text-evo-text-muted">完成进化任务后，记录会在这里显示</p>
        </EvolutionCard>
      ) : (
        <div className="space-y-4">
          {sortedRecords.map((record) => (
            <EvolutionCard key={record.date}>
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-evo-cyan-400 to-evo-accent-400 flex items-center justify-center">
                  <Calendar className="text-white" size={20} />
                </div>
                <div>
                  <div className="font-semibold text-evo-text-primary">{formatDate(record.date)}</div>
                  <div className="text-sm text-evo-text-muted">{formatFullDate(record.date)}</div>
                </div>
                <div className="ml-auto">
                  <span className="px-3 py-1 bg-evo-primary-500/20 text-evo-primary-400 rounded-full text-sm font-medium">
                    {record.completedHabits.length} 项完成
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {record.completedHabits.map((habitId) => (
                  <span
                    key={habitId}
                    className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-full text-sm"
                    style={{ backgroundColor: `${getHabitColor(habitId)}20`, color: getHabitColor(habitId) }}
                  >
                    <CheckCircle2 size={14} />
                    <span>{getHabitName(habitId)}</span>
                  </span>
                ))}
              </div>

              {record.note && (
                <div className="mt-4 pt-4 border-t border-white/10">
                  <p className="text-sm text-evo-text-secondary">{record.note}</p>
                </div>
              )}
            </EvolutionCard>
          ))}
        </div>
      )}
    </div>
  );
};
