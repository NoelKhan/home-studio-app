'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function VintageLookPage() {
  const characteristics = [
    { trait: 'Faded blacks', technique: 'Lift shadows' },
    { trait: 'Warm tones', technique: 'Split toning' },
    { trait: 'Grain', technique: 'Add noise' },
    { trait: 'Soft contrast', technique: 'Reduced clarity' }
  ];

  const eras = [
    { era: '1970s', look: 'Warm, orange cast' },
    { era: '1980s', look: 'Bright, saturated' },
    { era: '1990s', look: 'Cool, muted' },
    { era: 'Polaroid', look: 'Faded, frame' }
  ];

  const tips = [
    'Study film stocks',
    'VSCO presets help',
    'Add grain last',
    'Fade the blacks',
    'Warm the highlights',
    'Desaturate slightly',
    'Vignette edges',
    'Light leaks optional'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📻 Vintage Look</h1>
        <p className="text-gray-400 mb-8">Retro aesthetics</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">🎨 Characteristics</h2>
            {characteristics.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{c.trait}</span>
                <span className="text-gray-400">{c.technique}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📅 Eras</h2>
            {eras.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{e.era}</span>
                <span className="text-gray-400">{e.look}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Vintage Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}