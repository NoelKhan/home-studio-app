'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SeasonalPhotoPage() {
  const seasons = [
    { season: 'Spring', subjects: 'Blooms, rain, renewal' },
    { season: 'Summer', subjects: 'Golden light, activities' },
    { season: 'Autumn', subjects: 'Foliage, harvest, mood' },
    { season: 'Winter', subjects: 'Snow, minimalism, light' }
  ];

  const planning = [
    { aspect: 'Scout locations', when: 'Before peak' },
    { aspect: 'Check weather', when: 'Daily' },
    { aspect: 'Monitor light', when: 'Golden/blue hours' },
    { aspect: 'Track conditions', when: 'Ongoing' }
  ];

  const tips = [
    'Plan shoots around seasons',
    'Know peak times locally',
    'Weather creates opportunities',
    'Early morning is best',
    'Embrace the conditions',
    'Layer clothing appropriately',
    'Protect your gear',
    'Be patient for moments'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🍂 Seasonal Photo</h1>
        <p className="text-gray-400 mb-8">Shoot through the year</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">📅 Season Guide</h2>
            {seasons.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{s.season}</span>
                <span className="text-gray-400">{s.subjects}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">📋 Planning</h2>
            {planning.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{p.aspect}</span>
                <span className="text-gray-400">{p.when}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Seasonal Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}