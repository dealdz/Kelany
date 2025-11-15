import React, { useState, useRef } from 'react';
import { Database, Upload, Link2, Sun, Moon } from 'lucide-react';
import { useAppContext } from '../hooks/useAppContext';
import { useLocale } from '../hooks/useLocale';
import PageHeader from './shared/PageHeader';
import Card from './shared/Card';

const Settings: React.FC = () => {
  const { clearAllData, resetData, restoreData, warehouses, items, orders, transactions, theme, setTheme } = useAppContext();
  const { t, language, setLanguage } = useLocale();
  const [backupMessage, setBackupMessage] = useState('');
  const [restoreMessage, setRestoreMessage] = useState('');
  const [syncMessage, setSyncMessage] = useState('');
  const [clearMessage, setClearMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleClearData = () => {
    if (window.confirm(t('confirm.clear'))) {
        clearAllData();
        setClearMessage(t('settings.clearSuccess'));
        setTimeout(() => setClearMessage(''), 3000);
    }
  };
  
  const handleResetData = () => {
      if (window.confirm(t('confirm.reset'))) {
          resetData();
      }
  };

  const handleCreateBackup = () => {
    const dataToBackup = {
      warehouses,
      items,
      orders,
      transactions,
    };
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(JSON.stringify(dataToBackup, null, 2))}`;
    const link = document.createElement("a");
    link.href = jsonString;
    link.download = `stockpilot_backup_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    setBackupMessage(t('settings.backupSuccess'));
    setTimeout(() => setBackupMessage(''), 3000);
  };

  const handleRestoreBackup = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const text = e.target?.result;
          if (typeof text === 'string') {
            const data = JSON.parse(text);
            restoreData(data);
            setRestoreMessage(t('settings.restoreSuccess'));
            setTimeout(() => setRestoreMessage(''), 3000);
          }
        } catch (error) {
          alert('Failed to parse backup file. It might be corrupted.');
          console.error("Restore error:", error);
        }
      };
      reader.readAsText(file);
    }
     // Reset file input
    if(fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  };

  return (
    <div>
      <PageHeader title={t('settings.title')} />
      <div className="space-y-6">
        <Card>
          <h2 className="text-xl font-semibold mb-4">{t('settings.appearance')}</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border dark:border-gray-700 rounded-lg">
              <div>
                <h3 className="font-medium">{t('settings.theme')}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{t('settings.themeDesc')}</p>
              </div>
              <div className="flex rounded-lg bg-gray-200 dark:bg-gray-700 p-1">
                  <button 
                    onClick={() => setTheme('light')} 
                    className={`px-3 py-1 text-sm font-medium rounded-md flex items-center gap-2 transition-colors ${theme === 'light' ? 'bg-white dark:bg-dark-surface shadow' : ''}`}>
                      <Sun size={16} /> {t('settings.lightMode')}
                  </button>
                  <button 
                    onClick={() => setTheme('dark')} 
                    className={`px-3 py-1 text-sm font-medium rounded-md flex items-center gap-2 transition-colors ${theme === 'dark' ? 'bg-white dark:bg-dark-surface shadow' : ''}`}>
                      <Moon size={16} /> {t('settings.darkMode')}
                  </button>
              </div>
            </div>
             <div className="flex items-center justify-between p-4 border dark:border-gray-700 rounded-lg">
              <div>
                <h3 className="font-medium">{t('settings.language')}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{t('settings.languageDesc')}</p>
              </div>
              <div className="flex rounded-lg bg-gray-200 dark:bg-gray-700 p-1">
                  <button onClick={() => setLanguage('en')} className={`px-3 py-1 text-sm font-medium rounded-md ${language === 'en' ? 'bg-white dark:bg-dark-surface shadow' : ''}`}>EN</button>
                  <button onClick={() => setLanguage('ar')} className={`px-3 py-1 text-sm font-medium rounded-md ${language === 'ar' ? 'bg-white dark:bg-dark-surface shadow' : ''}`}>AR</button>
              </div>
            </div>
          </div>
        </Card>
        <Card>
            <h2 className="text-xl font-semibold mb-4">{t('settings.dataManagement')}</h2>
            <div className="space-y-4">
                 <div className="p-4 border dark:border-gray-700 rounded-lg">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="font-medium">{t('settings.backup')}</h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{t('settings.backupDesc')}</p>
                        </div>
                        <button onClick={handleCreateBackup} className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition flex items-center">
                            <Database className="w-4 h-4 me-2"/>{t('settings.backupButton')}
                        </button>
                    </div>
                    {backupMessage && <p className="text-sm text-green-500 mt-2">{backupMessage}</p>}
                </div>
                 <div className="p-4 border dark:border-gray-700 rounded-lg">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="font-medium">{t('settings.restore')}</h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{t('settings.restoreDesc')}</p>
                        </div>
                        <input type="file" accept=".json" onChange={handleRestoreBackup} className="hidden" ref={fileInputRef} />
                        <button onClick={() => fileInputRef.current?.click()} className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition flex items-center">
                            <Upload className="w-4 h-4 me-2"/>{t('settings.restoreButton')}
                        </button>
                    </div>
                     {restoreMessage && <p className="text-sm text-green-500 mt-2">{restoreMessage}</p>}
                </div>
                <div className="flex items-center justify-between p-4 border border-yellow-500/50 dark:border-yellow-500/30 rounded-lg">
                  <div>
                    <h3 className="font-medium">{t('settings.reset')}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{t('settings.resetDesc')}</p>
                  </div>
                  <button onClick={handleResetData} className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition">
                    {t('settings.resetButton')}
                  </button>
                </div>
                <div className="flex items-center justify-between p-4 border border-red-500/50 dark:border-red-500/30 rounded-lg">
                  <div>
                    <h3 className="font-medium text-red-600 dark:text-red-500">{t('settings.clear')}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{t('settings.clearDesc')}</p>
                    {clearMessage && <p className="text-sm text-green-500 mt-2">{clearMessage}</p>}
                  </div>
                  <button onClick={handleClearData} className="bg-error text-white px-4 py-2 rounded-lg hover:opacity-90 transition">
                    {t('settings.clearButton')}
                  </button>
                </div>
            </div>
        </Card>
        <Card>
          <h2 className="text-xl font-semibold mb-4">{t('settings.integrations')}</h2>
           <div className="p-4 border dark:border-gray-700 rounded-lg">
                <h3 className="font-medium">{t('settings.googleSheets')}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{t('settings.googleSheetsDesc')}</p>
                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2 rtl:sm:space-x-reverse">
                    <input type="text" placeholder={t('settings.googleSheetsPlaceholder')} className="flex-grow p-2 border rounded-md bg-light-surface dark:bg-dark-background" />
                    <button onClick={() => {
                        setSyncMessage(t('settings.syncAlert'));
                        setTimeout(() => setSyncMessage(''), 7000);
                    }} className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-focus transition flex items-center justify-center">
                        <Link2 className="w-4 h-4 me-2" />{t('settings.syncButton')}
                    </button>
                </div>
                {syncMessage && <p className="text-sm text-primary dark:text-gray-200 mt-2">{syncMessage}</p>}
           </div>
        </Card>
      </div>
    </div>
  );
};

export default Settings;