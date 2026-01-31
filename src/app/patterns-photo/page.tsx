'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PatternsPhotoPage() {
  const types = [
    { type: 'Geometric', examples: 'Tiles, buildings' },
    { type: 'Organic', examples: 'Leaves, flowers' },
    { type: 'Repetition', examples: 'Rows, grids' },
    { type: 'Broken pattern', examples: 'One different element' }
  ];

  const sources = [
    { source: 'Architecture', find: 'Windows, facades' },
    { source: 'Nature', find: 'Petals, scales' },
    { source: 'Urban', find: 'Stairs, fences' },
    { source: 'Abstract', find: 'Close-ups, macro' }
  ];

  const tips = [
    'Fill the frame',
    'Look for repetition',
    'Break pattern for interest',
    'Shoot straight on',
    'Macro reveals patterns',
    'Color patterns work too',
    'Symmetry in patterns',
    'Crop to enhance'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔲 Patterns</h1>
        <p className="text-gray-400 mb-8">Repetition and rhythm</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">📐 Pattern Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{t.type}</span>
                <span className="text-gray-400">{t.examples}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">🔍 Where to Find</h2>
            {sources.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{s.source}</span>
                <span className="text-gray-400">{s.find}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Pattern Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-indigo-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}