'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ChurchArchitecturePage() {
  const elements = [
    { element: 'Stained glass', technique: 'Backlit, detail' },
    { element: 'Naves', technique: 'Wide, symmetry' },
    { element: 'Altars', technique: 'Focal point, detail' },
    { element: 'Vaulted ceilings', technique: 'Looking up, patterns' },
    { element: 'Exterior facades', technique: 'Full context, time' }
  ];

  const challenges = [
    { challenge: 'Low light', solution: 'Tripod, high ISO' },
    { challenge: 'Tripod restrictions', solution: 'IS, beanbag, rail' },
    { challenge: 'Crowds', solution: 'Early morning, patience' },
    { challenge: 'Mixed lighting', solution: 'WB adjustment' },
    { challenge: 'Respect', solution: 'Silent, unobtrusive' }
  ];

  const tips = [
    'Arrive early for light',
    'Ask about tripod rules',
    'Silence your camera',
    'Be respectful always',
    'Look for light rays',
    'Capture details',
    'Wide for grandeur',
    'Visit during services (quietly)'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⛪ Church Architecture</h1>
        <p className="text-gray-400 mb-8">Sacred spaces</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📷 Key Elements</h2>
            {elements.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{e.element}</span>
                <span className="text-gray-500">{e.technique}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">⚠️ Challenges</h2>
            {challenges.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{c.challenge}</span>
                <span className="text-gray-500">{c.solution}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Church Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}