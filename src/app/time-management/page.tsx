'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function TimeManagementPage() {
  const timeBlocks = [
    { block: 'Creative Work', when: 'Peak energy hours', tasks: 'Shooting, editing' },
    { block: 'Admin', when: 'Low energy hours', tasks: 'Email, invoicing' },
    { block: 'Marketing', when: 'Scheduled daily', tasks: 'Social media, networking' },
    { block: 'Learning', when: 'Scheduled weekly', tasks: 'Tutorials, practice' }
  ];

  const techniques = [
    { technique: 'Pomodoro', desc: '25 min focus, 5 min break' },
    { technique: 'Time Blocking', desc: 'Schedule specific tasks' },
    { technique: 'Batch Processing', desc: 'Group similar tasks' },
    { technique: 'Two-Minute Rule', desc: 'Do quick tasks immediately' }
  ];

  const tips = [
    'Track time to understand usage',
    'Protect creative time fiercely',
    'Automate repetitive tasks',
    'Say no to protect boundaries',
    'Schedule breaks intentionally',
    'Review weekly, adjust monthly'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⏰ Time Management</h1>
        <p className="text-gray-400 mb-8">Work smarter, not just harder</p>

        <h2 className="text-2xl font-bold mb-4">📊 Time Blocks</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {timeBlocks.map((t, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{t.block}</h3>
              <p className="text-sm text-cyan-400">When: {t.when}</p>
              <p className="text-xs text-gray-400">Tasks: {t.tasks}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🔧 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="mb-3">
                <span className="text-cyan-400 font-semibold">{t.technique}</span>
                <p className="text-sm text-gray-400">{t.desc}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Time Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}