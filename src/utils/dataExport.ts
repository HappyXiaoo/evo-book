import type { AppState } from '../types';
import { getStoredData, saveData } from './storage';

export const EXPORT_VERSION = '1.0.0';

export interface ExportData {
  version: string;
  exportTime: string;
  habits: AppState['habits'];
  records: AppState['records'];
  journals: AppState['journals'];
}

export const exportData = (): ExportData => {
  const data = getStoredData();
  return {
    version: EXPORT_VERSION,
    exportTime: new Date().toISOString(),
    habits: data.habits,
    records: data.records,
    journals: data.journals,
  };
};

export const downloadData = (): void => {
  const data = exportData();
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  const dateStr = new Date().toISOString().split('T')[0];
  a.download = `evolution-book-backup-${dateStr}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

export const validateImportData = (data: unknown): data is ExportData => {
  if (!data || typeof data !== 'object') return false;
  const d = data as ExportData;
  return (
    typeof d.version === 'string' &&
    typeof d.exportTime === 'string' &&
    Array.isArray(d.habits) &&
    Array.isArray(d.records) &&
    Array.isArray(d.journals)
  );
};

export const importData = (data: ExportData): boolean => {
  try {
    saveData({
      habits: data.habits,
      records: data.records,
      journals: data.journals,
    });
    return true;
  } catch {
    return false;
  }
};

export const clearAllData = (): void => {
  localStorage.removeItem('evolution-book-data');
};

export const formatDate = (dateStr: string): string => {
  try {
    const date = new Date(dateStr);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '未知';
  }
};
