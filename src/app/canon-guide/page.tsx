'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CanonGuidePage() {
  const bodies = [
    { model: 'EOS R5', tier: 'Pro mirrorless' },
    { model: 'EOS R6 II', tier: 'Enthusiast' },
    { model: 'EOS R8', tier: 'Entry full-frame' },
    { model: '5D Mark IV', tier: 'Pro DSLR' },
    { model: '550D/T2i', tier: 'Entry DSLR classic' }
  ];

  const lenses = [
    { lens: 'RF 24-70mm f/2.8', use: 'Pro standard zoom' },
    { lens: 'RF 70-200mm f/2.8', use: 'Pro telephoto' },
    { lens: 'RF 50mm f/1.2', use: 'Premium portrait' },
    { lens: 'EF 50mm f/1.8', use: 'Budget prime' },
    { lens: 'RF 35mm f/1.8', use: 'Compact wide' }
  ];

  const tips = [
    'Dual Pixel AF excellent',
    'RF mount is future',
    'Great color science',
    'Strong video features',
    'Large lens ecosystem',
    'EF adapters work well',
    'Reliable build quality',
    'Strong third-party support'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📷 Canon Guide</h1>
        <p className="text-gray-400 mb-8">Canon camera system</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">📸 Camera Bodies</h2>
            {bodies.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{b.model}</span>
                <span className="text-gray-500">{b.tier}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">🔭 Key Lenses</h2>
            {lenses.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{l.lens}</span>
                <span className="text-gray-500">{l.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-rose-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Canon Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}