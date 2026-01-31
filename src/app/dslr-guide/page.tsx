'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function DSLRGuidePage() {
  const advantages = [
    { advantage: 'Battery life', benefit: 'OVF uses less power' },
    { advantage: 'Optical viewfinder', benefit: 'No lag, natural' },
    { advantage: 'Lens selection', benefit: 'Decades of options' },
    { advantage: 'Ergonomics', benefit: 'Larger, comfortable' },
    { advantage: 'Value', benefit: 'Lower used prices' }
  ];

  const considerations = [
    { item: 'Size/weight', note: 'Mirror box adds bulk' },
    { item: 'Autofocus', note: 'Phase detect limited' },
    { item: 'Video AF', note: 'Usually inferior' },
    { item: 'Future support', note: 'Less development' },
    { item: 'Mechanical wear', note: 'Mirror mechanism' }
  ];

  const tips = [
    'Still excellent choice',
    'Great used values',
    'Legacy lens paradise',
    'Proven reliability',
    'OVF for sports',
    'Battery marathon',
    'Weather sealed options',
    'Professional backup'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📷 DSLR Guide</h1>
        <p className="text-gray-400 mb-8">Traditional excellence</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">✅ Advantages</h2>
            {advantages.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{a.advantage}</span>
                <span className="text-gray-500">{a.benefit}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">⚖️ Considerations</h2>
            {considerations.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{c.item}</span>
                <span className="text-gray-500">{c.note}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 DSLR Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}