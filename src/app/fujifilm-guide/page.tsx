'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FujifilmGuidePage() {
  const bodies = [
    { model: 'X-T5', tier: 'Flagship APS-C' },
    { model: 'X-H2S', tier: 'Speed flagship' },
    { model: 'X-H2', tier: 'High-res' },
    { model: 'X100VI', tier: 'Compact premium' },
    { model: 'GFX 100S II', tier: 'Medium format' }
  ];

  const lenses = [
    { lens: 'XF 16-55mm f/2.8', use: 'Pro standard zoom' },
    { lens: 'XF 50-140mm f/2.8', use: 'Pro telephoto' },
    { lens: 'XF 56mm f/1.2', use: 'Portrait prime' },
    { lens: 'XF 23mm f/1.4 II', use: 'Street classic' },
    { lens: 'XF 35mm f/1.4', use: 'Character prime' }
  ];

  const tips = [
    'Film simulations unique',
    'Classic camera design',
    'Excellent JPEG colors',
    'Great tactile controls',
    'APS-C excellence',
    'Medium format option',
    'Recipe community active',
    'Superb build quality'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📷 Fujifilm Guide</h1>
        <p className="text-gray-400 mb-8">Fujifilm X & GFX systems</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">📸 Camera Bodies</h2>
            {bodies.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{b.model}</span>
                <span className="text-gray-500">{b.tier}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">🔭 Key Lenses</h2>
            {lenses.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{l.lens}</span>
                <span className="text-gray-500">{l.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-emerald-900/50 to-green-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Fujifilm Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-emerald-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}