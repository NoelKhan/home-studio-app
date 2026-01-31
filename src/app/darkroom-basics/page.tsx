'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function DarkroomBasicsPage() {
  const equipment = [
    { item: 'Enlarger', purpose: 'Project negative to paper' },
    { item: 'Trays', purpose: 'Developer, stop, fix' },
    { item: 'Safelight', purpose: 'Red/amber lighting' },
    { item: 'Timer', purpose: 'Exposure timing' },
    { item: 'Tongs', purpose: 'Handle prints' }
  ];

  const chemistry = [
    { chem: 'Developer', purpose: 'Creates the image' },
    { chem: 'Stop bath', purpose: 'Halts development' },
    { chem: 'Fixer', purpose: 'Permanent image' },
    { chem: 'Wash aid', purpose: 'Remove chemicals' },
    { chem: 'Final wash', purpose: 'Archival longevity' }
  ];

  const tips = [
    'Start with B&W',
    'Temperature matters',
    'Consistency is key',
    'Make test strips',
    'Time accurately',
    'Fix completely',
    'Wash thoroughly',
    'Dry flat or hang'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔴 Darkroom Basics</h1>
        <p className="text-gray-400 mb-8">Traditional printing</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">🔧 Equipment</h2>
            {equipment.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{e.item}</span>
                <span className="text-gray-500">{e.purpose}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">🧪 Chemistry</h2>
            {chemistry.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{c.chem}</span>
                <span className="text-gray-500">{c.purpose}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Darkroom Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}