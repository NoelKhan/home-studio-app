'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function TropicalPhotoPage() {
  const subjects = [
    { subject: 'Rainforests', features: 'Canopy, waterfalls, mist' },
    { subject: 'Beaches', features: 'Turquoise water, palms' },
    { subject: 'Wildlife', features: 'Birds, insects, reptiles' },
    { subject: 'Flowers', features: 'Vivid colors, exotic species' },
    { subject: 'Underwater', features: 'Reefs, marine life' }
  ];

  const challenges = [
    { challenge: 'Humidity', solution: 'Silica gel, sealed bags' },
    { challenge: 'Rain', solution: 'Weather protection, embrace it' },
    { challenge: 'Harsh midday', solution: 'Shoot shade, mornings' },
    { challenge: 'Dense forest', solution: 'Tripod, high ISO' },
    { challenge: 'Salt/sand', solution: 'Clean gear daily' }
  ];

  const tips = [
    'Protect from humidity',
    'Embrace overcast days',
    'Look up into canopy',
    'Waterfall long exposures',
    'Macro for small life',
    'Polarizer for water',
    'Early morning mist',
    'Backup gear protection'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌴 Tropical Photography</h1>
        <p className="text-gray-400 mb-8">Lush paradise</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">🌺 Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{s.subject}</span>
                <span className="text-gray-500">{s.features}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">⚠️ Challenges</h2>
            {challenges.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{c.challenge}</span>
                <span className="text-gray-500">{c.solution}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Tropical Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}