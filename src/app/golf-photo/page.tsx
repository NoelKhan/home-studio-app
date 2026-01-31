'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function GolfPhotoPage() {
  const shots = [
    { shot: 'Swing sequence', technique: 'Burst mode, high shutter' },
    { shot: 'Ball contact', technique: 'Anticipate, prefocus' },
    { shot: 'Follow through', technique: 'Peak extension' },
    { shot: 'Putting concentration', technique: 'Tight face shots' },
    { shot: 'Course landscapes', technique: 'Wide, golden hour' }
  ];

  const etiquette = [
    { rule: 'No shutter sound', action: 'Silent mode during swing' },
    { rule: 'Stay still', action: 'No movement in backswing' },
    { rule: 'Stay back', action: 'Use long telephoto' },
    { rule: 'No flash ever', action: 'Natural light only' },
    { rule: 'Respect ropes', action: 'Media credentials' }
  ];

  const tips = [
    'Silent shutter essential',
    '400-600mm for distance',
    'Time with swing',
    'Watch caddie signals',
    'Include beautiful courses',
    'Reactions on putts',
    'Golden hour landscapes',
    'Gallery adds scale'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⛳ Golf Photography</h1>
        <p className="text-gray-400 mb-8">Precision sport</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">📷 Shot Types</h2>
            {shots.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{s.shot}</span>
                <span className="text-gray-500">{s.technique}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-lime-400">⚠️ Etiquette</h2>
            {etiquette.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-lime-400">{e.rule}</span>
                <span className="text-gray-500">{e.action}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-lime-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Golf Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}