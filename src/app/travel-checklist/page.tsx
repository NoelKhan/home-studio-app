'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function TravelChecklistPage() {
  const essentials = [
    { item: 'Camera bodies', qty: '1-2' },
    { item: 'Lenses', qty: '2-4 based on trip' },
    { item: 'Batteries', qty: '3-4 minimum' },
    { item: 'Memory cards', qty: 'Double capacity' }
  ];

  const accessories = [
    { item: 'Charger + cables', check: 'With adapter' },
    { item: 'Cleaning kit', check: 'Compact version' },
    { item: 'Tripod/gorillapod', check: 'If needed' },
    { item: 'Filters', check: 'ND, polarizer' }
  ];

  const tips = [
    'Carry-on cameras always',
    'Backup storage option',
    'Insurance documents',
    'Research power plugs',
    'Consider theft risk',
    'Weather protection',
    'Label your gear',
    'Print gear list'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">✈️ Travel Checklist</h1>
        <p className="text-gray-400 mb-8">Never forget essential gear</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">📷 Essentials</h2>
            {essentials.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{e.item}</span>
                <span className="text-gray-400">{e.qty}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-lime-400">🧰 Accessories</h2>
            {accessories.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-lime-400">{a.item}</span>
                <span className="text-gray-400">{a.check}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-lime-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Travel Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}