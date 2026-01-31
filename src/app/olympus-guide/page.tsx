'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function OlympusGuidePage() {
  const bodies = [
    { model: 'OM-1 II', tier: 'Pro flagship' },
    { model: 'OM-5', tier: 'Travel/adventure' },
    { model: 'E-M10 IV', tier: 'Entry level' },
    { model: 'PEN E-P7', tier: 'Compact style' },
    { model: 'TG-7', tier: 'Tough/waterproof' }
  ];

  const lenses = [
    { lens: 'M.Zuiko 12-40mm f/2.8 PRO II', use: 'Pro standard' },
    { lens: 'M.Zuiko 40-150mm f/2.8 PRO', use: 'Pro telephoto' },
    { lens: 'M.Zuiko 45mm f/1.2 PRO', use: 'Portrait prime' },
    { lens: 'M.Zuiko 25mm f/1.2 PRO', use: 'Standard prime' },
    { lens: 'M.Zuiko 8mm f/1.8 PRO', use: 'Fisheye' }
  ];

  const tips = [
    'Best IBIS in class',
    'Compact, light system',
    'Weather sealed',
    'Computational features',
    'Pro Capture mode',
    'Live ND filter',
    'Focus stacking built-in',
    'Great for travel'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📷 OM System Guide</h1>
        <p className="text-gray-400 mb-8">Olympus/OM System M4/3</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">📸 Camera Bodies</h2>
            {bodies.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{b.model}</span>
                <span className="text-gray-500">{b.tier}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">🔭 Key Lenses</h2>
            {lenses.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{l.lens}</span>
                <span className="text-gray-500">{l.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-violet-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 OM System Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-violet-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}