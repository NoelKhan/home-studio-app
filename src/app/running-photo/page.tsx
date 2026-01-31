'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function RunningPhotoPage() {
  const events = [
    { event: 'Marathons', focus: 'Endurance, emotion, crowds' },
    { event: 'Track & field', focus: 'Precision, peak action' },
    { event: 'Trail running', focus: 'Nature, terrain, grit' },
    { event: 'Cross country', focus: 'Packs, landscapes' },
    { event: 'Sprints', focus: 'Explosive power, finish' }
  ];

  const moments = [
    { moment: 'Start line tension', emotion: 'Anticipation' },
    { moment: 'Mid-race struggle', emotion: 'Determination' },
    { moment: 'Finish line cross', emotion: 'Triumph/exhaustion' },
    { moment: 'Victory celebration', emotion: 'Joy, relief' },
    { moment: 'Recovery moments', emotion: 'Human story' }
  ];

  const tips = [
    'Position at turns',
    'Eye-level or lower',
    'Capture finish faces',
    'Bib numbers visible',
    'Wide + tight variety',
    'Include environment',
    'Spectator reactions',
    'Weather storytelling'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏃 Running Photography</h1>
        <p className="text-gray-400 mb-8">Endurance and triumph</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📋 Event Types</h2>
            {events.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{e.event}</span>
                <span className="text-gray-500">{e.focus}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">📷 Key Moments</h2>
            {moments.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{m.moment}</span>
                <span className="text-gray-500">{m.emotion}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Running Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}