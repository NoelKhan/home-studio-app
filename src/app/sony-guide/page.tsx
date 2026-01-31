'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SonyGuidePage() {
  const bodies = [
    { model: 'A7R V', tier: 'High-res pro' },
    { model: 'A7 IV', tier: 'Hybrid champion' },
    { model: 'A7C II', tier: 'Compact full-frame' },
    { model: 'A9 III', tier: 'Speed king' },
    { model: 'A6700', tier: 'APS-C flagship' }
  ];

  const lenses = [
    { lens: 'GM 24-70mm f/2.8 II', use: 'Pro standard zoom' },
    { lens: 'GM 70-200mm f/2.8 II', use: 'Pro telephoto' },
    { lens: 'GM 50mm f/1.2', use: 'Premium prime' },
    { lens: '35mm f/1.4 GM', use: 'Fast wide' },
    { lens: '85mm f/1.4 GM', use: 'Portrait legend' }
  ];

  const tips = [
    'Best autofocus system',
    'Excellent eye tracking',
    'Strong video specs',
    'Compact bodies',
    'Huge lens selection',
    'Great third-party support',
    'Menu system improved',
    'Leading sensor tech'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📷 Sony Guide</h1>
        <p className="text-gray-400 mb-8">Sony Alpha system</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📸 Camera Bodies</h2>
            {bodies.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{b.model}</span>
                <span className="text-gray-500">{b.tier}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">🔭 Key Lenses</h2>
            {lenses.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{l.lens}</span>
                <span className="text-gray-500">{l.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Sony Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}