'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AsiaPhotographyPage() {
  const destinations = [
    { place: 'Japan', highlight: 'Temples, cherry blossoms' },
    { place: 'Vietnam', highlight: 'Rice terraces, boats' },
    { place: 'India', highlight: 'Colors, festivals' },
    { place: 'Indonesia', highlight: 'Temples, volcanoes' }
  ];

  const considerations = [
    { aspect: 'Permits', note: 'Varies widely' },
    { aspect: 'Culture', note: 'Ask before shooting' },
    { aspect: 'Climate', note: 'Monsoon seasons' },
    { aspect: 'Equipment', note: 'Humidity protection' }
  ];

  const tips = [
    'Learn basic local phrases',
    'Respect temple etiquette',
    'Protect gear from humidity',
    'Wake early to beat crowds',
    'Try local festivals',
    'Hire local guides',
    'Capture daily life',
    'Be patient with people'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏯 Asia Photography</h1>
        <p className="text-gray-400 mb-8">Shooting in Asia</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">📍 Top Destinations</h2>
            {destinations.map((d, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{d.place}</span>
                <span className="text-gray-400">{d.highlight}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📋 Considerations</h2>
            {considerations.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{c.aspect}</span>
                <span className="text-gray-400">{c.note}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Asia Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}