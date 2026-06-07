import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScrollText, Trash2, Star, CheckCircle, Target, Lightbulb, Calendar, Sparkles, Edit3 } from 'lucide-react';
import type { Journal } from '../types';
import { getAllJournals, createOrUpdateJournal, deleteJournal, getTodayString } from '../utils/storage';
import { EvolutionCard, GlowButton, EmptyState } from '../components';

const keywordOptions = ['专注', '拖延', '恢复', '突破', '稳定', '成长', '反思', '坚持', '进步', '调整', '学习', '创造'];

export const LogsPage = () => {
  const [journals, setJournals] = useState<Journal[]>([]);
  const [todayJournal, setTodayJournal] = useState<Journal | null>(null);

  const [completed, setCompleted] = useState('');
  const [resistance, setResistance] = useState('');
  const [optimization, setOptimization] = useState('');
  const [rating, setRating] = useState(5);
  const [selectedKeywords, setSelectedKeywords] = useState<string[]>([]);

  const loadJournals = () => {
    const allJournals = getAllJournals();
    setJournals(allJournals.sort((a, b) => b.date.localeCompare(a.date)));
    
    const today = getTodayString();
    const todayJ = allJournals.find(j => j.date === today);
    if (todayJ) {
      setTodayJournal(todayJ);
      setCompleted(todayJ.completed);
      setResistance(todayJ.resistance);
      setOptimization(todayJ.optimization);
      setRating(todayJ.rating);
      setSelectedKeywords(todayJ.keywords);
    }
  };

  useEffect(() => {
    loadJournals();
  }, []);

  const handleSubmit = () => {
    const today = getTodayString();
    createOrUpdateJournal({
      date: today,
      completed,
      resistance,
      optimization,
      rating,
      keywords: selectedKeywords,
    });
    loadJournals();
  };

  const handleDelete = (journalId: string) => {
    if (confirm('确定要删除这条进化日志吗？此操作无法撤销。')) {
      deleteJournal(journalId);
      loadJournals();
    }
  };

  const toggleKeyword = (keyword: string) => {
    setSelectedKeywords(prev => 
      prev.includes(keyword) 
        ? prev.filter(k => k !== keyword)
        : [...prev, keyword]
    );
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    if (dateStr === today.toISOString().split('T')[0]) return '今天';
    if (dateStr === yesterday.toISOString().split('T')[0]) return '昨天';
    
    return date.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' });
  };

  const getRatingColor = (rating: number) => {
    if (rating >= 8) return 'text-evo-primary-400';
    if (rating >= 5) return 'text-evo-cyan-400';
    if (rating >= 3) return 'text-evo-reward-400';
    return 'text-red-400';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-evo-accent-500 to-evo-cyan-400 flex items-center justify-center">
            <ScrollText className="text-white" size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-evo-text-primary">进化日志</h2>
            <p className="text-sm text-evo-text-muted">记录每一天的成长轨迹</p>
          </div>
        </div>
        <span className="text-evo-text-muted">共 {journals.length} 篇日志</span>
      </div>

      <EvolutionCard className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <Sparkles className="text-evo-reward-400" size={20} />
            <h3 className="font-semibold text-evo-text-primary">今日进化记录</h3>
          </div>
          {todayJournal && (
            <span className="px-3 py-1 bg-evo-primary-500/20 rounded-full text-sm text-evo-primary-400">
              已记录
            </span>
          )}
        </div>

        <div className="space-y-6">
          <div>
            <label className="flex items-center space-x-2 text-sm font-medium text-evo-text-secondary mb-2">
              <CheckCircle className="text-evo-primary-400" size={16} />
              <span>今天完成了什么</span>
            </label>
            <textarea
              value={completed}
              onChange={(e) => setCompleted(e.target.value)}
              placeholder="记录今天完成的习惯、工作或学习成果..."
              rows={3}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-evo-text-primary placeholder-evo-text-muted focus:ring-2 focus:ring-evo-primary-400 focus:border-transparent outline-none transition-all resize-none"
            />
          </div>

          <div>
            <label className="flex items-center space-x-2 text-sm font-medium text-evo-text-secondary mb-2">
              <Target className="text-red-400" size={16} />
              <span>今天遇到了什么阻力</span>
            </label>
            <textarea
              value={resistance}
              onChange={(e) => setResistance(e.target.value)}
              placeholder="记录今天遇到的困难、拖延原因或干扰因素..."
              rows={3}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-evo-text-primary placeholder-evo-text-muted focus:ring-2 focus:ring-evo-primary-400 focus:border-transparent outline-none transition-all resize-none"
            />
          </div>

          <div>
            <label className="flex items-center space-x-2 text-sm font-medium text-evo-text-secondary mb-2">
              <Lightbulb className="text-evo-cyan-400" size={16} />
              <span>明天如何优化</span>
            </label>
            <textarea
              value={optimization}
              onChange={(e) => setOptimization(e.target.value)}
              placeholder="写下明天的改进计划或行动方案..."
              rows={3}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-evo-text-primary placeholder-evo-text-muted focus:ring-2 focus:ring-evo-primary-400 focus:border-transparent outline-none transition-all resize-none"
            />
          </div>

          <div>
            <label className="flex items-center space-x-2 text-sm font-medium text-evo-text-secondary mb-3">
              <Star className="text-evo-reward-400" size={16} />
              <span>今日评分</span>
            </label>
            <div className="flex items-center space-x-2">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                <button
                  key={num}
                  onClick={() => setRating(num)}
                  className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${
                    num <= rating
                      ? 'bg-gradient-primary text-white'
                      : 'bg-white/5 text-evo-text-muted hover:bg-white/10'
                  }`}
                >
                  {num}
                </button>
              ))}
              <span className={`ml-4 text-xl font-bold ${getRatingColor(rating)}`}>
                {rating}/10
              </span>
            </div>
          </div>

          <div>
            <label className="flex items-center space-x-2 text-sm font-medium text-evo-text-secondary mb-3">
              <Sparkles className="text-evo-accent-400" size={16} />
              <span>今日关键词</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {keywordOptions.map((keyword) => (
                <button
                  key={keyword}
                  onClick={() => toggleKeyword(keyword)}
                  className={`px-4 py-2 rounded-full text-sm transition-all ${
                    selectedKeywords.includes(keyword)
                      ? 'bg-gradient-accent text-white'
                      : 'bg-white/5 text-evo-text-secondary hover:bg-white/10'
                  }`}
                >
                  {keyword}
                </button>
              ))}
            </div>
          </div>

          <GlowButton onClick={handleSubmit} className="w-full">
            {todayJournal ? (
              <>
                <Edit3 size={20} />
                <span>更新今日记录</span>
              </>
            ) : (
              <>
                <CheckCircle size={20} />
                <span>保存今日记录</span>
              </>
            )}
          </GlowButton>
        </div>
      </EvolutionCard>

      <div className="flex items-center space-x-2">
        <Calendar className="text-evo-text-secondary" size={20} />
        <h3 className="font-semibold text-evo-text-primary">历史日志</h3>
      </div>

      {journals.length === 0 ? (
        <EvolutionCard>
          <EmptyState
            title="还没有进化日志"
            description="写下第一条记录，让成长开始留下痕迹。"
          />
        </EvolutionCard>
      ) : (
        <div className="space-y-4">
          <AnimatePresence>
            {journals.map((journal) => (
              <motion.div
                key={journal.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.3 }}
              >
                <EvolutionCard className="relative group">
                  <button
                    onClick={() => handleDelete(journal.id)}
                    className="absolute top-4 right-4 p-2 text-evo-text-muted hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 size={16} />
                  </button>

                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center space-x-3">
                        <span className="text-lg font-semibold text-evo-text-primary">
                          {formatDate(journal.date)}
                        </span>
                        <div className="flex items-center space-x-1">
                          <Star className={`${getRatingColor(journal.rating)}`} size={16} />
                          <span className={`font-medium ${getRatingColor(journal.rating)}`}>
                            {journal.rating}/10
                          </span>
                        </div>
                      </div>
                      {journal.keywords.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {journal.keywords.map((keyword) => (
                            <span
                              key={keyword}
                              className="px-3 py-1 bg-evo-accent-500/20 rounded-full text-xs text-evo-accent-400"
                            >
                              {keyword}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {journal.completed && (
                    <div className="mb-3">
                      <div className="flex items-center space-x-2 text-sm text-evo-text-muted mb-1">
                        <CheckCircle className="text-evo-primary-400" size={14} />
                        <span>完成事项</span>
                      </div>
                      <p className="text-evo-text-secondary ml-6">{journal.completed}</p>
                    </div>
                  )}

                  {journal.resistance && (
                    <div className="mb-3">
                      <div className="flex items-center space-x-2 text-sm text-evo-text-muted mb-1">
                        <Target className="text-red-400" size={14} />
                        <span>遇到的阻力</span>
                      </div>
                      <p className="text-evo-text-secondary ml-6">{journal.resistance}</p>
                    </div>
                  )}

                  {journal.optimization && (
                    <div>
                      <div className="flex items-center space-x-2 text-sm text-evo-text-muted mb-1">
                        <Lightbulb className="text-evo-cyan-400" size={14} />
                        <span>优化方案</span>
                      </div>
                      <p className="text-evo-text-secondary ml-6">{journal.optimization}</p>
                    </div>
                  )}
                </EvolutionCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};
