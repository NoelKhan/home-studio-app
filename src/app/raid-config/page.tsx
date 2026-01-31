'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function RAIDConfigPage() {
  const levels = [
    { level: 'RAID 0', drives: '2+', space: '100%', protection: 'None' },
    { level: 'RAID 1', drives: '2', space: '50%', protection: '1 drive failure' },
    { level: 'RAID 5', drives: '3+', space: '(n-1)/n', protection: '1 drive failure' },
    { level: 'RAID 6', drives: '4+', space: '(n-2)/n', protection: '2 drive failures' },
    { level: 'RAID 10', drives: '4+', space: '50%', protection: '1 per mirror' }
  ];

  const recommendations = [
    { use: 'Photo Editing', raid: 'RAID 0/1', why: 'Speed + backup elsewhere' },
    { use: 'Primary Storage', raid: 'RAID 5', why: 'Good balance' },
    { use: 'Critical Archive', raid: 'RAID 6/10', why: 'Maximum safety' },
    { use: 'NAS Home', raid: 'RAID 1 or SHR', why: 'Simple redundancy' }
  ];

  const tips = [
    'RAID is not a backup',
    'Use same size drives',
    'Monitor drive health',
    'Replace failed drives immediately',
    'Keep spare drives on hand',
    'Test rebuild process',
    'Consider hot spares',
    'Still maintain offsite backup'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💿 RAID Config</h1>
        <p className="text-gray-400 mb-8">Redundant storage configuration</p>

        <h2 className="text-2xl font-bold mb-4">📊 RAID Levels</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {levels.map((l, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{l.level}</h3>
              <p className="text-sm text-gray-400">Drives: {l.drives}</p>
              <p className="text-xs text-cyan-400">Space: {l.space}</p>
              <p className="text-xs text-green-400">Protection: {l.protection}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">✅ Recommendations</h2>
            {recommendations.map((r, i) => (
              <div key={i} className="mb-2">
                <span className="text-purple-400 font-semibold">{r.use}: {r.raid}</span>
                <p className="text-xs text-gray-400">{r.why}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 RAID Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}