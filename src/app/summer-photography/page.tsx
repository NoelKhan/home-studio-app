'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SummerPhotographyPage() {
  const subjects = [
    { subject: 'Beach/water', timing: 'Golden hours' },
    { subject: 'Fireworks', timing: 'Holidays' },
    { subject: 'Thunderstorms', timing: 'Late afternoon' },
    { subject: 'Outdoor activities', timing: 'All day' }
  ];

  const challenges = [
    { issue: 'Harsh midday sun', solution: 'Shoot early/late' },
    { issue: 'Heat haze', solution: 'Morning is best' },
    { issue: 'Sand/water', solution: 'Protect gear' },
    { issue: 'Crowds', solution: 'Weekday shoots' }
  ];

  const tips = [
    'Avoid harsh midday light',
    'Golden hour is magical',
    'Use ND filters for water',
    'Protect from sand/salt',
    'Carry extra batteries',
    'Stay hydrated',
    'Shade your LCD',
    'Watch for reflections'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">☀️ Summer Photography</h1>
        <p className="text-gray-400 mb-8">Beat the heat</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">🏖️ Summer Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{s.subject}</span>
                <span className="text-gray-400">{s.timing}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">⚠️ Challenges</h2>
            {challenges.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{c.issue}</span>
                <span className="text-gray-400 text-xs">{c.solution}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Summer Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-yellow-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}