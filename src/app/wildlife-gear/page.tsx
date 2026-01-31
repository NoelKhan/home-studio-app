'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function WildlifeGearPage() {
  const lenses = [
    { lens: '100-400mm', use: 'Versatile, safari' },
    { lens: '150-600mm', use: 'Budget super tele' },
    { lens: '200-600mm', use: 'Premium zoom' },
    { lens: '500mm f/4', use: 'Pro prime' },
    { lens: '600mm f/4', use: 'Ultimate reach' }
  ];

  const accessories = [
    { item: 'Gimbal head', use: 'Heavy lens support' },
    { item: 'Bean bag', use: 'Vehicle window' },
    { item: 'Blind/hide', use: 'Concealment' },
    { item: 'Teleconverter', use: 'Extra reach' },
    { item: 'Camo cover', use: 'Gear concealment' }
  ];

  const tips = [
    'Reach matters most',
    'Rent before buying',
    'Gimbal for big glass',
    'Bean bag essential',
    'Weather sealing helps',
    'Fast AF body',
    'Good high ISO',
    'Comfortable hiking gear'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📷 Wildlife Gear</h1>
        <p className="text-gray-400 mb-8">Equipment essentials</p>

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
          <h2 className="text-xl font-bold mb-4">💡 Gear Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-violet-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}