'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ArtFairsPage() {
  const major = [
    { fair: 'Photo London', type: 'International' },
    { fair: 'Paris Photo', type: 'Prestigious' },
    { fair: 'AIPAD', type: 'US-focused' },
    { fair: 'Unseen Amsterdam', type: 'Contemporary' }
  ];

  const costs = [
    { expense: 'Booth fee', range: '$2,000-10,000+' },
    { expense: 'Travel/lodging', range: '$500-2,000' },
    { expense: 'Printing/framing', range: '$1,000-5,000' },
    { expense: 'Marketing', range: '$200-500' }
  ];

  const tips = [
    'Start with local fairs',
    'Budget carefully',
    'Booth design matters',
    'Network actively',
    'Collect contacts',
    'Follow up after',
    'Be present at booth',
    'Bring business cards'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎪 Art Fairs</h1>
        <p className="text-gray-400 mb-8">Exhibit and sell at fairs</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">🌍 Major Fairs</h2>
            {major.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{m.fair}</span>
                <span className="text-gray-400">{m.type}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">💰 Typical Costs</h2>
            {costs.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{c.expense}</span>
                <span className="text-gray-400">{c.range}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-violet-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Art Fair Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-violet-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}