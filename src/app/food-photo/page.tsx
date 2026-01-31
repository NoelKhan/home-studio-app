'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FoodPhotoPage() {
  const essentials = [
    { item: 'Diffused light', purpose: 'Soft shadows' },
    { item: 'Reflector', purpose: 'Fill shadows' },
    { item: 'Tripod', purpose: 'Stability' },
    { item: 'Props/surfaces', purpose: 'Styling' },
    { item: 'Styling tools', purpose: 'Tweezers, brushes' }
  ];

  const angles = [
    { angle: 'Overhead (90°)', best: 'Flat lays, pizza' },
    { angle: '45 degrees', best: 'Most versatile' },
    { angle: 'Straight on (0°)', best: 'Burgers, layers' },
    { angle: 'Low angle', best: 'Height, stacks' }
  ];

  const tips = [
    'Natural light preferred',
    'Style before plating',
    'Work quickly (food wilts)',
    'Use complementary colors',
    'Keep it simple',
    'Tell a story',
    'Consider negative space',
    'Food stylist tricks'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🍕 Food Photography</h1>
        <p className="text-gray-400 mb-8">Make food look delicious</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">🛠️ Essentials</h2>
            {essentials.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{e.item}</span>
                <span className="text-gray-400">{e.purpose}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">📐 Angles</h2>
            {angles.map((a, i) => (
              <div key={i} className="mb-2">
                <span className="text-red-400">{a.angle}</span>
                <p className="text-xs text-gray-400">Best for: {a.best}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Food Photo Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}