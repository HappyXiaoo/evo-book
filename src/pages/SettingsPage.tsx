import { useState, useEffect, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Settings, Download, Upload, Trash2, Database, RefreshCw, CheckCircle, AlertTriangle } from 'lucide-react';
import type { AppState } from '../types';
import { getStoredData } from '../utils/storage';
import { downloadData, validateImportData, importData, clearAllData, formatDate, EXPORT_VERSION } from '../utils/dataExport';
import { EvolutionCard, GlowButton } from '../components';

interface SettingsPageProps {
  onRefresh: () => void;
}

export const SettingsPage = ({ onRefresh }: SettingsPageProps) => {
  const [data, setData] = useState<AppState | null>(null);
  const [importStatus, setImportStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [importMessage, setImportMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setData(getStoredData());
  }, []);

  const loadData = () => {
    setData(getStoredData());
    setImportStatus('idle');
    setImportMessage('');
  };

  const handleExport = () => {
    downloadData();
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const jsonData = JSON.parse(event.target?.result as string);
        
        if (!validateImportData(jsonData)) {
          setImportStatus('error');
          setImportMessage('数据格式不正确，请选择正确的进化书备份文件');
          return;
        }

        const confirmed = window.confirm('导入会覆盖当前本地数据，是否继续？');
        if (!confirmed) {
          setImportStatus('idle');
          setImportMessage('已取消导入');
          return;
        }

        const success = importData(jsonData);
        if (success) {
          setImportStatus('success');
          setImportMessage(`导入成功！版本: ${jsonData.version}，导出时间: ${formatDate(jsonData.exportTime)}`);
          onRefresh();
          loadData();
        } else {
          setImportStatus('error');
          setImportMessage('导入失败，请重试');
        }
      } catch (error) {
        setImportStatus('error');
        setImportMessage('无法解析文件，请选择有效的 JSON 文件');
      }
    };
    reader.readAsText(file);
  };

  const handleClearData = () => {
    const confirmed = window.confirm('确定要清空所有本地数据吗？该操作不可恢复，所有习惯、打卡记录和进化日志将被永久删除。');
    if (confirmed) {
      clearAllData();
      onRefresh();
      setData(getStoredData());
    }
  };

  const handleTriggerImport = () => {
    fileInputRef.current?.click();
  };

  if (!data) {
    return (
      <div className="flex items-center justify-center py-12">
        <RefreshCw className="text-evo-primary-400 animate-spin" size={32} />
      </div>
    );
  }

  const totalCheckins = data.records.reduce((sum, r) => sum + r.completedHabits.length, 0);
  const sortedRecords = [...data.records].sort((a, b) => b.date.localeCompare(a.date));
  const sortedJournals = [...data.journals].sort((a, b) => b.date.localeCompare(a.date));
  const lastCheckinDate = sortedRecords.length > 0 ? sortedRecords[0].date : null;
  const lastJournalDate = sortedJournals.length > 0 ? sortedJournals[0].date : null;

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-evo-accent-500 to-evo-cyan-400 flex items-center justify-center">
          <Settings className="text-white" size={24} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-evo-text-primary">数据管理</h2>
          <p className="text-sm text-evo-text-muted">管理你的进化书数据</p>
        </div>
      </div>

      <EvolutionCard className="p-6">
        <div className="flex items-center space-x-2 mb-6">
          <Database className="text-evo-cyan-400" size={20} />
          <h3 className="font-semibold text-evo-text-primary">数据概览</h3>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 bg-white/5 rounded-xl text-center">
            <div className="text-xl font-bold text-evo-primary-400">{data.habits.length}</div>
            <div className="text-xs text-evo-text-muted mt-1">习惯数量</div>
          </div>
          <div className="p-3 bg-white/5 rounded-xl text-center">
            <div className="text-xl font-bold text-evo-cyan-400">{totalCheckins}</div>
            <div className="text-xs text-evo-text-muted mt-1">总打卡次数</div>
          </div>
          <div className="p-3 bg-white/5 rounded-xl text-center">
            <div className="text-xl font-bold text-evo-accent-400">{data.journals.length}</div>
            <div className="text-xs text-evo-text-muted mt-1">进化日志</div>
          </div>
          <div className="p-3 bg-white/5 rounded-xl text-center">
            <div className="text-sm font-bold text-evo-reward-400">
              {lastCheckinDate ? formatDate(lastCheckinDate) : '暂无'}
            </div>
            <div className="text-xs text-evo-text-muted mt-1">最近打卡</div>
          </div>
        </div>

        <div className="mt-3 p-3 bg-white/5 rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-evo-text-muted">最近日志</div>
              <div className="text-sm font-bold text-evo-primary-400">
                {lastJournalDate ? formatDate(lastJournalDate) : '暂无'}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 p-4 bg-evo-bg-600/50 rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-evo-text-muted">当前数据版本</div>
              <div className="font-semibold text-evo-text-primary">v{EXPORT_VERSION}</div>
            </div>
            <button
              onClick={loadData}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              title="刷新数据"
            >
              <RefreshCw className="text-evo-text-muted hover:text-evo-text-primary" size={20} />
            </button>
          </div>
        </div>
      </EvolutionCard>

      <EvolutionCard className="p-6">
        <div className="flex items-center space-x-2 mb-6">
          <Download className="text-evo-primary-400" size={20} />
          <h3 className="font-semibold text-evo-text-primary">导出数据</h3>
        </div>

        <div className="p-4 bg-evo-bg-600/50 rounded-xl mb-4">
          <p className="text-evo-text-secondary text-sm">
            将你的所有习惯、打卡记录和进化日志导出为 JSON 文件，方便备份或迁移到其他设备。
          </p>
        </div>

        <GlowButton onClick={handleExport} className="w-full">
          <Download size={20} />
          <span>导出进化书数据</span>
        </GlowButton>

        <p className="text-xs text-evo-text-muted mt-3 text-center">
          导出的文件格式：evolution-book-backup-日期.json
        </p>
      </EvolutionCard>

      <EvolutionCard className="p-6">
        <div className="flex items-center space-x-2 mb-6">
          <Upload className="text-evo-cyan-400" size={20} />
          <h3 className="font-semibold text-evo-text-primary">导入数据</h3>
        </div>

        <div className="p-4 bg-evo-bg-600/50 rounded-xl mb-4">
          <p className="text-evo-text-secondary text-sm">
            导入之前导出的进化书数据文件。导入会覆盖当前所有本地数据，请确保已备份。
          </p>
        </div>

        <GlowButton variant="accent" onClick={handleTriggerImport} className="w-full">
          <Upload size={20} />
          <span>选择备份文件</span>
        </GlowButton>

        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          onChange={handleFileSelect}
          className="hidden"
        />

        <AnimatePresence>
          {importStatus !== 'idle' && (
            <div
              className={`mt-4 p-4 rounded-xl flex items-start space-x-3 ${
                importStatus === 'success'
                  ? 'bg-evo-primary-500/20 border border-evo-primary-500/30'
                  : 'bg-red-500/20 border border-red-500/30'
              }`}
            >
              {importStatus === 'success' ? (
                <CheckCircle className="text-evo-primary-400 flex-shrink-0" size={20} />
              ) : (
                <AlertTriangle className="text-red-400 flex-shrink-0" size={20} />
              )}
              <p className={importStatus === 'success' ? 'text-evo-primary-400' : 'text-red-400'}>
                {importMessage}
              </p>
            </div>
          )}
        </AnimatePresence>
      </EvolutionCard>

      <EvolutionCard className="p-6">
        <div className="flex items-center space-x-2 mb-6">
          <Trash2 className="text-red-400" size={20} />
          <h3 className="font-semibold text-evo-text-primary">清空数据</h3>
        </div>

        <div className="p-4 bg-red-500/10 rounded-xl border border-red-500/20 mb-4">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="text-red-400 flex-shrink-0" size={20} />
            <div>
              <p className="text-red-400 font-medium mb-1">警告：此操作不可恢复</p>
              <p className="text-evo-text-secondary text-sm">
                清空所有本地数据将永久删除你的所有习惯、打卡记录和进化日志。请在操作前确保已导出备份。
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={handleClearData}
          className="w-full py-3 px-4 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-xl font-medium transition-all flex items-center justify-center space-x-2"
        >
          <Trash2 size={20} />
          <span>清空所有本地数据</span>
        </button>
      </EvolutionCard>

      <div className="text-center py-4">
        <p className="text-xs text-evo-text-muted">
          所有数据仅存储在本地浏览器中，不会上传到云端
        </p>
      </div>
    </div>
  );
}
