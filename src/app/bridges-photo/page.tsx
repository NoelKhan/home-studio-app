'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function BridgesPhotoPage() {
  const types = [
    { type: 'Suspension', character: 'Cables, drama, scale' },
    { type: 'Arch', character: 'Curves, history' },
    { type: 'Covered', character: 'Rustic charm' },
    { type: 'Modern', character: 'Engineering, design' },
    { type: 'Historic', character: 'Heritage, story' }
  ];

  const angles = [
    { angle: 'From below', effect: 'Engineering, scale' },
    { angle: 'From above', effect: 'Context, water' },
    { angle: 'Head-on', effect: 'Symmetry, leading lines' },
    { angle: 'Side profile', effect: 'Silhouette, form' },
    { angle: 'Detail', effect: 'Structure, texture' }
  ];

  const tips = [
    'Blue hour reflections',
    'Include water if present',
    'Light trails at night',
    'Multiple viewpoints',
    'Weather adds drama',
    'Research best angles',
    'Include scale reference',
    'Long exposure smooths water'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌉 Bridge Photography</h1>
        <p className="text-gray-400 mb-8">Spanning connections</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🌉 Bridge Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{t.type}</span>
                <span className="text-gray-500">{t.character}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-sky-400">📷 Angles</h2>
            {angles.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-sky-400">{a.angle}</span>
                <span className="text-gray-500">{a.effect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-sky-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Bridge Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}