'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function VisualBalancePage() {
  const types = [
    { type: 'Symmetrical', feel: 'Formal, stable' },
    { type: 'Asymmetrical', feel: 'Dynamic, interesting' },
    { type: 'Radial', feel: 'Centered, focused' },
    { type: 'Mosaic', feel: 'Complex, busy' }
  ];

  const factors = [
    { factor: 'Size', weight: 'Larger = heavier' },
    { factor: 'Color', weight: 'Bright/warm heavier' },
    { factor: 'Position', weight: 'Away from center heavier' },
    { factor: 'Contrast', weight: 'High contrast heavier' }
  ];

  const tips = [
    'Balance doesn\'t mean center',
    'Small can balance large',
    'Color has visual weight',
    'Contrast draws eye',
    'Asymmetry more dynamic',
    'Negative space balances',
    'Trust your instinct',
    'Crop to improve balance'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⚖️ Visual Balance</h1>
        <p className="text-gray-400 mb-8">Weight and equilibrium</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">📋 Balance Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{t.type}</span>
                <span className="text-gray-400">{t.feel}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">⚖️ Weight Factors</h2>
            {factors.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{f.factor}</span>
                <span className="text-gray-400">{f.weight}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Balance Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-pink-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}