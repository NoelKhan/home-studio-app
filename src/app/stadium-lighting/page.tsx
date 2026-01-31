'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function StadiumLightingPage() {
  const types = [
    { type: 'Halogen', color: 'Warm, orange cast' },
    { type: 'Metal halide', color: 'Cool, often green' },
    { type: 'LED', color: 'Variable, modern' },
    { type: 'Mixed', color: 'Complex correction' },
    { type: 'TV broadcast', color: 'High quality' }
  ];

  const settings = [
    { venue: 'Pro stadium', iso: 'ISO 1600-3200' },
    { venue: 'College', iso: 'ISO 3200-6400' },
    { venue: 'High school', iso: 'ISO 6400-12800' },
    { venue: 'Indoor arena', iso: 'ISO 3200-6400' },
    { venue: 'Outdoor night', iso: 'Variable' }
  ];

  const tips = [
    'Shoot RAW always',
    'Custom white balance',
    'Test before game',
    'Auto ISO is friend',
    'Fast glass essential',
    'Check for flicker',
    'Different areas vary',
    'Consistency in post'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💡 Stadium Lighting</h1>
        <p className="text-gray-400 mb-8">Venue challenges</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">💡 Light Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{t.type}</span>
                <span className="text-gray-500">{t.color}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📷 ISO Guide</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{s.venue}</span>
                <span className="text-gray-500">{s.iso}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Lighting Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-yellow-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}