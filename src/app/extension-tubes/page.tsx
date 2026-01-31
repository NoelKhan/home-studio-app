'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ExtensionTubesPage() {
  const tubeSets = [
    { set: '12mm', magnification: 'Slight increase', use: 'Portraits, products' },
    { set: '20mm', magnification: 'Moderate increase', use: 'Close-ups' },
    { set: '36mm', magnification: 'High magnification', use: 'True macro' },
    { set: 'Stacked', magnification: 'Maximum', use: 'Extreme macro' }
  ];

  const effects = [
    { effect: 'Closer Focus', desc: 'Get nearer to subject' },
    { effect: 'More Magnification', desc: 'Larger subject in frame' },
    { effect: 'Shallower DOF', desc: 'More blur at same aperture' },
    { effect: 'Light Loss', desc: '1-2 stops typically' },
    { effect: 'Lose Infinity', desc: 'Cannot focus far' }
  ];

  const tips = [
    'Start with smallest tube',
    'Use tripod for stability',
    'Stop down for more DOF',
    'Manual focus often easier',
    'Add light to compensate loss',
    'Works best with prime lenses'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔭 Extension Tubes</h1>
        <p className="text-gray-400 mb-8">Affordable macro capability</p>

        <h2 className="text-2xl font-bold mb-4">📏 Common Tube Sizes</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {tubeSets.map((t, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{t.set}</h3>
              <p className="text-sm text-cyan-400">{t.magnification}</p>
              <p className="text-xs text-gray-400">Best for: {t.use}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📊 Effects</h2>
            {effects.map((e, i) => (
              <div key={i} className="mb-3">
                <span className="text-cyan-400 font-semibold">{e.effect}</span>
                <p className="text-sm text-gray-400">{e.desc}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Usage Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}