'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SafariTipsPage() {
  const essentials = [
    { item: 'Camera body', spec: 'Fast AF, good ISO' },
    { item: 'Telephoto', spec: '100-400, 200-600mm' },
    { item: 'Wide zoom', spec: '24-70mm for scenes' },
    { item: 'Bean bag', spec: 'Vehicle window support' },
    { item: 'Dust protection', spec: 'Bags, blower' }
  ];

  const timing = [
    { time: 'Dawn drive', activity: 'Predator hunting' },
    { time: 'Mid-morning', activity: 'Return, rest' },
    { time: 'Afternoon', activity: 'Animals at water' },
    { time: 'Golden hour', activity: 'Best light' },
    { time: 'Night drive', activity: 'Nocturnal species' }
  ];

  const tips = [
    'Listen to guides',
    'Bean bag essential',
    'Dust is everywhere',
    'Multiple bodies help',
    'Charge batteries nightly',
    'Download cards daily',
    'Patience wins',
    'Respect the animals'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🦒 Safari Tips</h1>
        <p className="text-gray-400 mb-8">African adventure</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📷 Essentials</h2>
            {essentials.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{e.item}</span>
                <span className="text-gray-500">{e.spec}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">⏰ Timing</h2>
            {timing.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{t.time}</span>
                <span className="text-gray-500">{t.activity}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Safari Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}