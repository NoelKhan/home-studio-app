'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SchedulingTipsPage() {
  const seasons = [
    { season: 'Spring', demand: 'High', focus: 'Families, engagements' },
    { season: 'Summer', demand: 'Variable', focus: 'Weddings, seniors' },
    { season: 'Fall', demand: 'Peak', focus: 'Families, portraits' },
    { season: 'Winter', demand: 'Lower', focus: 'Holiday, indoor' }
  ];

  const bestTimes = [
    { time: 'Golden Hour AM', when: 'Sunrise + 1hr' },
    { time: 'Golden Hour PM', when: 'Sunset - 1hr' },
    { time: 'Overcast', when: 'Anytime' },
    { time: 'Indoor', when: 'Flexible' },
    { time: 'Midday', when: 'Avoid outdoors' }
  ];

  const tips = [
    'Book sessions during golden hour',
    'Allow travel time between',
    'Don\'t overbook yourself',
    'Block editing days',
    'Schedule breaks and meals',
    'Weather backup plans',
    'Communicate timing clearly',
    'Confirm 48 hours ahead'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⏰ Scheduling Tips</h1>
        <p className="text-gray-400 mb-8">Optimize your calendar</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">📅 Seasonal Demand</h2>
            {seasons.map((s, i) => (
              <div key={i} className="mb-2">
                <span className="text-pink-400 font-semibold">{s.season}</span>
                <p className="text-xs text-gray-400">{s.demand} | {s.focus}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">🌅 Best Times</h2>
            {bestTimes.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{b.time}</span>
                <span className="text-gray-400">{b.when}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Scheduling Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-pink-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}