'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function NorthernLightsPage() {
  const settings = [
    { setting: 'ISO', value: '1600-6400' },
    { setting: 'Aperture', value: 'f/1.4-f/2.8 (widest)' },
    { setting: 'Shutter', value: '5-25 seconds' },
    { setting: 'Focus', value: 'Manual infinity' }
  ];

  const viewing = [
    { factor: 'Locations', best: 'Alaska, Norway, Iceland' },
    { factor: 'Season', best: 'Sept-March' },
    { factor: 'Kp index', best: '3+ for good activity' },
    { factor: 'Apps', best: 'Aurora alerts' }
  ];

  const tips = [
    'Monitor aurora forecasts',
    'Clear skies essential',
    'Get away from cities',
    'Keep batteries warm',
    'Shorter exposures for detail',
    'Include landscape context',
    'Dress extremely warm',
    'Patience is key'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌠 Northern Lights</h1>
        <p className="text-gray-400 mb-8">Chase the aurora</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">⚙️ Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{s.setting}</span>
                <span className="text-gray-400">{s.value}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">📍 Viewing</h2>
            {viewing.map((v, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{v.factor}</span>
                <span className="text-gray-400">{v.best}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Aurora Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}