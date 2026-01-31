'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function TowerPhotoPage() {
  const types = [
    { type: 'Communications', character: 'Modern, geometric' },
    { type: 'Clock towers', character: 'Historic, iconic' },
    { type: 'Church/bell towers', character: 'Heritage, detail' },
    { type: 'Observation', character: 'Views, architecture' },
    { type: 'Lighthouse', character: 'Coastal, romantic' }
  ];

  const approaches = [
    { approach: 'From base looking up', effect: 'Dramatic perspective' },
    { approach: 'From distance', effect: 'Context, skyline' },
    { approach: 'Silhouette', effect: 'Shape, drama' },
    { approach: 'Detail shots', effect: 'Architecture, texture' },
    { approach: 'Night lit', effect: 'Glowing beacon' }
  ];

  const tips = [
    'Look up always',
    'Try extreme angles',
    'Include surroundings',
    'Blue hour for lit towers',
    'Wide angle for perspective',
    'Telephoto for details',
    'Silhouette at sunset',
    'Multiple distances'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🗼 Tower Photography</h1>
        <p className="text-gray-400 mb-8">Vertical landmarks</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">🗼 Tower Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{t.type}</span>
                <span className="text-gray-500">{t.character}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">📷 Approaches</h2>
            {approaches.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{a.approach}</span>
                <span className="text-gray-500">{a.effect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-violet-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Tower Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-violet-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}