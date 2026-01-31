'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function BirdPhotographyPage() {
  const settings = [
    { setting: 'Shutter', value: '1/1000s+ for flight' },
    { setting: 'Aperture', value: 'f/5.6-8 for sharpness' },
    { setting: 'ISO', value: 'Auto, up to 6400+' },
    { setting: 'Focus', value: 'Bird eye AF, continuous' },
    { setting: 'Burst', value: 'High-speed continuous' }
  ];

  const techniques = [
    { tech: 'Perched', approach: 'Wait at feeders' },
    { tech: 'Flight', approach: 'Track and pan' },
    { tech: 'Feeding', approach: 'Know food sources' },
    { tech: 'Nesting', approach: 'Distance, ethics' },
    { tech: 'Backyard', approach: 'Set up feeders' }
  ];

  const tips = [
    'Learn bird behavior',
    'Eye contact crucial',
    'Shoot at eye level',
    'Catchlight in eye',
    'Clean backgrounds',
    'Dawn and dusk',
    'Bird eye AF helps',
    'Patience essential'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🐦 Bird Photography</h1>
        <p className="text-gray-400 mb-8">Avian photography</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-sky-400">⚙️ Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-sky-400">{s.setting}</span>
                <span className="text-gray-500">{s.value}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🔧 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{t.tech}</span>
                <span className="text-gray-500">{t.approach}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-sky-900/50 to-blue-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Bird Photography Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-sky-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}