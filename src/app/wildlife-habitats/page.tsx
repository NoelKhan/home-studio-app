'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function WildlifeHabitatsPage() {
  const habitats = [
    { habitat: 'Forest', species: 'Deer, bears, birds' },
    { habitat: 'Wetlands', species: 'Waterfowl, waders' },
    { habitat: 'Grasslands', species: 'Raptors, small mammals' },
    { habitat: 'Coast', species: 'Seabirds, marine life' },
    { habitat: 'Mountains', species: 'Alpine species' }
  ];

  const features = [
    { feature: 'Water sources', why: 'All animals need water' },
    { feature: 'Food sources', why: 'Attracts feeding' },
    { feature: 'Cover/shelter', why: 'Nesting, protection' },
    { feature: 'Edge zones', why: 'Habitat transitions' },
    { feature: 'Corridors', why: 'Travel routes' }
  ];

  const tips = [
    'Study local habitats',
    'Water attracts wildlife',
    'Edge zones are productive',
    'Seasonal changes matter',
    'Know food sources',
    'Return repeatedly',
    'Different habitats = different gear',
    'Respect protected areas'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌲 Wildlife Habitats</h1>
        <p className="text-gray-400 mb-8">Where to find them</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">🏞️ Habitat Types</h2>
            {habitats.map((h, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{h.habitat}</span>
                <span className="text-gray-500">{h.species}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">🔍 Key Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{f.feature}</span>
                <span className="text-gray-500">{f.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Habitat Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}