'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SoccerPhotoPage() {
  const moments = [
    { moment: 'Goal celebration', why: 'Peak emotion' },
    { moment: 'Aerial challenges', why: 'Dramatic action' },
    { moment: 'Tackles', why: 'Intensity, contact' },
    { moment: 'Goalkeeper saves', why: 'Athletic feat' },
    { moment: 'Team huddles', why: 'Unity, story' }
  ];

  const positions = [
    { spot: 'Behind goal', gets: 'Goal reactions, keeper' },
    { spot: 'Sideline midfield', gets: 'Running action' },
    { spot: 'Corner flag', gets: 'Set pieces, crosses' },
    { spot: 'Elevated stand', gets: 'Tactical view' }
  ];

  const tips = [
    'Study team tactics',
    'Follow the ball',
    'Anticipate plays',
    '70-200mm essential',
    'Pre-focus zones',
    'Capture celebrations',
    'Include stadium',
    'Fan reactions add context'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⚽ Soccer/Football Photography</h1>
        <p className="text-gray-400 mb-8">The beautiful game</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">⚡ Key Moments</h2>
            {moments.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{m.moment}</span>
                <span className="text-gray-500">{m.why}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-lime-400">📍 Shooting Positions</h2>
            {positions.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-lime-400">{p.spot}</span>
                <span className="text-gray-500">{p.gets}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-lime-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Soccer Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}