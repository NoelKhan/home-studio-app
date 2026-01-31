'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function WaterSportsPage() {
  const sports = [
    { sport: 'Surfing', challenge: 'Distance, timing' },
    { sport: 'Swimming', challenge: 'Pool lighting, splash' },
    { sport: 'Kayaking', challenge: 'Motion, water' },
    { sport: 'Diving', challenge: 'Peak moment' },
    { sport: 'Water polo', challenge: 'Action, crowded' }
  ];

  const gear = [
    { item: 'Water housing', use: 'In-water shooting' },
    { item: 'Telephoto', use: 'Beach/pool shots' },
    { item: 'Splash guard', use: 'Protect from spray' },
    { item: 'Fast glass', use: 'Indoor pools' },
    { item: 'Waterproof bag', use: 'Emergency protection' }
  ];

  const tips = [
    'Water housings worth it',
    'Protect your gear',
    'Backlight water',
    'Freeze the splash',
    'Golden hour surfing',
    'Pool reflections',
    'Underwater POV',
    'Rinse gear after'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌊 Water Sports</h1>
        <p className="text-gray-400 mb-8">Aquatic action</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🏊 Sports</h2>
            {sports.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{s.sport}</span>
                <span className="text-gray-500">{s.challenge}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">📷 Gear</h2>
            {gear.map((g, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{g.item}</span>
                <span className="text-gray-500">{g.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Water Sports Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}