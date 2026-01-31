'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CosmeticsPhotoPage() {
  const productTypes = [
    { type: 'Lipstick', angle: 'Bullet extended', lighting: 'Side highlight' },
    { type: 'Foundation', angle: 'Texture swatch', lighting: 'Even, soft' },
    { type: 'Eyeshadow', angle: 'Pan + swatch', lighting: 'Show shimmer' },
    { type: 'Skincare', angle: 'Texture drop', lighting: 'Clean, clinical' },
    { type: 'Perfume', angle: '45° hero', lighting: 'Backlit glow' }
  ];

  const swatchTips = [
    { swatch: 'Arm swatches', method: 'Clean skin, good lighting' },
    { swatch: 'Paper swatches', method: 'Consistent surface' },
    { swatch: 'Texture shots', method: 'Macro, show formula' },
    { swatch: 'Before/After', method: 'Split image, same lighting' }
  ];

  const tips = [
    'Fingerprints are enemy #1 - wear gloves',
    'Show texture and formula',
    'Include shade names',
    'Capture packaging details',
    'Use lifestyle for context',
    'Match brand aesthetic',
    'Highlight unique selling points',
    'Color accuracy is critical'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💄 Cosmetics Photography</h1>
        <p className="text-gray-400 mb-8">Capture beauty products beautifully</p>

        <h2 className="text-2xl font-bold mb-4">💅 Product Types</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {productTypes.map((p, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-pink-400">{p.type}</h3>
              <p className="text-sm text-cyan-400">{p.angle}</p>
              <p className="text-xs text-gray-400">{p.lighting}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-pink-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🎨 Swatch Tips</h2>
            {swatchTips.map((s, i) => (
              <div key={i} className="mb-2">
                <span className="text-pink-400 font-semibold">{s.swatch}</span>
                <p className="text-xs text-gray-400">{s.method}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Cosmetics Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}