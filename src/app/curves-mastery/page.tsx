'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CurvesMasteryPage() {
  const adjustments = [
    { point: 'Shadows', position: 'Lower left' },
    { point: 'Midtones', position: 'Center' },
    { point: 'Highlights', position: 'Upper right' },
    { point: 'S-curve', position: 'Contrast boost' }
  ];

  const channels = [
    { channel: 'RGB', effect: 'Brightness/contrast' },
    { channel: 'Red', effect: 'Red/Cyan balance' },
    { channel: 'Green', effect: 'Green/Magenta balance' },
    { channel: 'Blue', effect: 'Blue/Yellow balance' }
  ];

  const tips = [
    'Add points sparingly',
    'Use eyedropper for targeting',
    'Ctrl+click for auto-point',
    'Blend modes change effect',
    'Mask for selective edit',
    'Watch histogram',
    'Subtle adjustments',
    'Preview before/after'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📈 Curves Mastery</h1>
        <p className="text-gray-400 mb-8">The most powerful adjustment</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📍 Curve Points</h2>
            {adjustments.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{a.point}</span>
                <span className="text-gray-400">{a.position}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">🎨 Channels</h2>
            {channels.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{c.channel}</span>
                <span className="text-gray-400">{c.effect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Curves Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}