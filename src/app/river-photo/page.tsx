'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function RiverPhotoPage() {
  const elements = [
    { element: 'Rapids', approach: 'Fast or slow shutter choice' },
    { element: 'Calm stretches', approach: 'Reflections, mirror' },
    { element: 'Bends', approach: 'Leading lines' },
    { element: 'Banks', approach: 'Foreground, vegetation' },
    { element: 'Rocks', approach: 'Texture, water flow' }
  ];

  const conditions = [
    { condition: 'High water', character: 'Drama, power' },
    { condition: 'Low water', character: 'Exposed rocks, detail' },
    { condition: 'Calm', character: 'Reflections' },
    { condition: 'Misty', character: 'Atmosphere' },
    { condition: 'Golden hour', character: 'Color, warmth' }
  ];

  const tips = [
    'Long exposure smooths',
    'Fast shutter freezes',
    'S-curves are strong',
    'Polarizer cuts glare',
    'Waders allow angles',
    'Check water levels',
    'Sunrise mist magic',
    'Include river banks'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌊 River Photography</h1>
        <p className="text-gray-400 mb-8">Flowing waters</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">📷 Key Elements</h2>
            {elements.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{e.element}</span>
                <span className="text-gray-500">{e.approach}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">🌤️ Conditions</h2>
            {conditions.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{c.condition}</span>
                <span className="text-gray-500">{c.character}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-teal-900/50 to-cyan-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 River Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-teal-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}