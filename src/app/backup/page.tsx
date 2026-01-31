'use client';

import { useState } from 'react';
import Navigation from '@/components/Navigation';

export default function BackupPage() {
  const [importStatus, setImportStatus] = useState<string | null>(null);

  const exportData = () => {
    const data: Record<string, unknown> = {};
    
    // Collect all app data from localStorage
    const keys = [
      'home-studio-shoot-plans',
      'home-studio-current-plan',
      'home-studio-checklist',
      'home-studio-budget',
      'home-studio-session-notes',
      'theme'
    ];
    
    keys.forEach(key => {
      const value = localStorage.getItem(key);
      if (value) {
        try {
          data[key] = JSON.parse(value);
        } catch {
          data[key] = value;
        }
      }
    });

    // Create and download file
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `home-studio-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const importData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string);
        let count = 0;
        
        Object.entries(data).forEach(([key, value]) => {
          if (key.startsWith('home-studio-') || key === 'theme') {
            localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value));
            count++;
          }
        });
        
        setImportStatus(`✅ Successfully imported ${count} items! Refresh to see changes.`);
      } catch {
        setImportStatus('❌ Error: Invalid backup file');
      }
    };
    reader.readAsText(file);
  };

  const clearAllData = () => {
    if (confirm('Are you sure you want to clear ALL app data? This cannot be undone!')) {
      const keys = [
        'home-studio-shoot-plans',
        'home-studio-current-plan',
        'home-studio-checklist',
        'home-studio-budget',
        'home-studio-session-notes'
      ];
      keys.forEach(key => localStorage.removeItem(key));
      setImportStatus('🗑️ All data cleared! Refresh to start fresh.');
    }
  };

  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-2">📤 Export / Import</h1>
        <p className="text-gray-400 mb-8">Backup your shoot plans, settings, and notes</p>

        <div className="grid gap-6">
          {/* Export Section */}
          <div className="bg-gray-800 rounded-xl p-6">
            <h2 className="text-xl font-semibold mb-4">📦 Export Backup</h2>
            <p className="text-gray-400 mb-4">
              Download all your data as a JSON file. Includes shoot plans, checklist progress, budget items, and session notes.
            </p>
            <button
              onClick={exportData}
              className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-medium transition-colors"
            >
              Download Backup File
            </button>
          </div>

          {/* Import Section */}
          <div className="bg-gray-800 rounded-xl p-6">
            <h2 className="text-xl font-semibold mb-4">📥 Import Backup</h2>
            <p className="text-gray-400 mb-4">
              Restore your data from a previously exported backup file.
            </p>
            <label className="inline-block bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg font-medium cursor-pointer transition-colors">
              Choose Backup File
              <input
                type="file"
                accept=".json"
                onChange={importData}
                className="hidden"
              />
            </label>
            {importStatus && (
              <p className="mt-4 text-lg">{importStatus}</p>
            )}
          </div>

          {/* What's Included */}
          <div className="bg-gray-800 rounded-xl p-6">
            <h2 className="text-xl font-semibold mb-4">📋 What&apos;s Included</h2>
            <ul className="space-y-2 text-gray-300">
              <li>✓ Saved shoot plans and current plan</li>
              <li>✓ Checklist progress</li>
              <li>✓ Budget items and amounts</li>
              <li>✓ Session notes and logs</li>
              <li>✓ Theme preference</li>
            </ul>
          </div>

          {/* Danger Zone */}
          <div className="bg-red-900/30 border border-red-800 rounded-xl p-6">
            <h2 className="text-xl font-semibold mb-4 text-red-400">⚠️ Danger Zone</h2>
            <p className="text-gray-400 mb-4">
              Clear all app data and start fresh. Make sure to export a backup first!
            </p>
            <button
              onClick={clearAllData}
              className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg font-medium transition-colors"
            >
              Clear All Data
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
