'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function GoldenHourGuidePage() {
  const timing = [
    { period: 'Start', when: '1 hour before sunset' },
    { period: 'Peak', when: '30-15 min before sunset' },
    { period: 'End', when: 'At sunset' },
    { period: 'Duration', when: '~45-60 minutes' }
  ];

  const characteristics = [
    { quality: 'Color', effect: 'Warm orange/gold' },
    { quality: 'Direction', effect: 'Low, side light' },
    { quality: 'Shadows', effect: 'Long, soft' },
    { quality: 'Contrast', effect: 'Reduced' }
  ];

  const tips = [
    'Arrive 30 min early',
    'Use apps to track time',
    'Shoot into the light',
    'Use fill flash if needed',
    'Warm white balance works',
    'Great for portraits',
    'Lens flare can be artistic',
    'Work fast, light changes'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌅 Golden Hour Guide</h1>
        <p className="text-gray-400 mb-8">Magic light mastery</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">⏰ Timing</h2>
            {timing.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{t.period}</span>
                <span className="text-gray-400">{t.when}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">✨ Light Quality</h2>
            {characteristics.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{c.quality}</span>
                <span className="text-gray-400">{c.effect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Golden Hour Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-yellow-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}