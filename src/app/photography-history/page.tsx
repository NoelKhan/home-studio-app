'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotographyHistoryPage() {
  const milestones = [
    { year: '1826', event: 'First photograph (Niépce)' },
    { year: '1839', event: 'Daguerreotype announced' },
    { year: '1888', event: 'Kodak camera introduced' },
    { year: '1936', event: 'First SLR camera' },
    { year: '1975', event: 'First digital camera' }
  ];

  const eras = [
    { era: 'Daguerreotype', years: '1839-1860' },
    { era: 'Wet plate', years: '1851-1880' },
    { era: 'Dry plate', years: '1871-1890' },
    { era: 'Film era', years: '1889-2000' },
    { era: 'Digital era', years: '1990-present' }
  ];

  const tips = [
    'Photography is 185+ years old',
    'Constant evolution',
    'Chemical to digital',
    'Art and science merge',
    'Democratic medium',
    'Changed how we see',
    'Documents history',
    'Shapes culture'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📜 Photography History</h1>
        <p className="text-gray-400 mb-8">From camera obscura to digital</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">📅 Milestones</h2>
            {milestones.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{m.year}</span>
                <span className="text-gray-500">{m.event}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">⏳ Eras</h2>
            {eras.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{e.era}</span>
                <span className="text-gray-500">{e.years}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-rose-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Historical Context</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-rose-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}