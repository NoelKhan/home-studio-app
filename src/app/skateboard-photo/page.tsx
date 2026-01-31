'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SkateboardPhotoPage() {
  const shots = [
    { shot: 'Kickflips', best: 'Peak height, board visible' },
    { shot: 'Grinds/slides', best: 'Rail contact, sparks' },
    { shot: 'Big air', best: 'Full extension' },
    { shot: 'Bowl carving', best: 'Speed, flow' },
    { shot: 'Sequences', best: 'Full trick breakdown' }
  ];

  const techniques = [
    { technique: 'Fisheye low', effect: 'Dramatic, close' },
    { technique: 'Long lens far', effect: 'Compressed, clean' },
    { technique: 'Flash fill', effect: 'Freeze + ambient' },
    { technique: 'Sequence composite', effect: 'Trick progression' }
  ];

  const tips = [
    'Know the tricks',
    'Build skater rapport',
    'Multiple angles',
    'Include environment',
    'Flash adds pop',
    'Timing is everything',
    'Safety awareness',
    'Capture culture'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🛹 Skateboard Photography</h1>
        <p className="text-gray-400 mb-8">Street and park action</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">🛹 Key Shots</h2>
            {shots.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{s.shot}</span>
                <span className="text-gray-500">{s.best}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">📷 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{t.technique}</span>
                <span className="text-gray-500">{t.effect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-rose-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Skate Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-rose-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}