'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PrismPhotoPage() {
  const prisms = [
    { type: 'Triangular', effect: 'Rainbows, reflections' },
    { type: 'Crystal cube', effect: 'Inverted reflections' },
    { type: 'Fractal filters', effect: 'Multiple images' },
    { type: 'Glass sphere', effect: 'Inverted scene' }
  ];

  const techniques = [
    { technique: 'Hold at edge of lens', creates: 'Partial effect' },
    { technique: 'Rotate slowly', creates: 'Find sweet spot' },
    { technique: 'Near light source', creates: 'Rainbow dispersal' },
    { technique: 'Reflection capture', creates: 'Mirror image' }
  ];

  const tips = [
    'Shoot wide aperture',
    'Manual focus needed',
    'Hold steady or tripod',
    'Clean your prism',
    'Experiment angles',
    'Backlighting helps',
    'Create rainbow flares',
    'Portrait edge effects'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💎 Prism Photography</h1>
        <p className="text-gray-400 mb-8">Bend light creatively</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">🔮 Prism Types</h2>
            {prisms.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{p.type}</span>
                <span className="text-gray-400">{p.effect}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">🎨 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{t.technique}</span>
                <span className="text-gray-400">{t.creates}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Prism Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-pink-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}