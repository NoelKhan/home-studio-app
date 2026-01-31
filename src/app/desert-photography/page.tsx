'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function DesertPhotographyPage() {
  const destinations = [
    { place: 'Sahara', highlight: 'Sand dunes, starlight' },
    { place: 'Namib', highlight: 'Deadvlei, Sossusvlei' },
    { place: 'American Southwest', highlight: 'Slot canyons, arches' },
    { place: 'Atacama', highlight: 'Driest, clearest skies' },
    { place: 'Wadi Rum', highlight: 'Martian landscapes' }
  ];

  const subjects = [
    { subject: 'Dunes', best: 'Low-angle light' },
    { subject: 'Stars', best: 'No light pollution' },
    { subject: 'Textures', best: 'Side lighting' },
    { subject: 'Rock formations', best: 'Slot canyons' },
    { subject: 'Wildlife', best: 'Dawn, dusk' }
  ];

  const tips = [
    'Sand protection critical',
    'Heat impacts gear',
    'Extra batteries',
    'Hydration essential',
    'Golden hour magic',
    'Night sky opportunities',
    'Filter for sand',
    'Stunning minimalism'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏜️ Desert Photography</h1>
        <p className="text-gray-400 mb-8">Stark beauty and extremes</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📍 Top Destinations</h2>
            {destinations.map((d, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{d.place}</span>
                <span className="text-gray-500">{d.highlight}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📸 Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{s.subject}</span>
                <span className="text-gray-500">{s.best}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Desert Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}