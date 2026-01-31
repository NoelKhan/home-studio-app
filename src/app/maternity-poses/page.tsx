'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MaternityPosesPage() {
  const classic = [
    { pose: 'Hands on belly', look: 'Timeless' },
    { pose: 'Silhouette', look: 'Dramatic' },
    { pose: 'Partner behind', look: 'Connected' },
    { pose: 'Flowing fabric', look: 'Ethereal' }
  ];

  const timing = [
    { week: '28-32 weeks', reason: 'Ideal bump size' },
    { week: '33-36 weeks', reason: 'Still comfortable' },
    { week: 'Before 28', reason: 'May be too early' },
    { week: 'After 37', reason: 'May be uncomfortable' }
  ];

  const tips = [
    'Book at 7 months',
    'Flowing dresses flatter',
    'Natural light preferred',
    'Include partner/siblings',
    'Comfort is priority',
    'Have snacks ready',
    'Breaks as needed',
    'Hands frame the belly'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🤰 Maternity Poses</h1>
        <p className="text-gray-400 mb-8">Celebrate the bump</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">📸 Classic Poses</h2>
            {classic.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{p.pose}</span>
                <span className="text-gray-400">{p.look}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">📅 Best Timing</h2>
            {timing.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{t.week}</span>
                <span className="text-gray-400">{t.reason}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/50 to-violet-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Maternity Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}