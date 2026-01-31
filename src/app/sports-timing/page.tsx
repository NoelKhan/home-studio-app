'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SportsTimingPage() {
  const moments = [
    { sport: 'Basketball', peak: 'Top of jump, shot release' },
    { sport: 'Soccer/Football', peak: 'Ball contact, header' },
    { sport: 'Baseball', peak: 'Bat contact, catch' },
    { sport: 'Swimming', peak: 'Dive, stroke, turn' },
    { sport: 'Track', peak: 'Start, hurdle, finish' }
  ];

  const anticipation = [
    { technique: 'Pattern recognition', benefit: 'Predict plays' },
    { technique: 'Pre-focus zones', benefit: 'Ready shots' },
    { technique: 'Watch eyes', benefit: 'Athletes look where going' },
    { technique: 'Learn rules', benefit: 'Predict outcomes' },
    { technique: 'Study replays', benefit: 'Understand timing' }
  ];

  const tips = [
    'Anticipate, don\'t react',
    'Learn sport rhythms',
    'Pre-focus on zones',
    'Watch warm-ups',
    'Position strategically',
    'Buffer delay matters',
    'Shoot through moments',
    'Experience counts'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⏱️ Sports Timing</h1>
        <p className="text-gray-400 mb-8">Capture peak moments</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">🎯 Peak Moments</h2>
            {moments.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{m.sport}</span>
                <span className="text-gray-500">{m.peak}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">🔮 Anticipation</h2>
            {anticipation.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{a.technique}</span>
                <span className="text-gray-500">{a.benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Timing Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}