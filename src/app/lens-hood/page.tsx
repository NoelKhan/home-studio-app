'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function LensHoodPage() {
  const types = [
    { type: 'Petal/Tulip', use: 'Wide angle, standard' },
    { type: 'Cylindrical', use: 'Telephoto lenses' },
    { type: 'Square', use: 'Some telephotos' },
    { type: 'Rubber', use: 'Collapsible, travel' }
  ];

  const benefits = [
    { benefit: 'Reduces Flare', how: 'Blocks stray light' },
    { benefit: 'Increases Contrast', how: 'Less scattered light' },
    { benefit: 'Physical Protection', how: 'Bumps front element' },
    { benefit: 'Weather Shield', how: 'Blocks rain/snow' },
    { benefit: 'Better Color', how: 'Purer light' }
  ];

  const tips = [
    'Use hood whenever possible',
    'Proper orientation matters',
    'Petal hoods have up direction',
    'Reverse for storage',
    'Doesn\'t always help at night',
    'Blocks pop-up flash',
    'Buy OEM for best fit',
    'Essential for backlit scenes'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌟 Lens Hood</h1>
        <p className="text-gray-400 mb-8">Control light and protect lens</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📦 Hood Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{t.type}</span>
                <span className="text-gray-400">{t.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">✨ Benefits</h2>
            {benefits.map((b, i) => (
              <div key={i} className="mb-2">
                <span className="text-green-400 text-sm">{b.benefit}</span>
                <p className="text-xs text-gray-400">{b.how}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Hood Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}