'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotoBackupPage() {
  const strategy = [
    { rule: '3 copies', why: 'Minimum redundancy' },
    { rule: '2 different media', why: 'Different failure modes' },
    { rule: '1 offsite', why: 'Disaster recovery' },
    { rule: 'Verify backups', why: 'Test restoration' }
  ];

  const solutions = [
    { solution: 'External SSD', pros: 'Fast, portable' },
    { solution: 'NAS storage', pros: 'Networked, RAID' },
    { solution: 'Cloud backup', pros: 'Offsite, automatic' },
    { solution: 'LTO tape', pros: 'Archival, long-term' }
  ];

  const tips = [
    '3-2-1 backup rule',
    'Automate everything',
    'Test restore regularly',
    'Include catalog files',
    'Backup RAW originals',
    'Multiple cloud services',
    'Encrypt sensitive data',
    'Document your system'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💾 Photo Backup</h1>
        <p className="text-gray-400 mb-8">Protect your work</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">📋 3-2-1 Strategy</h2>
            {strategy.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{s.rule}</span>
                <span className="text-gray-400">{s.why}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">💿 Solutions</h2>
            {solutions.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{s.solution}</span>
                <span className="text-gray-400">{s.pros}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-emerald-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Backup Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-emerald-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}