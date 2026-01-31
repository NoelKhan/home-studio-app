'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function WeatherSealingPage() {
  const levels = [
    { level: 'Weather resistant', protection: 'Light rain' },
    { level: 'Weather sealed', protection: 'Moderate rain' },
    { level: 'Professional', protection: 'Heavy conditions' },
    { level: 'No sealing', protection: 'Fair weather only' }
  ];

  const protection = [
    { item: 'Rain cover', use: 'Heavy rain' },
    { item: 'Plastic bag DIY', use: 'Emergency' },
    { item: 'Lens hood', use: 'Light spray' },
    { item: 'Umbrella', use: 'Stationary shooting' }
  ];

  const tips = [
    'Check lens is sealed too',
    'Cover lens mount when changing',
    'Wipe immediately after',
    'Let gear acclimate',
    'Avoid condensation',
    'Cold to warm = bag first',
    'Check gaskets periodically',
    'Don\'t trust fully'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌧️ Weather Sealing</h1>
        <p className="text-gray-400 mb-8">Shoot in any conditions</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-sky-400">📊 Sealing Levels</h2>
            {levels.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-sky-400">{l.level}</span>
                <span className="text-gray-400">{l.protection}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">☔ Protection</h2>
            {protection.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{p.item}</span>
                <span className="text-gray-400">{p.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-sky-900/50 to-blue-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Weather Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-sky-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}