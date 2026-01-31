'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MountainPhotographyPage() {
  const destinations = [
    { place: 'Himalayas', highlight: 'Highest peaks' },
    { place: 'Alps', highlight: 'Accessible beauty' },
    { place: 'Patagonia', highlight: 'Torres del Paine' },
    { place: 'Canadian Rockies', highlight: 'Banff, Jasper' },
    { place: 'Dolomites', highlight: 'Dramatic formations' }
  ];

  const subjects = [
    { subject: 'Peaks', best: 'Alpenglow' },
    { subject: 'Valleys', best: 'Fog layers' },
    { subject: 'Alpine lakes', best: 'Reflections' },
    { subject: 'Wildlife', best: 'Dawn, dusk' },
    { subject: 'Night sky', best: 'High altitude' }
  ];

  const tips = [
    'Altitude acclimatization',
    'Weather changes fast',
    'Layer for temperatures',
    'Hike to viewpoints',
    'Alpenglow = magic hour',
    'Wide angles essential',
    'Tripod for low light',
    'Breathtaking rewards'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏔️ Mountain Photography</h1>
        <p className="text-gray-400 mb-8">Alpine majesty</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">📍 Top Destinations</h2>
            {destinations.map((d, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{d.place}</span>
                <span className="text-gray-500">{d.highlight}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">📸 Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{s.subject}</span>
                <span className="text-gray-500">{s.best}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-violet-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Mountain Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-violet-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}