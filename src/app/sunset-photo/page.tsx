'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SunsetPhotoPage() {
  const phases = [
    { phase: 'Pre-sunset', time: '60-30min before', character: 'Soft, warm light' },
    { phase: 'Sunset', time: 'Sun touching horizon', character: 'Intense colors' },
    { phase: 'Golden moment', time: 'Sun at horizon', character: 'Peak drama' },
    { phase: 'Afterglow', time: '15-30min after', character: 'Pastel, soft' }
  ];

  const elements = [
    { element: 'Clouds', adds: 'Color, texture, drama' },
    { element: 'Silhouettes', adds: 'Shapes, contrast' },
    { element: 'Water', adds: 'Reflections' },
    { element: 'Foreground', adds: 'Depth, interest' },
    { element: 'Mountains', adds: 'Layers, scale' }
  ];

  const tips = [
    'Arrive early',
    'Stay after sun sets',
    'Clouds = better colors',
    'Underexpose slightly',
    'Shoot RAW for latitude',
    'Use graduated ND',
    'Include foreground',
    'Try different WB'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌅 Sunset Photography</h1>
        <p className="text-gray-400 mb-8">Golden hour magic</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">⏱️ Sunset Phases</h2>
            {phases.map((p, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-orange-400">{p.phase}: {p.time}</div>
                <div className="text-gray-500">{p.character}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">🎨 Key Elements</h2>
            {elements.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{e.element}</span>
                <span className="text-gray-500">{e.adds}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Sunset Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}