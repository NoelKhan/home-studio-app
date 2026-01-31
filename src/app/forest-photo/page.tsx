'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ForestPhotoPage() {
  const types = [
    { forest: 'Deciduous', character: 'Seasonal changes, colors' },
    { forest: 'Coniferous', character: 'Evergreen, moody' },
    { forest: 'Rainforest', character: 'Dense, humid, exotic' },
    { forest: 'Bamboo', character: 'Patterns, lines' },
    { forest: 'Mixed', character: 'Variety, complexity' }
  ];

  const techniques = [
    { tech: 'Look up', effect: 'Canopy shots' },
    { tech: 'Fog/mist', effect: 'Atmosphere, depth' },
    { tech: 'Light rays', effect: 'Beams through canopy' },
    { tech: 'Intimates', effect: 'Details, patterns' },
    { tech: 'Long exposure', effect: 'Movement, water' }
  ];

  const tips = [
    'Overcast is ideal',
    'Misty mornings magic',
    'Look for light rays',
    'Simplify compositions',
    'Include paths/trails',
    'Telephoto compression',
    'Forest floor details',
    'Avoid sky patches'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌲 Forest Photography</h1>
        <p className="text-gray-400 mb-8">Woodland wonders</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">🌳 Forest Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{t.forest}</span>
                <span className="text-gray-500">{t.character}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">📷 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{t.tech}</span>
                <span className="text-gray-500">{t.effect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Forest Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}