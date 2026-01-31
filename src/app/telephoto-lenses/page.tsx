'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function TelephoLoLensesPage() {
  const uses = [
    { use: 'Wildlife', benefit: 'Safe distance' },
    { use: 'Sports', benefit: 'Reach from sidelines' },
    { use: 'Portraits', benefit: 'Compression, bokeh' },
    { use: 'Events', benefit: 'Candid moments' },
    { use: 'Aviation', benefit: 'Plane spotting' }
  ];

  const popular = [
    { focal: '70-200mm f/2.8', character: 'Pro workhorse' },
    { focal: '100-400mm', character: 'Wildlife zoom' },
    { focal: '200-600mm', character: 'Budget super tele' },
    { focal: '400mm f/2.8', character: 'Pro sports' },
    { focal: '600mm f/4', character: 'Wildlife pro' }
  ];

  const tips = [
    'Stabilization essential',
    'Tripod/monopod helps',
    'Fast shutter speeds',
    'High ISO acceptable',
    'Practice panning',
    'Weight consideration',
    'TC extends reach',
    'Focus technique crucial'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔭 Telephoto Lenses</h1>
        <p className="text-gray-400 mb-8">Reach and compression</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📸 Uses</h2>
            {uses.map((u, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{u.use}</span>
                <span className="text-gray-500">{u.benefit}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">📐 Popular Options</h2>
            {popular.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{p.focal}</span>
                <span className="text-gray-500">{p.character}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Telephoto Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}