'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function InfraredPhotographyPage() {
  const equipment = [
    { item: 'Converted camera', notes: 'Best results' },
    { item: 'IR filter', notes: 'Long exposures' },
    { item: 'Tripod', notes: 'Essential' },
    { item: 'IR-passing lens', notes: 'Hot spot free' },
    { item: 'Post software', notes: 'Channel swap' }
  ];

  const effects = [
    { effect: 'White foliage', cause: 'Wood Effect' },
    { effect: 'Dark skies', cause: 'IR absorption' },
    { effect: 'Clear skin', cause: 'IR penetration' },
    { effect: 'False color', cause: 'Channel mixing' },
    { effect: 'Dreamy look', cause: 'IR characteristics' }
  ];

  const tips = [
    'Camera conversion best',
    'Long exposures with filter',
    'Focus shift issue',
    'Post-processing needed',
    'Sunny days best',
    'Summer foliage effect',
    'Learn channel swapping',
    'Unique artistic results'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔴 Infrared Photography</h1>
        <p className="text-gray-400 mb-8">Seeing beyond visible light</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">📋 Equipment</h2>
            {equipment.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{e.item}</span>
                <span className="text-gray-500">{e.notes}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">✨ Effects</h2>
            {effects.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{e.effect}</span>
                <span className="text-gray-500">{e.cause}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-rose-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 IR Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}