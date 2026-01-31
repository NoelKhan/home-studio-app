'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function HasselbladGuidePage() {
  const bodies = [
    { model: 'X2D 100C', tier: 'Flagship 100MP' },
    { model: 'X1D II', tier: 'Compact medium format' },
    { model: '907X 100C', tier: 'Modular system' },
    { model: 'CFV 100C', tier: 'Digital back' },
    { model: 'H6D-100c', tier: 'Pro studio' }
  ];

  const lenses = [
    { lens: 'XCD 45mm f/4 P', use: 'Standard prime' },
    { lens: 'XCD 90mm f/2.5 V', use: 'Portrait' },
    { lens: 'XCD 38mm f/2.5 V', use: 'Wide standard' },
    { lens: 'XCD 80mm f/1.9', use: 'Fast portrait' },
    { lens: 'XCD 21mm f/4', use: 'Ultra wide' }
  ];

  const tips = [
    '100MP resolution',
    'Medium format quality',
    'Exceptional colors',
    'Studio excellence',
    'Leaf shutter lenses',
    'Flash sync any speed',
    'Swedish heritage',
    'Investment purchase'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📷 Hasselblad Guide</h1>
        <p className="text-gray-400 mb-8">Medium format excellence</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📸 Camera Bodies</h2>
            {bodies.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{b.model}</span>
                <span className="text-gray-500">{b.tier}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">🔭 Key Lenses</h2>
            {lenses.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{l.lens}</span>
                <span className="text-gray-500">{l.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Hasselblad Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}