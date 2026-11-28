'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function WoodlandPhotographyPage() {
  const subjects = [
    { subject: 'Trees', approach: 'Individuals, groupings' },
    { subject: 'Paths', approach: 'Leading lines, journey' },
    { subject: 'Streams', approach: 'Long exposure, flow' },
    { subject: 'Wildlife', approach: 'Habitat, behavior' },
    { subject: 'Flora', approach: 'Wildflowers, fungi' }
  ];

  const light = [
    { type: 'Dappled light', effect: 'Highlights, patterns' },
    { type: 'Backlight', effect: 'Translucent leaves' },
    { type: 'Overcast', effect: 'Even, saturated' },
    { type: 'Morning mist', effect: 'Atmosphere, layers' },
    { type: 'Low sun', effect: 'Long shadows, warmth' }
  ];

  const tips = [
    'Embrace cloudy days',
    'Visit after rain',
    'Dawn mist is gold',
    'Backlighting leaves',
    'Include scale elements',
    'Seasonal variations',
    'Watch the edges',
    'Intimate landscapes'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌿 Woodland Photography</h1>
        <p className="text-gray-400 mb-8">Nature&apos;s quiet spaces</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-lime-400">📷 Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-lime-400">{s.subject}</span>
                <span className="text-gray-500">{s.approach}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">✨ Light Types</h2>
            {light.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{l.type}</span>
                <span className="text-gray-500">{l.effect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-lime-900/50 to-green-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Woodland Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-lime-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}