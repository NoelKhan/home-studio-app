'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function LensCleaningPage() {
  const supplies = [
    { supply: 'Microfiber Cloth', use: 'Smudges, fingerprints' },
    { supply: 'Lens Pen', use: 'Spot cleaning' },
    { supply: 'Lens Wipes', use: 'Deep cleaning' },
    { supply: 'Air Blower', use: 'Dust removal' },
    { supply: 'Lens Solution', use: 'Stubborn marks' }
  ];

  const order = [
    { step: '1', action: 'Blow off loose dust' },
    { step: '2', action: 'Use lens pen brush' },
    { step: '3', action: 'Apply solution to cloth' },
    { step: '4', action: 'Circular motion clean' },
    { step: '5', action: 'Dry with clean cloth' }
  ];

  const tips = [
    'Never spray directly on lens',
    'Use dedicated lens cloths',
    'Clean from center outward',
    'Check both elements',
    'Clean rear element too',
    'Keep UV filter on lens',
    'Store caps on when not using',
    'Avoid touching glass'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔍 Lens Cleaning</h1>
        <p className="text-gray-400 mb-8">Maintain sharp optics</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">🧴 Supplies</h2>
            {supplies.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{s.supply}</span>
                <span className="text-gray-400">{s.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">📋 Cleaning Order</h2>
            {order.map((o, i) => (
              <div key={i} className="flex gap-3 text-sm mb-2">
                <span className="text-green-400 font-bold">{o.step}</span>
                <span className="text-gray-300">{o.action}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-blue-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Lens Care Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}