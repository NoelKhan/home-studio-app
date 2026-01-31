'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SeasonalEventsPage() {
  const events = [
    { event: 'Cherry blossom festivals', season: 'Spring' },
    { event: 'Music festivals', season: 'Summer' },
    { event: 'Harvest festivals', season: 'Fall' },
    { event: 'Christmas markets', season: 'Winter' },
    { event: 'New Year celebrations', season: 'Winter' }
  ];

  const planning = [
    { step: 'Research dates', why: 'Book early' },
    { step: 'Location scout', why: 'Best angles' },
    { step: 'Gear prep', why: 'Event specific' },
    { step: 'Weather backup', why: 'Alternatives' },
    { step: 'Crowd strategy', why: 'Early access' }
  ];

  const tips = [
    'Plan months ahead',
    'Research peak times',
    'Arrive early',
    'Multiple visits ideal',
    'Local insider tips',
    'Respect traditions',
    'Capture atmosphere',
    'Tell the story'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎪 Seasonal Events</h1>
        <p className="text-gray-400 mb-8">Annual photo opportunities</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">📅 Events</h2>
            {events.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{e.event}</span>
                <span className="text-gray-500">{e.season}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">📋 Planning</h2>
            {planning.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{p.step}</span>
                <span className="text-gray-500">{p.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-emerald-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Event Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-emerald-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}