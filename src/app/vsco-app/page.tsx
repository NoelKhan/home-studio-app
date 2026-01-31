'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function VSCOAppPage() {
  const presets = [
    { preset: 'A series', style: 'Analog warm' },
    { preset: 'C series', style: 'Vibrant colors' },
    { preset: 'HB series', style: 'Hypebeast collab' },
    { preset: 'M series', style: 'Moody tones' }
  ];

  const features = [
    { feature: 'Film presets', use: 'Authentic looks' },
    { feature: 'HSL controls', use: 'Color tuning' },
    { feature: 'Grain', use: 'Film texture' },
    { feature: 'Borders', use: 'Creative frames' }
  ];

  const tips = [
    'Consistent feed aesthetic',
    'Adjust preset intensity',
    'HSL for fine-tuning',
    'Great film emulations',
    'Minimal interface',
    'Recipe = save combos',
    'Free presets available',
    'Membership for all presets'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎞️ VSCO App</h1>
        <p className="text-gray-400 mb-8">Film-inspired editing</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">🎨 Popular Presets</h2>
            {presets.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{p.preset}</span>
                <span className="text-gray-400">{p.style}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">✨ Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{f.feature}</span>
                <span className="text-gray-400">{f.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-rose-900/50 to-red-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 VSCO Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-rose-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}