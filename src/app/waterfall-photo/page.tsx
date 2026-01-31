'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function WaterfallPhotoPage() {
  const exposures = [
    { speed: '1/500s+', effect: 'Freeze droplets' },
    { speed: '1/30s', effect: 'Slight motion blur' },
    { speed: '1-2s', effect: 'Silky smooth' },
    { speed: '5s+', effect: 'Misty, ethereal' }
  ];

  const gear = [
    { item: 'ND filters', purpose: 'Long exposure in daylight' },
    { item: 'Tripod', purpose: 'Essential for slow shutter' },
    { item: 'Remote release', purpose: 'Avoid camera shake' },
    { item: 'Lens cloth', purpose: 'Mist/spray cleaning' },
    { item: 'Polarizer', purpose: 'Reduce glare' }
  ];

  const tips = [
    'ND filter for day long exp',
    'Tripod is essential',
    'Overcast light ideal',
    'Include foreground rocks',
    'Vary shutter speeds',
    'Watch for spray',
    'Explore multiple angles',
    'After rain = more water'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💧 Waterfall Photography</h1>
        <p className="text-gray-400 mb-8">Flowing beauty</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">⏱️ Exposure Effects</h2>
            {exposures.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{e.speed}</span>
                <span className="text-gray-500">{e.effect}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">🎒 Essential Gear</h2>
            {gear.map((g, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{g.item}</span>
                <span className="text-gray-500">{g.purpose}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Waterfall Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}