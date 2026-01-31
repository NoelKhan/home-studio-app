'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FisheyeLensesPage() {
  const types = [
    { type: 'Circular fisheye', coverage: 'Full 180° circle' },
    { type: 'Diagonal fisheye', coverage: 'Full frame 180°' },
    { type: 'Zoom fisheye', coverage: 'Variable distortion' },
    { type: 'Crop fisheye', coverage: 'APS-C specific' },
    { type: 'Adapter fisheye', coverage: 'Add-on option' }
  ];

  const uses = [
    { use: 'Action sports', benefit: 'Extreme perspective' },
    { use: 'Real estate', benefit: 'Small room capture' },
    { use: 'Creative effects', benefit: 'Unique look' },
    { use: 'VR/360 stitching', benefit: 'Source footage' },
    { use: 'Astrophotography', benefit: 'All-sky shots' }
  ];

  const tips = [
    'Use sparingly',
    'Creative tool',
    'De-fish software',
    'Keep feet out of frame',
    'Center subject',
    'Embrace distortion',
    'Low angles dramatic',
    'Budget options OK'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔭 Fisheye Lenses</h1>
        <p className="text-gray-400 mb-8">Ultra-wide distortion</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📋 Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{t.type}</span>
                <span className="text-gray-500">{t.coverage}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📸 Uses</h2>
            {uses.map((u, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{u.use}</span>
                <span className="text-gray-500">{u.benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Fisheye Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}