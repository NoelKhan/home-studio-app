'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PatternPhotoPage() {
  const types = [
    { type: 'Repetition', example: 'Windows, tiles' },
    { type: 'Symmetry', example: 'Reflections, architecture' },
    { type: 'Natural', example: 'Leaves, honeycombs' },
    { type: 'Urban', example: 'Stairs, fences' }
  ];

  const composition = [
    { rule: 'Fill the frame', effect: 'Immersive' },
    { rule: 'Break the pattern', effect: 'Interest' },
    { rule: 'Geometric alignment', effect: 'Order' },
    { rule: 'Perspective shift', effect: 'Drama' }
  ];

  const tips = [
    'Look for repetition',
    'Straight-on shots work',
    'Fill entire frame',
    'Find pattern breakers',
    'Natural patterns exist',
    'Architecture goldmine',
    'Level your camera',
    'Post-crop precisely'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔲 Pattern Photography</h1>
        <p className="text-gray-400 mb-8">Find order in repetition</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📐 Pattern Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{t.type}</span>
                <span className="text-gray-400">{t.example}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">🖼️ Composition</h2>
            {composition.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{c.rule}</span>
                <span className="text-gray-400">{c.effect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Pattern Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}