'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotoHistoryPage() {
  const eras = [
    { era: '1826', milestone: 'First photograph (Niépce)' },
    { era: '1839', milestone: 'Daguerreotype introduced' },
    { era: '1888', milestone: 'Kodak camera released' },
    { era: '1925', milestone: 'Leica 35mm revolution' },
    { era: '1975', milestone: 'First digital camera' },
    { era: '2007', milestone: 'iPhone camera era begins' }
  ];

  const movements = [
    { movement: 'Pictorialism', period: '1880s-1920s' },
    { movement: 'Straight Photography', period: '1910s-1930s' },
    { movement: 'Surrealism', period: '1920s-1940s' },
    { movement: 'Street Photography', period: '1930s-present' }
  ];

  const tips = [
    'Study the masters',
    'Understand techniques',
    'Learn from movements',
    'Visit photo museums',
    'Read photo history books',
    'Analyze iconic images',
    'Understand context',
    'Apply lessons today'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📜 Photo History</h1>
        <p className="text-gray-400 mb-8">Evolution of photography</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📅 Key Milestones</h2>
            {eras.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{e.era}</span>
                <span className="text-gray-400">{e.milestone}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">🎨 Movements</h2>
            {movements.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{m.movement}</span>
                <span className="text-gray-400">{m.period}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 History Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}