'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function NikonGuidePage() {
  const bodies = [
    { model: 'Z8', tier: 'Pro mirrorless' },
    { model: 'Z6 III', tier: 'Enthusiast' },
    { model: 'Z5', tier: 'Entry full-frame' },
    { model: 'D850', tier: 'Pro DSLR' },
    { model: 'Zf', tier: 'Retro full-frame' }
  ];

  const lenses = [
    { lens: 'Z 24-70mm f/2.8 S', use: 'Pro standard zoom' },
    { lens: 'Z 70-200mm f/2.8 S', use: 'Pro telephoto' },
    { lens: 'Z 50mm f/1.2 S', use: 'Premium portrait' },
    { lens: 'Z 35mm f/1.8 S', use: 'Sharp wide prime' },
    { lens: 'Z 85mm f/1.2 S', use: 'Portrait master' }
  ];

  const tips = [
    'Z mount sharp lenses',
    'IBIS in most bodies',
    'Great dynamic range',
    'F-mount adapter available',
    'Strong low-light performance',
    'Reliable build quality',
    'Excellent ergonomics',
    'Growing Z lens lineup'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📷 Nikon Guide</h1>
        <p className="text-gray-400 mb-8">Nikon camera system</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">📸 Camera Bodies</h2>
            {bodies.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{b.model}</span>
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

        <div className="bg-gradient-to-r from-yellow-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Nikon Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-yellow-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}