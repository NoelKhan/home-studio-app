'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CoastalPhotographyPage() {
  const destinations = [
    { place: 'Big Sur', highlight: 'Dramatic cliffs' },
    { place: 'Amalfi Coast', highlight: 'Mediterranean beauty' },
    { place: 'Great Ocean Road', highlight: '12 Apostles' },
    { place: 'Cornwall', highlight: 'Rugged UK coast' },
    { place: 'Oregon Coast', highlight: 'Sea stacks, fog' }
  ];

  const subjects = [
    { subject: 'Waves', best: 'Long exposure' },
    { subject: 'Rock formations', best: 'Low tide' },
    { subject: 'Tide pools', best: 'Low tide, overcast' },
    { subject: 'Coastal fog', best: 'Early morning' },
    { subject: 'Sunsets', best: 'West-facing coasts' }
  ];

  const tips = [
    'Check tide tables',
    'Waterproof protection',
    'Salt spray dangers',
    'ND filters for motion',
    'Rogue wave awareness',
    'Boots for tide pools',
    'Golden hour magic',
    'Endless variety'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌊 Coastal Photography</h1>
        <p className="text-gray-400 mb-8">Where land meets sea</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">📍 Top Destinations</h2>
            {destinations.map((d, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{d.place}</span>
                <span className="text-gray-500">{d.highlight}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">📸 Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{s.subject}</span>
                <span className="text-gray-500">{s.best}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-rose-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Coastal Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-rose-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}