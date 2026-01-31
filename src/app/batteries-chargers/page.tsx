'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function BatteriesChargersPage() {
  const batteryTypes = [
    { type: 'OEM batteries', pros: 'Reliable, warranty safe', cons: 'Expensive' },
    { type: 'Third party', pros: 'Affordable', cons: 'Variable quality' },
    { type: 'USB-C charging', pros: 'Charge anywhere', cons: 'Slower' },
    { type: 'Battery grips', pros: 'Double capacity', cons: 'Adds bulk' }
  ];

  const tips_battery = [
    { tip: 'Carry spares', why: 'Never run out' },
    { tip: 'Rotate batteries', why: 'Even wear' },
    { tip: 'Store partial charge', why: 'Preserves lifespan' },
    { tip: 'Keep warm', why: 'Cold reduces capacity' },
    { tip: 'Check contacts', why: 'Clean for good connection' }
  ];

  const tips = [
    'OEM for critical work',
    'Wasabi/Neewer decent 3rd party',
    'Dual chargers are useful',
    'Car charger for road trips',
    'Airplane rules: carry-on only',
    'Label charged vs empty',
    'Cold weather = less shots',
    'USB-C cameras charge easy'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔋 Batteries & Chargers</h1>
        <p className="text-gray-400 mb-8">Power management</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">🔋 Battery Types</h2>
            {batteryTypes.map((b, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-yellow-400">{b.type}</div>
                <div className="text-gray-500">✓ {b.pros} • ✗ {b.cons}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">⚡ Care Tips</h2>
            {tips_battery.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{t.tip}</span>
                <span className="text-gray-500">{t.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Power Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-yellow-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}