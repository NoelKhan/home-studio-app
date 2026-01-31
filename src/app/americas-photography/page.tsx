'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AmericasPhotographyPage() {
  const destinations = [
    { place: 'USA Southwest', highlight: 'Canyons, deserts' },
    { place: 'Patagonia', highlight: 'Mountains, glaciers' },
    { place: 'Cuba', highlight: 'Classic cars, culture' },
    { place: 'Peru', highlight: 'Machu Picchu, landscapes' }
  ];

  const considerations = [
    { aspect: 'National parks', note: 'Permits for commercial' },
    { aspect: 'Altitude', note: 'Acclimate in Andes' },
    { aspect: 'Distances', note: 'Plan driving times' },
    { aspect: 'Wildlife', note: 'Bear awareness' }
  ];

  const tips = [
    'Book national park sites',
    'Plan for vast distances',
    'Desert = extreme temps',
    'Golden hour is magical',
    'Research permit requirements',
    'Respect native lands',
    'Learn some Spanish',
    'Wildlife distance rules'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌎 Americas Photography</h1>
        <p className="text-gray-400 mb-8">North & South America</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📍 Top Destinations</h2>
            {destinations.map((d, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{d.place}</span>
                <span className="text-gray-400">{d.highlight}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">📋 Considerations</h2>
            {considerations.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{c.aspect}</span>
                <span className="text-gray-400">{c.note}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Americas Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}