'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function OceaniaPhotographyPage() {
  const destinations = [
    { place: 'New Zealand', highlight: 'Mountains, fjords' },
    { place: 'Australia', highlight: 'Outback, reef, coast' },
    { place: 'Fiji', highlight: 'Islands, underwater' },
    { place: 'Tasmania', highlight: 'Wilderness' }
  ];

  const considerations = [
    { aspect: 'Distance', note: 'Long travel times' },
    { aspect: 'Weather', note: 'Changeable' },
    { aspect: 'Wildlife', note: 'Unique species' },
    { aspect: 'Access', note: 'Remote areas' }
  ];

  const tips = [
    'Plan for long flights',
    'Hire campervan for flexibility',
    'Weather changes fast',
    'Southern lights possible',
    'Underwater housing useful',
    'Respect aboriginal sites',
    'Wildlife is unique',
    'Golden hour stunning'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🦘 Oceania Photography</h1>
        <p className="text-gray-400 mb-8">Australia, NZ & Pacific</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">📍 Top Destinations</h2>
            {destinations.map((d, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{d.place}</span>
                <span className="text-gray-400">{d.highlight}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">📋 Considerations</h2>
            {considerations.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{c.aspect}</span>
                <span className="text-gray-400">{c.note}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Oceania Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}