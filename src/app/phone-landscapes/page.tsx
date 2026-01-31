'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhoneLandscapesPage() {
  const techniques = [
    { tech: 'HDR mode', benefit: 'Dynamic range' },
    { tech: 'Panorama', benefit: 'Wide scenes' },
    { tech: 'Ultrawide lens', benefit: 'Dramatic perspective' },
    { tech: 'Grid overlay', benefit: 'Level horizons' },
    { tech: 'Tap to expose', benefit: 'Sky detail' }
  ];

  const composition = [
    { element: 'Foreground', purpose: 'Depth, interest' },
    { element: 'Leading lines', purpose: 'Guide the eye' },
    { element: 'Rule of thirds', purpose: 'Balance' },
    { element: 'Level horizon', purpose: 'Professional look' },
    { element: 'Golden hour', purpose: 'Best light' }
  ];

  const tips = [
    'Shoot during golden hour',
    'Include foreground',
    'Level the horizon',
    'Use HDR mode',
    'Try panorama',
    'Clean your lens',
    'Tripod for stability',
    'Edit to enhance'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏔️ Phone Landscapes</h1>
        <p className="text-gray-400 mb-8">Mobile landscape photography</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">🔧 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{t.tech}</span>
                <span className="text-gray-500">{t.benefit}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">📐 Composition</h2>
            {composition.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{c.element}</span>
                <span className="text-gray-500">{c.purpose}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Landscape Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}