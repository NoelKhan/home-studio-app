'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function DesertPhotoPage() {
  const features = [
    { feature: 'Dunes', photogenic: 'S-curves, patterns, shadows' },
    { feature: 'Rock formations', photogenic: 'Textures, shapes, scale' },
    { feature: 'Dry lakebeds', photogenic: 'Cracked patterns, vastness' },
    { feature: 'Desert plants', photogenic: 'Survival, isolation' },
    { feature: 'Night skies', photogenic: 'Minimal light pollution' }
  ];

  const challenges = [
    { challenge: 'Heat', solution: 'Early/late shooting' },
    { challenge: 'Sand', solution: 'Protect gear, change lenses carefully' },
    { challenge: 'Harsh light', solution: 'Golden hour, shadows' },
    { challenge: 'Dehydration', solution: 'Carry plenty of water' },
    { challenge: 'Navigation', solution: 'GPS, compass, marked routes' }
  ];

  const tips = [
    'Golden hour is essential',
    'Protect from sand',
    'Hydrate constantly',
    'Side light for dune texture',
    'Include scale reference',
    'Blue hour contrast',
    'Night sky opportunities',
    'Plan shade for midday'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏜️ Desert Photography</h1>
        <p className="text-gray-400 mb-8">Arid landscapes</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📷 Desert Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{f.feature}</span>
                <span className="text-gray-500">{f.photogenic}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">⚠️ Challenges</h2>
            {challenges.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{c.challenge}</span>
                <span className="text-gray-500">{c.solution}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Desert Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}