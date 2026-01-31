'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CameraBagPage() {
  const bagTypes = [
    { type: 'Backpack', best: 'Heavy loads, hiking', comfort: 'High' },
    { type: 'Shoulder Bag', best: 'Quick access, urban', comfort: 'Medium' },
    { type: 'Sling', best: 'Minimal gear, fast access', comfort: 'Medium' },
    { type: 'Roller', best: 'Airports, heavy gear', comfort: 'Low carry' },
    { type: 'Insert', best: 'Use any bag', comfort: 'Varies' }
  ];

  const essentials = [
    { item: 'Camera Body', qty: '1-2' },
    { item: 'Lenses', qty: '2-4' },
    { item: 'Extra Batteries', qty: '2-3' },
    { item: 'Memory Cards', qty: '3+' },
    { item: 'Lens Cloth', qty: '1' },
    { item: 'Rocket Blower', qty: '1' }
  ];

  const tips = [
    'Pack heaviest items closest to back',
    'Keep frequently used items accessible',
    'Use rain cover in weather',
    'Don not overload your bag',
    'Consider weight for long shoots',
    'Label your bag with contact info'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎒 Camera Bag Guide</h1>
        <p className="text-gray-400 mb-8">Choose and pack the right bag</p>

        <h2 className="text-2xl font-bold mb-4">👜 Bag Types</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {bagTypes.map((b, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{b.type}</h3>
              <p className="text-sm text-cyan-400">Best: {b.best}</p>
              <p className="text-xs text-gray-400">Comfort: {b.comfort}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📦 Essentials Checklist</h2>
            {essentials.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{e.item}</span>
                <span className="text-green-400">{e.qty}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Packing Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}