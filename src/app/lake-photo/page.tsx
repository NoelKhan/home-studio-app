'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function LakePhotoPage() {
  const elements = [
    { element: 'Reflections', key: 'Calm water, symmetry' },
    { element: 'Shoreline', key: 'Foreground interest' },
    { element: 'Mountains', key: 'Dramatic backdrop' },
    { element: 'Docks/boats', key: 'Human elements' },
    { element: 'Vegetation', key: 'Frame and color' }
  ];

  const timing = [
    { time: 'Pre-dawn', benefit: 'Mirror calm, colors' },
    { time: 'Sunrise', benefit: 'Warm light, activity' },
    { time: 'Blue hour', benefit: 'Cool tones, serenity' },
    { time: 'Golden hour', benefit: 'Warm glow' },
    { time: 'Night', benefit: 'Star reflections' }
  ];

  const tips = [
    'Early = calm water',
    'No wind = perfect reflections',
    'Include foreground',
    'Polarizer controls glare',
    'Long exposure smooths',
    'Symmetry is powerful',
    'Dawn and dusk best',
    'Mountain lakes special'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏞️ Lake Photography</h1>
        <p className="text-gray-400 mb-8">Still water beauty</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📷 Key Elements</h2>
            {elements.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{e.element}</span>
                <span className="text-gray-500">{e.key}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-sky-400">⏰ Best Timing</h2>
            {timing.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-sky-400">{t.time}</span>
                <span className="text-gray-500">{t.benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-sky-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Lake Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}