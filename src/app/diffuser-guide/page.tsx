'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function DiffuserGuidePage() {
  const types = [
    { type: 'Scrim/silk', effect: 'Large area diffusion' },
    { type: 'Frame diffuser', effect: 'Portable softening' },
    { type: 'Flash diffuser', effect: 'On-camera soft' },
    { type: 'Softbox inner', effect: 'Even spread' },
    { type: 'Window frost', effect: 'DIY diffusion' }
  ];

  const materials = [
    { material: '1-stop silk', strength: 'Subtle softening' },
    { material: '2-stop silk', strength: 'Moderate diffusion' },
    { material: 'Full diffusion', strength: 'Maximum softness' },
    { material: 'Quarter silk', strength: 'Light diffusion' },
    { material: 'Grid cloth', strength: 'Even spread' }
  ];

  const tips = [
    'Closer = softer',
    'Larger = softer',
    'Reduces output 1-2 stops',
    'Control harsh sunlight',
    'Create window light',
    'Layer for more diffusion',
    'Cheap DIY options',
    'Essential outdoors'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">☁️ Diffuser Guide</h1>
        <p className="text-gray-400 mb-8">Softening light for flattering results</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-sky-400">📋 Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-sky-400">{t.type}</span>
                <span className="text-gray-500">{t.effect}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🧵 Materials</h2>
            {materials.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{m.material}</span>
                <span className="text-gray-500">{m.strength}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-sky-900/50 to-blue-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Diffuser Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-sky-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}