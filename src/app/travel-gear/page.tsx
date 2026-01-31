'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function TravelGearPage() {
  const cameras = [
    { type: 'Full frame', pros: 'Quality, low light', cons: 'Weight, cost' },
    { type: 'APS-C', pros: 'Balance, compact', cons: 'Less low light' },
    { type: 'Mirrorless', pros: 'Light, quality', cons: 'Battery life' },
    { type: 'Compact', pros: 'Pocketable', cons: 'Less control' }
  ];

  const lenses = [
    { lens: '24-70mm', use: 'Versatile walk-around' },
    { lens: '16-35mm', use: 'Landscapes, architecture' },
    { lens: '70-200mm', use: 'Wildlife, portraits' },
    { lens: 'Fast prime', use: 'Low light, bokeh' },
    { lens: 'Travel zoom', use: 'One-lens solution' }
  ];

  const tips = [
    'Pack light, shoot more',
    'One body, 2-3 lenses',
    'Quality bag matters',
    'Extra batteries',
    'Plenty of cards',
    'Cleaning supplies',
    'Tripod vs flexibility',
    'Consider rental'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📸 Travel Gear</h1>
        <p className="text-gray-400 mb-8">Equipment selection</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">📷 Camera Options</h2>
            {cameras.map((c, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-indigo-400">{c.type}</div>
                <div className="text-gray-500">+ {c.pros} | - {c.cons}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">🔍 Lens Selection</h2>
            {lenses.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{l.lens}</span>
                <span className="text-gray-500">{l.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-900/50 to-violet-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Gear Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-indigo-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}