'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function WideAngleLensesPage() {
  const uses = [
    { use: 'Landscapes', benefit: 'Sweeping vistas' },
    { use: 'Architecture', benefit: 'Capture buildings' },
    { use: 'Interiors', benefit: 'Small spaces' },
    { use: 'Environmental portraits', benefit: 'Context' },
    { use: 'Astrophotography', benefit: 'Night sky' }
  ];

  const popular = [
    { focal: '14mm', character: 'Ultra wide' },
    { focal: '16-35mm', character: 'Pro wide zoom' },
    { focal: '20mm', character: 'Natural wide' },
    { focal: '24mm', character: 'Classic wide' },
    { focal: '11-24mm', character: 'Ultra range' }
  ];

  const tips = [
    'Watch distortion',
    'Keep horizons level',
    'Get close to subjects',
    'Use for depth',
    'Mind edge softness',
    'Include foreground',
    'f/2.8 for astro',
    'Learn perspective'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔭 Wide Angle Lenses</h1>
        <p className="text-gray-400 mb-8">Expansive perspectives</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">📸 Uses</h2>
            {uses.map((u, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{u.use}</span>
                <span className="text-gray-500">{u.benefit}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">📐 Popular Focals</h2>
            {popular.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{p.focal}</span>
                <span className="text-gray-500">{p.character}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Wide Angle Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}