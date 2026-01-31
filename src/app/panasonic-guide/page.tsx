'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PanasonicGuidePage() {
  const bodies = [
    { model: 'S5 II', tier: 'Full-frame hybrid' },
    { model: 'S1H', tier: 'Cinema flagship' },
    { model: 'GH7', tier: 'M4/3 video king' },
    { model: 'G9 II', tier: 'M4/3 photo' },
    { model: 'S9', tier: 'Compact full-frame' }
  ];

  const lenses = [
    { lens: 'S PRO 24-70mm f/2.8', use: 'Pro standard zoom' },
    { lens: 'S PRO 70-200mm f/2.8', use: 'Pro telephoto' },
    { lens: 'S 50mm f/1.8', use: 'Budget prime' },
    { lens: 'Leica 25mm f/1.4', use: 'M4/3 standard' },
    { lens: 'S 85mm f/1.8', use: 'Portrait prime' }
  ];

  const tips = [
    'Video powerhouse',
    'IBIS excellent',
    'Phase detect now',
    'L-mount alliance',
    'V-Log included',
    'Pro video features',
    'Dual card slots',
    'Weather sealed'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📷 Panasonic Guide</h1>
        <p className="text-gray-400 mb-8">Lumix system</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📸 Camera Bodies</h2>
            {bodies.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{b.model}</span>
                <span className="text-gray-500">{b.tier}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">🔭 Key Lenses</h2>
            {lenses.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{l.lens}</span>
                <span className="text-gray-500">{l.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Panasonic Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}