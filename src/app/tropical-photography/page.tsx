'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function TropicalPhotographyPage() {
  const destinations = [
    { place: 'Maldives', highlight: 'Overwater, underwater' },
    { place: 'Costa Rica', highlight: 'Rainforest, wildlife' },
    { place: 'Thailand islands', highlight: 'Beaches, temples' },
    { place: 'Hawaii', highlight: 'Volcanoes, beaches' },
    { place: 'Caribbean', highlight: 'Island diversity' }
  ];

  const subjects = [
    { subject: 'Beaches', best: 'Golden hour' },
    { subject: 'Underwater', best: 'Coral reefs' },
    { subject: 'Rainforest', best: 'Early morning' },
    { subject: 'Wildlife', best: 'Unique species' },
    { subject: 'Sunsets', best: 'West-facing beaches' }
  ];

  const tips = [
    'Humidity challenges',
    'Silica gel essential',
    'Weather-sealed gear helps',
    'UV and polarizer filters',
    'Underwater housing',
    'Rainy season research',
    'Early mornings less heat',
    'Vibrant colors abound'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌴 Tropical Photography</h1>
        <p className="text-gray-400 mb-8">Paradise destinations</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-lime-400">📍 Top Destinations</h2>
            {destinations.map((d, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-lime-400">{d.place}</span>
                <span className="text-gray-500">{d.highlight}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">📸 Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{s.subject}</span>
                <span className="text-gray-500">{s.best}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-lime-900/50 to-green-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Tropical Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-lime-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}