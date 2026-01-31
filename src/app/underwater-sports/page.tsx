'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function UnderwaterSportsPage() {
  const sports = [
    { sport: 'Freediving', challenge: 'Depth, breath hold' },
    { sport: 'Scuba diving', challenge: 'Buoyancy, lighting' },
    { sport: 'Underwater hockey', challenge: 'Action, visibility' },
    { sport: 'Synchronized swimming', challenge: 'Timing, angles' },
    { sport: 'Water polo (below)', challenge: 'Action, bubbles' }
  ];

  const gear = [
    { item: 'Underwater housing', use: 'Camera protection' },
    { item: 'Dome port', use: 'Wide angle, half/half' },
    { item: 'Strobes', use: 'Color restoration' },
    { item: 'Wet lens', use: 'Macro options' },
    { item: 'Red filter', use: 'Ambient light color' }
  ];

  const tips = [
    'Dive certification first',
    'Master buoyancy',
    'Get close to subjects',
    'Shoot upward for light',
    'Strobe positioning',
    'Backup O-rings',
    'Slow, smooth movements',
    'Safety buddy system'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🤿 Underwater Sports Photography</h1>
        <p className="text-gray-400 mb-8">Below the surface</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🏊 Sports Coverage</h2>
            {sports.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{s.sport}</span>
                <span className="text-gray-500">{s.challenge}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">📷 Gear Essentials</h2>
            {gear.map((g, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{g.item}</span>
                <span className="text-gray-500">{g.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Underwater Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}