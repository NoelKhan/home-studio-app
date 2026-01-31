'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MultipleExposurePage() {
  const counts = [
    { exposures: '2x', effect: 'Simple overlay' },
    { exposures: '3-5x', effect: 'Motion sequence' },
    { exposures: '10+', effect: 'Dense patterns' },
    { exposures: '100+', effect: 'Time stack' }
  ];

  const types = [
    { type: 'Additive', blend: 'Light accumulates' },
    { type: 'Average', blend: 'Balanced exposure' },
    { type: 'Bright', blend: 'Keep brightest' },
    { type: 'Dark', blend: 'Keep darkest' }
  ];

  const tips = [
    'Plan sequence first',
    'Tripod for alignment',
    'Under-expose each',
    'Movement creates art',
    'Strobe for multiples',
    'Clock movement works',
    'Dance/gesture trails',
    'Composite in post'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">👤👤👤 Multiple Exposure</h1>
        <p className="text-gray-400 mb-8">Layer many frames</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">🔢 Counts</h2>
            {counts.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{c.exposures}</span>
                <span className="text-gray-400">{c.effect}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">🎨 Blend Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{t.type}</span>
                <span className="text-gray-400">{t.blend}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-violet-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Multi-Exposure Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-violet-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}