'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function RuralPhotographyPage() {
  const locations = [
    { place: 'Tuscany', highlight: 'Rolling hills, vineyards' },
    { place: 'Provence', highlight: 'Lavender fields' },
    { place: 'Scottish Highlands', highlight: 'Dramatic isolation' },
    { place: 'Rice terraces', highlight: 'Bali, Vietnam, China' },
    { place: 'American heartland', highlight: 'Farms, plains' }
  ];

  const subjects = [
    { subject: 'Farmland', best: 'Seasonal variety' },
    { subject: 'Villages', best: 'Quiet mornings' },
    { subject: 'Rural life', best: 'Working farms' },
    { subject: 'Landscapes', best: 'Golden hour' },
    { subject: 'Animals', best: 'Farm life' }
  ];

  const tips = [
    'Slower pace = better shots',
    'Engage with locals',
    'Seasonal planning key',
    'Early mornings ideal',
    'Weather variety',
    'Respect private property',
    'Capture authenticity',
    'Timeless imagery'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌾 Rural Photography</h1>
        <p className="text-gray-400 mb-8">Countryside beauty</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-lime-400">📍 Top Locations</h2>
            {locations.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-lime-400">{l.place}</span>
                <span className="text-gray-500">{l.highlight}</span>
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
          <h2 className="text-xl font-bold mb-4">💡 Rural Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-lime-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}