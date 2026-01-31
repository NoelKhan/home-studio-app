'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function BottlePhotoPage() {
  const bottleTypes = [
    { type: 'Wine/Beer', key: 'Label readability, color', angle: '3/4 front' },
    { type: 'Spirits', key: 'Liquid clarity, branding', angle: 'Slight angle' },
    { type: 'Perfume', key: 'Shape, elegance', angle: 'Hero with backlight' },
    { type: 'Skincare', key: 'Clean, minimal', angle: 'Front or 45°' }
  ];

  const lightingSetups = [
    { setup: 'Strip Lights', use: 'Vertical highlights on curves' },
    { setup: 'Backlight', use: 'Show liquid color/clarity' },
    { setup: 'Dark Field', use: 'Dramatic edge glow' },
    { setup: 'Gradient Background', use: 'Premium aesthetic' }
  ];

  const tips = [
    'Fill to correct level (check brand)',
    'Remove air bubbles (let settle)',
    'Backlight shows liquid color',
    'Strip boxes for curved highlights',
    'Use dulling spray on glass if needed',
    'Clean label edges carefully',
    'Watch for label reflections',
    'Consider hero pour shot'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🍾 Bottle Photography</h1>
        <p className="text-gray-400 mb-8">Showcase beverages and liquid products</p>

        <h2 className="text-2xl font-bold mb-4">🍷 Bottle Types</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {bottleTypes.map((b, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{b.type}</h3>
              <p className="text-sm text-cyan-400">Focus: {b.key}</p>
              <p className="text-xs text-gray-400">Angle: {b.angle}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Lighting Setups</h2>
            {lightingSetups.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{l.setup}</span>
                <span className="text-gray-400">{l.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Bottle Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}