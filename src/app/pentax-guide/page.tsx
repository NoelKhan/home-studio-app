'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PentaxGuidePage() {
  const bodies = [
    { model: 'K-3 III', tier: 'APS-C flagship' },
    { model: 'K-1 II', tier: 'Full-frame DSLR' },
    { model: 'KF', tier: 'Weather-sealed entry' },
    { model: 'K-70', tier: 'Budget APS-C' },
    { model: '645D/Z', tier: 'Medium format' }
  ];

  const lenses = [
    { lens: 'FA 31mm f/1.8 Ltd', use: 'Legendary wide' },
    { lens: 'FA 43mm f/1.9 Ltd', use: 'Classic standard' },
    { lens: 'FA 77mm f/1.8 Ltd', use: 'Portrait legend' },
    { lens: 'DA* 50-135mm f/2.8', use: 'Portrait zoom' },
    { lens: 'DFA* 85mm f/1.4', use: 'Modern portrait' }
  ];

  const tips = [
    'DSLR commitment',
    'Weather sealed bodies',
    'Pixel shift resolution',
    'Astro tracer built-in',
    'Limited lenses special',
    'Value for money',
    'K-mount heritage',
    'Dedicated community'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📷 Pentax Guide</h1>
        <p className="text-gray-400 mb-8">DSLR dedication</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-lime-400">📸 Camera Bodies</h2>
            {bodies.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-lime-400">{b.model}</span>
                <span className="text-gray-500">{b.tier}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">🔭 Key Lenses</h2>
            {lenses.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{l.lens}</span>
                <span className="text-gray-500">{l.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-lime-900/50 to-green-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Pentax Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-lime-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}