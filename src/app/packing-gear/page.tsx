'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PackingGearPage() {
  const carryOn = [
    { item: 'Camera bodies', reason: 'Never check' },
    { item: 'Lenses', reason: 'Fragile, valuable' },
    { item: 'Laptop + drives', reason: 'Data protection' },
    { item: 'Batteries', reason: 'Lithium rules' }
  ];

  const checked = [
    { item: 'Tripod', reason: 'Too bulky for carry-on' },
    { item: 'Light stands', reason: 'Can\'t carry' },
    { item: 'Chargers/cables', reason: 'Not fragile' },
    { item: 'Cleaning supplies', reason: 'Liquids' }
  ];

  const tips = [
    'Use padded camera insert',
    'List everything photographically',
    'Carry insurance docs',
    'Know TSA regulations',
    'Remove batteries for flight',
    'Use compression bags',
    'Balance weight',
    'Label all bags'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🧳 Packing Gear</h1>
        <p className="text-gray-400 mb-8">Travel smart with gear</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">✈️ Carry-On</h2>
            {carryOn.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{c.item}</span>
                <span className="text-gray-400">{c.reason}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">📦 Checked</h2>
            {checked.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{c.item}</span>
                <span className="text-gray-400">{c.reason}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Packing Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}