'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AutumnColorsPage() {
  const colors = [
    { stage: 'Early autumn', colors: 'Greens with hints' },
    { stage: 'Peak colors', colors: 'Vibrant reds, oranges' },
    { stage: 'Late autumn', colors: 'Browns, fallen leaves' },
    { stage: 'First frost', colors: 'Crisp, frozen detail' }
  ];

  const techniques = [
    { tech: 'Backlit leaves', effect: 'Translucent glow' },
    { tech: 'Reflections', effect: 'Water doubles color' },
    { tech: 'Macro details', effect: 'Leaf textures, patterns' },
    { tech: 'Overcast light', effect: 'Saturated colors' },
    { tech: 'Golden hour', effect: 'Warm enhancement' }
  ];

  const tips = [
    'Timing is critical',
    'Peak varies by area',
    'Track foliage reports',
    'Overcast saturates color',
    'Backlight is beautiful',
    'Include water reflections',
    'Leaf macro details',
    'After rain colors pop'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🍂 Autumn Colors</h1>
        <p className="text-gray-400 mb-8">Fall foliage photography</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">🍁 Color Stages</h2>
            {colors.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{c.stage}</span>
                <span className="text-gray-500">{c.colors}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">📷 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{t.tech}</span>
                <span className="text-gray-500">{t.effect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Autumn Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}