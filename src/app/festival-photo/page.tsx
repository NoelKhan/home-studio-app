'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FestivalPhotoPage() {
  const shots = [
    { shot: 'Main stage wide', captures: 'Scale, atmosphere' },
    { shot: 'Crowd shots', captures: 'Energy, reaction' },
    { shot: 'Artist close-ups', captures: 'Emotion, performance' },
    { shot: 'Festival vibes', captures: 'Art, food, fashion' },
    { shot: 'Sunset/golden hour', captures: 'Mood, color' },
    { shot: 'Night atmosphere', captures: 'Lights, energy' }
  ];

  const survival = [
    { item: 'Comfortable shoes', why: 'Miles of walking' },
    { item: 'Weather gear', why: 'Sun, rain, dust' },
    { item: 'Extra batteries', why: 'Long days' },
    { item: 'Memory cards', why: 'Thousands of shots' },
    { item: 'Earplugs', why: 'Hearing protection' },
    { item: 'Water/snacks', why: 'Stay energized' }
  ];

  const tips = [
    'Plan your schedule',
    'Multiple stages = prioritize',
    'Capture the culture',
    'People watching shots',
    'Fashion moments',
    'Different times of day',
    'Weather adds drama',
    'Backup cards often'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎪 Festival Photography</h1>
        <p className="text-gray-400 mb-8">Multi-day event coverage</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📷 Shot List</h2>
            {shots.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{s.shot}</span>
                <span className="text-gray-500">{s.captures}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">🎒 Survival Kit</h2>
            {survival.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{s.item}</span>
                <span className="text-gray-500">{s.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Festival Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}