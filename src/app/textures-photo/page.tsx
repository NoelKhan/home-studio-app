'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function TexturesPhotoPage() {
  const sources = [
    { source: 'Natural', examples: 'Bark, rocks, leaves' },
    { source: 'Urban', examples: 'Walls, rust, paint' },
    { source: 'Fabric', examples: 'Knit, leather, silk' },
    { source: 'Food', examples: 'Bread, citrus, vegetables' }
  ];

  const techniques = [
    { technique: 'Side lighting', effect: 'Reveals texture' },
    { technique: 'Macro lens', effect: 'Close detail' },
    { technique: 'High contrast', effect: 'Emphasizes' },
    { technique: 'B&W conversion', effect: 'Pure texture' }
  ];

  const tips = [
    'Side light essential',
    'Get close to subject',
    'Fill the frame',
    'Sharp focus matters',
    'Look everywhere',
    'B&W works well',
    'Contrast enhances',
    'Use as overlays/composites'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🧱 Textures</h1>
        <p className="text-gray-400 mb-8">Surface detail and feel</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">🔍 Sources</h2>
            {sources.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{s.source}</span>
                <span className="text-gray-400">{s.examples}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">📸 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{t.technique}</span>
                <span className="text-gray-400">{t.effect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-green-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Texture Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}