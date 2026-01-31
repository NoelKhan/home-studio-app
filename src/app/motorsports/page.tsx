'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MotorsportsPage() {
  const techniques = [
    { tech: 'Panning', result: 'Motion blur, sharp car' },
    { tech: 'Freeze action', result: 'Crisp, static look' },
    { tech: 'Corner exit', result: 'Acceleration, spray' },
    { tech: 'Night racing', result: 'Light trails, drama' },
    { tech: 'Pit lane', result: 'Close action' }
  ];

  const positions = [
    { spot: 'Corner exit', why: 'Cars closest' },
    { spot: 'Chicane', why: 'Multiple cars' },
    { spot: 'Start/Finish', why: 'Action, celebration' },
    { spot: 'Pit lane', why: 'Crew interaction' },
    { spot: 'Elevation change', why: 'Unique angles' }
  ];

  const tips = [
    'Panning is essential',
    'Know the track',
    'Ear protection',
    'Stay behind barriers',
    '1/60-1/250s for pans',
    'Include backgrounds',
    'Capture pit stops',
    'Various focal lengths'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏎️ Motorsports</h1>
        <p className="text-gray-400 mb-8">Racing photography</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">🔧 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{t.tech}</span>
                <span className="text-gray-500">{t.result}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📍 Positions</h2>
            {positions.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{p.spot}</span>
                <span className="text-gray-500">{p.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Motorsports Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}