'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function NaturePhotographyPage() {
  const subjects = [
    { subject: 'Landscapes', gear: 'Wide angle, tripod' },
    { subject: 'Wildlife', gear: 'Telephoto, patience' },
    { subject: 'Macro', gear: 'Macro lens, flash' },
    { subject: 'Plants', gear: 'Any lens, reflector' },
    { subject: 'Weather', gear: 'Protection, timing' }
  ];

  const seasons = [
    { season: 'Spring', opportunity: 'Blooms, babies' },
    { season: 'Summer', opportunity: 'Activity, long days' },
    { season: 'Autumn', opportunity: 'Colors, migration' },
    { season: 'Winter', opportunity: 'Snow, stark beauty' }
  ];

  const tips = [
    'Golden hour magic',
    'Research your location',
    'Weather adds drama',
    'Patience is key',
    'Respect nature',
    'Leave no trace',
    'Learn your subjects',
    'Return often'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌿 Nature Photography</h1>
        <p className="text-gray-400 mb-8">Capturing the wild</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">📷 Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{s.subject}</span>
                <span className="text-gray-500">{s.gear}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">🍂 Seasons</h2>
            {seasons.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{s.season}</span>
                <span className="text-gray-500">{s.opportunity}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Nature Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}