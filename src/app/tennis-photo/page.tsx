'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function TennisPhotoPage() {
  const moments = [
    { moment: 'Serve toss', best: 'Peak height' },
    { moment: 'Return of serve', best: 'Impact point' },
    { moment: 'Diving volleys', best: 'Full extension' },
    { moment: 'Celebration points', best: 'Emotion, fist pump' },
    { moment: 'Match point', best: 'Victory/defeat' }
  ];

  const positions = [
    { position: 'Behind baseline', gets: 'Serve, groundstrokes' },
    { position: 'Low angle sideline', gets: 'Running shots' },
    { position: 'End court elevated', gets: 'Rally patterns' },
    { position: 'Player bench', gets: 'Breaks, emotion' }
  ];

  const tips = [
    'Know player patterns',
    'Anticipate big points',
    'Fast shutter 1/1000s+',
    'Focus on near eye',
    'Capture intensity',
    'Include racket + ball',
    'Crowd adds atmosphere',
    'Shadow management'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎾 Tennis Photography</h1>
        <p className="text-gray-400 mb-8">Court action and drama</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">🎾 Key Moments</h2>
            {moments.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{m.moment}</span>
                <span className="text-gray-500">{m.best}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-lime-400">📍 Positions</h2>
            {positions.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-lime-400">{p.position}</span>
                <span className="text-gray-500">{p.gets}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-900/50 to-lime-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Tennis Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-yellow-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}