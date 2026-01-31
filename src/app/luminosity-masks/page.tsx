'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function LuminosityMasksPage() {
  const masks = [
    { mask: 'Lights', targets: 'Highlight tones' },
    { mask: 'Darks', targets: 'Shadow tones' },
    { mask: 'Midtones', targets: 'Middle values' },
    { mask: 'Refined', targets: 'Narrow ranges' }
  ];

  const creation = [
    { method: 'Channels panel', complexity: 'Manual control' },
    { method: 'TK panel', complexity: 'Automated' },
    { method: 'Lumenzia', complexity: 'Advanced plugin' },
    { method: 'Actions', complexity: 'Custom sets' }
  ];

  const uses = [
    'Selective toning',
    'HDR blending',
    'Color grading',
    'Exposure blending',
    'Precise contrast',
    'Highlight recovery',
    'Shadow lifting',
    'Targeted saturation'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">✨ Luminosity Masks</h1>
        <p className="text-gray-400 mb-8">Target tones precisely</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">🎭 Mask Types</h2>
            {masks.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{m.mask}</span>
                <span className="text-gray-400">{m.targets}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">🛠️ Creation Methods</h2>
            {creation.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{c.method}</span>
                <span className="text-gray-400">{c.complexity}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Common Uses</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {uses.map((u, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{u}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}