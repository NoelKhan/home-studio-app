'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FilmDevelopingPage() {
  const chemicals = [
    { chemical: 'Developer', purpose: 'Creates image', examples: 'D-76, HC-110, Rodinal' },
    { chemical: 'Stop bath', purpose: 'Halts development', examples: 'Water or acid stop' },
    { chemical: 'Fixer', purpose: 'Makes permanent', examples: 'Ilford Rapid Fixer' },
    { chemical: 'Photo-Flo', purpose: 'Prevents spots', examples: 'Wetting agent' }
  ];

  const equipment = [
    { item: 'Developing tank', cost: '$30-50' },
    { item: 'Reels', cost: '$10-20' },
    { item: 'Thermometer', cost: '$15-25' },
    { item: 'Measuring cylinders', cost: '$20-30' },
    { item: 'Film squeegee', cost: '$5-10' },
    { item: 'Changing bag', cost: '$20-40' }
  ];

  const tips = [
    'Temperature is critical',
    'Agitate consistently',
    'Time precisely',
    'Mix fresh chemistry',
    'Start with B&W',
    'C-41 is temp sensitive',
    'Use distilled water',
    'Dry dust-free'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🧪 Film Developing</h1>
        <p className="text-gray-400 mb-8">Home processing guide</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">🧪 Chemicals</h2>
            {chemicals.map((c, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-green-400 font-medium">{c.chemical}</div>
                <div className="text-gray-500">{c.purpose} • {c.examples}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">🔧 Equipment</h2>
            {equipment.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{e.item}</span>
                <span className="text-gray-500">{e.cost}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Developing Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}