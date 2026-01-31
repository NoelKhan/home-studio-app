'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function LensCarePage() {
  const routine = [
    { step: 'Blow dust off', frequency: 'Every use' },
    { step: 'Brush gently', frequency: 'As needed' },
    { step: 'Clean glass', frequency: 'When dirty' },
    { step: 'Check mount', frequency: 'Monthly' }
  ];

  const supplies = [
    { supply: 'Microfiber cloth', purpose: 'Glass cleaning' },
    { supply: 'Lens pen', purpose: 'Smudge removal' },
    { supply: 'Lens wipes', purpose: 'Travel cleaning' },
    { supply: 'UV filter', purpose: 'Protection' }
  ];

  const tips = [
    'Always use caps',
    'Blow before wiping',
    'Circular motions',
    'Check rear element too',
    'Store vertically',
    'Avoid temperature shock',
    'Keep UV filter on',
    'Check for fungus'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔭 Lens Care</h1>
        <p className="text-gray-400 mb-8">Protect your glass</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">📋 Routine</h2>
            {routine.map((r, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{r.step}</span>
                <span className="text-gray-400">{r.frequency}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">🛒 Supplies</h2>
            {supplies.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{s.supply}</span>
                <span className="text-gray-400">{s.purpose}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Lens Care Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}