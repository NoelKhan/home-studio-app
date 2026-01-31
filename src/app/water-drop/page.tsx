'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function WaterDropPage() {
  const gear = [
    { item: 'Drip kit', purpose: 'Consistent drops' },
    { item: 'Flash', purpose: 'Freeze motion' },
    { item: 'Macro lens', purpose: 'Close detail' },
    { item: 'Colored gels', purpose: 'Creative lighting' }
  ];

  const settings = [
    { setting: 'Flash power', value: '1/16-1/128' },
    { setting: 'Aperture', value: 'f/11-f/16' },
    { setting: 'ISO', value: '100-200' },
    { setting: 'Focus', value: 'Pre-focus on drop zone' }
  ];

  const tips = [
    'Timing is everything',
    'Use drip controller',
    'Xanthan gum thickens',
    'Glycerin for viscosity',
    'Milk creates crowns',
    'Dark room, flash only',
    'Many attempts needed',
    'Colored water/gels'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💧 Water Drop</h1>
        <p className="text-gray-400 mb-8">Freeze liquid sculptures</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🛠️ Gear</h2>
            {gear.map((g, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{g.item}</span>
                <span className="text-gray-400">{g.purpose}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">⚙️ Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{s.setting}</span>
                <span className="text-gray-400">{s.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Water Drop Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}