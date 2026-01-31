'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PolarizingFiltersPage() {
  const effects = [
    { effect: 'Reduce reflections', where: 'Water, glass, leaves' },
    { effect: 'Darken blue sky', where: '90° from sun' },
    { effect: 'Cut haze', where: 'Distant landscapes' },
    { effect: 'Saturate colors', where: 'Foliage, overall' },
    { effect: 'See underwater', where: 'Streams, pools' }
  ];

  const types = [
    { type: 'Circular polarizer (CPL)', use: 'Modern cameras', note: 'Most common' },
    { type: 'Linear polarizer', use: 'Manual focus only', note: 'Affects AF/metering' },
    { type: 'Square/rectangular', use: 'Filter holder systems', note: 'Rotate in holder' }
  ];

  const tips = [
    'Rotate for effect',
    'Most effect at 90° to sun',
    'Loses 1-2 stops light',
    'Uneven on ultra-wide',
    'Remove for low light',
    'Can\'t replicate in post',
    'Essential for landscapes',
    'Quality matters a lot'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔵 Polarizing Filters</h1>
        <p className="text-gray-400 mb-8">Control reflections & color</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">✨ Effects</h2>
            {effects.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{e.effect}</span>
                <span className="text-gray-500">{e.where}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-sky-400">📋 Types</h2>
            {types.map((t, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-sky-400">{t.type}</div>
                <div className="text-gray-500">{t.use} • {t.note}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-sky-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 CPL Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}