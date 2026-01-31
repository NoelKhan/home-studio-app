'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FineArtPhotoPage() {
  const characteristics = [
    { trait: 'Personal vision', meaning: 'Your unique perspective' },
    { trait: 'Emotional impact', meaning: 'Evokes feelings' },
    { trait: 'Intentionality', meaning: 'Deliberate choices' },
    { trait: 'Cohesive body', meaning: 'Connected series' },
    { trait: 'Technical excellence', meaning: 'Craft mastery' }
  ];

  const markets = [
    { market: 'Gallery shows', approach: 'Submit to galleries' },
    { market: 'Art fairs', approach: 'Apply to participate' },
    { market: 'Print sales', approach: 'Online/local' },
    { market: 'Commissions', approach: 'Custom work' },
    { market: 'Publications', approach: 'Art magazines' }
  ];

  const tips = [
    'Develop unique voice',
    'Create cohesive series',
    'Focus on concept',
    'Master your craft',
    'Study art history',
    'Write artist statement',
    'Build collector relationships',
    'Quality over quantity'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎨 Fine Art Photography</h1>
        <p className="text-gray-400 mb-8">Photography as art</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">✨ Characteristics</h2>
            {characteristics.map((c, i) => (
              <div key={i} className="mb-2">
                <span className="text-violet-400">{c.trait}</span>
                <p className="text-xs text-gray-400">{c.meaning}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">💰 Markets</h2>
            {markets.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{m.market}</span>
                <span className="text-gray-400">{m.approach}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-violet-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Fine Art Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-violet-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}