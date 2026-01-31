'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function WildlifeTimingPage() {
  const daily = [
    { time: 'Dawn', activity: 'Peak activity, hunting' },
    { time: 'Morning', activity: 'Feeding, socializing' },
    { time: 'Midday', activity: 'Rest, shade seeking' },
    { time: 'Afternoon', activity: 'Water holes' },
    { time: 'Dusk', activity: 'Second peak, predators' }
  ];

  const seasonal = [
    { season: 'Spring', event: 'Nesting, babies' },
    { season: 'Summer', event: 'Feeding young' },
    { season: 'Autumn', event: 'Migration, rut' },
    { season: 'Winter', event: 'Survival behaviors' }
  ];

  const tips = [
    'Dawn is magic hour',
    'Dusk brings predators',
    'Midday is slow',
    'Season affects behavior',
    'Migration timing',
    'Breeding displays',
    'Weather changes behavior',
    'Be there early'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⏰ Wildlife Timing</h1>
        <p className="text-gray-400 mb-8">When to shoot</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">🌅 Daily Patterns</h2>
            {daily.map((d, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{d.time}</span>
                <span className="text-gray-500">{d.activity}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">🍂 Seasonal</h2>
            {seasonal.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{s.season}</span>
                <span className="text-gray-500">{s.event}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Timing Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}