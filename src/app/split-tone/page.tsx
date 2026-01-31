'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SplitTonePage() {
  const controls = [
    { control: 'Highlights hue', range: '0-360°' },
    { control: 'Highlights saturation', range: '0-100%' },
    { control: 'Shadows hue', range: '0-360°' },
    { control: 'Balance', range: '-100 to +100' }
  ];

  const combos = [
    { combo: 'Blue shadows/Yellow highlights', mood: 'Classic cinematic' },
    { combo: 'Teal shadows/Orange highlights', mood: 'Modern film' },
    { combo: 'Purple shadows/Gold highlights', mood: 'Dramatic' },
    { combo: 'Green shadows/Magenta highlights', mood: 'Cross-process' }
  ];

  const tips = [
    'Low saturation = subtle',
    'Complementary pairs work',
    'Balance affects blend point',
    'Start with shadows',
    'Match subject mood',
    'Test with B&W first',
    'Great for portraits',
    'Save as presets'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌈 Split Toning</h1>
        <p className="text-gray-400 mb-8">Color shadows and highlights separately</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">🎚️ Controls</h2>
            {controls.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{c.control}</span>
                <span className="text-gray-400">{c.range}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">🎨 Popular Combos</h2>
            {combos.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400 text-xs">{c.combo}</span>
                <span className="text-gray-400 text-xs">{c.mood}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-900/50 to-rose-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Split Tone Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-pink-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}