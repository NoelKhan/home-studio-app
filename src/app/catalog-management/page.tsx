'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CatalogManagementPage() {
  const strategies = [
    { strategy: 'Single catalog', best: 'Simpler, searchable' },
    { strategy: 'Year-based', best: 'Manageable size' },
    { strategy: 'Project-based', best: 'Portability' },
    { strategy: 'Hybrid', best: 'Best of both' }
  ];

  const maintenance = [
    { task: 'Optimize catalog', frequency: 'Monthly' },
    { task: 'Backup catalog file', frequency: 'Daily/weekly' },
    { task: 'Remove missing files', frequency: 'As needed' },
    { task: 'Merge catalogs', frequency: 'Yearly cleanup' }
  ];

  const tips = [
    'Consistent folder structure',
    'Date-based import folders',
    'Rename files on import',
    'Keep catalog on SSD',
    'Regular optimization',
    'Backup catalog separately',
    'Use smart collections',
    'Preview size balance'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📚 Catalog Management</h1>
        <p className="text-gray-400 mb-8">Organize your photo library</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">📊 Strategies</h2>
            {strategies.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{s.strategy}</span>
                <span className="text-gray-400">{s.best}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">🔧 Maintenance</h2>
            {maintenance.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{m.task}</span>
                <span className="text-gray-400">{m.frequency}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-violet-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Catalog Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-violet-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}