'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PortraitLensesPage() {
  const qualities = [
    { quality: 'Bokeh', benefit: 'Subject separation' },
    { quality: 'Sharpness', benefit: 'Eye detail' },
    { quality: 'Compression', benefit: 'Flattering features' },
    { quality: 'Fast aperture', benefit: 'Low light, blur' },
    { quality: 'Color rendering', benefit: 'Skin tones' }
  ];

  const popular = [
    { focal: '85mm f/1.4', use: 'Classic portrait' },
    { focal: '50mm f/1.4', use: 'Environmental' },
    { focal: '135mm f/2', use: 'Tight headshots' },
    { focal: '70-200mm f/2.8', use: 'Versatile zoom' },
    { focal: '105mm f/1.4', use: 'Premium option' }
  ];

  const tips = [
    '85mm classic choice',
    'f/1.4-2.8 sweet spot',
    'Focus on eyes',
    'Distance affects compression',
    'Longer = more flattering',
    'Consider bokeh quality',
    'Test skin rendering',
    'AF speed matters'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔭 Portrait Lenses</h1>
        <p className="text-gray-400 mb-8">Flattering focal lengths</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">✨ Key Qualities</h2>
            {qualities.map((q, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{q.quality}</span>
                <span className="text-gray-500">{q.benefit}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">📐 Popular Choices</h2>
            {popular.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{p.focal}</span>
                <span className="text-gray-500">{p.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-rose-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Portrait Lens Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-rose-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}