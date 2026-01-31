'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MirrorlessGuidePage() {
  const advantages = [
    { advantage: 'Size/weight', benefit: 'Lighter systems' },
    { advantage: 'Electronic viewfinder', benefit: 'Exposure preview' },
    { advantage: 'Autofocus speed', benefit: 'Eye/subject tracking' },
    { advantage: 'Silent shooting', benefit: 'Electronic shutter' },
    { advantage: 'Video features', benefit: 'Better hybrid' }
  ];

  const considerations = [
    { item: 'Battery life', note: 'Carry extras' },
    { item: 'EVF lag', note: 'Minimal on new bodies' },
    { item: 'Lens selection', note: 'Growing rapidly' },
    { item: 'Overheating', note: 'Video concern' },
    { item: 'Cost', note: 'Can be higher' }
  ];

  const tips = [
    'The future of cameras',
    'Eye AF revolutionary',
    'Smaller but capable',
    'Great for video',
    'Adapt legacy lenses',
    'EVF customizable',
    'Silent shooting useful',
    'IBIS common now'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📷 Mirrorless Guide</h1>
        <p className="text-gray-400 mb-8">Modern camera systems</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">✅ Advantages</h2>
            {advantages.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{a.advantage}</span>
                <span className="text-gray-500">{a.benefit}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">⚖️ Considerations</h2>
            {considerations.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{c.item}</span>
                <span className="text-gray-500">{c.note}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-emerald-900/50 to-green-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Mirrorless Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-emerald-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}