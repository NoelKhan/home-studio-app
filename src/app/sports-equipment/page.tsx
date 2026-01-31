'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SportsEquipmentPage() {
  const lenses = [
    { lens: '70-200mm f/2.8', use: 'Versatile, sidelines' },
    { lens: '100-400mm', use: 'Reach, field sports' },
    { lens: '150-600mm', use: 'Wildlife, far sports' },
    { lens: '300mm f/2.8', use: 'Pro, low light' },
    { lens: '400mm f/2.8', use: 'Pro, ultimate reach' }
  ];

  const accessories = [
    { item: 'Monopod', use: 'Support long lenses' },
    { item: 'Fast CF/SD cards', use: 'Buffer clearing' },
    { item: 'Second body', use: 'Different lens ready' },
    { item: 'Rain cover', use: 'Weather protection' },
    { item: 'Battery grip', use: 'Extended shooting' }
  ];

  const tips = [
    'Rent before buying',
    'Fast glass essential',
    'Monopod saves fatigue',
    'Multiple cards',
    'Weather seal important',
    'Fast AF body',
    'Budget for insurance',
    'Backup everything'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📷 Sports Equipment</h1>
        <p className="text-gray-400 mb-8">Gear for the game</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">🔭 Lenses</h2>
            {lenses.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{l.lens}</span>
                <span className="text-gray-500">{l.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">🔧 Accessories</h2>
            {accessories.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{a.item}</span>
                <span className="text-gray-500">{a.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-violet-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Equipment Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-violet-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}