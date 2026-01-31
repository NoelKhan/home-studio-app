'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function TeethWhiteningPage() {
  const methods = [
    { method: 'Hue/Saturation', how: 'Yellow channel -50' },
    { method: 'Brush tool', how: 'Paint white, low opacity' },
    { method: 'Adjustment brush (LR)', how: 'Built-in preset' },
    { method: 'Selective color', how: 'Reduce yellow/red' }
  ];

  const settings = [
    { setting: 'Yellow saturation', value: '-30 to -70' },
    { setting: 'Luminance', value: '+10 to +20' },
    { setting: 'Brush opacity', value: '30-50%' },
    { setting: 'Feather', value: 'Soft edges' }
  ];

  const tips = [
    'Select teeth precisely',
    'Avoid gums in selection',
    'Natural white, not blue',
    'Match lighting',
    'Don\'t over-whiten',
    'Keep some texture',
    'Both rows visible',
    'Check overall image'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">😁 Teeth Whitening</h1>
        <p className="text-gray-400 mb-8">Natural smile enhancement</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-lime-400">🛠️ Methods</h2>
            {methods.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-lime-400">{m.method}</span>
                <span className="text-gray-400">{m.how}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">⚙️ Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{s.setting}</span>
                <span className="text-gray-400">{s.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-lime-900/50 to-green-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Whitening Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-lime-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}