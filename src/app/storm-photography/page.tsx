'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function StormPhotographyPage() {
  const types = [
    { storm: 'Thunderstorms', subject: 'Lightning, clouds' },
    { storm: 'Supercells', subject: 'Structure, drama' },
    { storm: 'Ocean storms', subject: 'Waves, power' },
    { storm: 'Snow storms', subject: 'Blizzard conditions' },
    { storm: 'Approaching fronts', subject: 'Shelf clouds' }
  ];

  const safety = [
    { rule: 'Distance', importance: 'Stay safe from lightning' },
    { rule: 'Shelter nearby', importance: 'Quick escape route' },
    { rule: 'Weather radar', importance: 'Track movement' },
    { rule: 'Lightning detector', importance: 'Strike warning' },
    { rule: 'No metal tripod', importance: 'Lightning risk' }
  ];

  const tips = [
    'Safety FIRST always',
    'Watch from distance',
    'Shelter available',
    'Weather apps/radar',
    'Lightning triggers',
    'Long exposures',
    'Dramatic results',
    'Respect nature\'s power'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⛈️ Storm Photography</h1>
        <p className="text-gray-400 mb-8">Dramatic weather capture</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">🌩️ Storm Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{t.storm}</span>
                <span className="text-gray-500">{t.subject}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">⚠️ Safety</h2>
            {safety.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{s.rule}</span>
                <span className="text-gray-500">{s.importance}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-violet-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Storm Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-violet-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}