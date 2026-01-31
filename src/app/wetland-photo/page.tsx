'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function WetlandPhotoPage() {
  const subjects = [
    { subject: 'Waterfowl', approach: 'Long lens, patience' },
    { subject: 'Wading birds', approach: 'Slow movement, timing' },
    { subject: 'Vegetation', approach: 'Patterns, reflections' },
    { subject: 'Insects', approach: 'Macro, early morning' },
    { subject: 'Amphibians', approach: 'Close approach, detail' }
  ];

  const challenges = [
    { challenge: 'Access', solution: 'Boardwalks, kayaks, waders' },
    { challenge: 'Mosquitoes', solution: 'Repellent, netting' },
    { challenge: 'Gear safety', solution: 'Dry bags, careful footing' },
    { challenge: 'Harsh light', solution: 'Dawn/dusk shooting' },
    { challenge: 'Backgrounds', solution: 'Low angles, isolation' }
  ];

  const tips = [
    'Dawn is prime time',
    'Long lenses essential',
    'Use floating hides',
    'Patience rewards',
    'Protect gear from water',
    'Check tide schedules',
    'Learn bird behavior',
    'Reflections add interest'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🦆 Wetland Photography</h1>
        <p className="text-gray-400 mb-8">Marshes and swamps</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">📷 Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{s.subject}</span>
                <span className="text-gray-500">{s.approach}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">⚠️ Challenges</h2>
            {challenges.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{c.challenge}</span>
                <span className="text-gray-500">{c.solution}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-teal-900/50 to-green-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Wetland Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-teal-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}