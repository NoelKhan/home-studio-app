'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SwimmingPhotoPage() {
  const shots = [
    { shot: 'Dive start', technique: 'High shutter, anticipate' },
    { shot: 'Turn/flip', technique: 'Underwater housing' },
    { shot: 'Stroke technique', technique: 'Split-second timing' },
    { shot: 'Finish touch', technique: 'Pre-focus on wall' },
    { shot: 'Victory reaction', technique: 'Watch scoreboard' }
  ];

  const challenges = [
    { challenge: 'Reflections', solution: 'Polarizer, angles' },
    { challenge: 'Chlorine/splash', solution: 'Protect gear' },
    { challenge: 'Pool lighting', solution: 'High ISO capability' },
    { challenge: 'Repetitive action', solution: 'Timing, variety' },
    { challenge: 'Lane ropes', solution: 'Shoot over/through' }
  ];

  const tips = [
    'Elevated position helps',
    'Water droplets = drama',
    'Pre-focus on splash zone',
    'Goggles eyes if possible',
    'Capture water textures',
    'Underwater adds variety',
    'Pool deck emotions',
    'Results reaction shots'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏊 Swimming Photography</h1>
        <p className="text-gray-400 mb-8">Aquatic action</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">📷 Key Shots</h2>
            {shots.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{s.shot}</span>
                <span className="text-gray-500">{s.technique}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">⚡ Challenges</h2>
            {challenges.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{c.challenge}</span>
                <span className="text-gray-500">{c.solution}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-blue-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Swimming Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}