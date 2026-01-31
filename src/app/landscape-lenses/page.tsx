'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function LandscapeLensesPage() {
  const qualities = [
    { quality: 'Corner sharpness', benefit: 'Edge to edge' },
    { quality: 'Low distortion', benefit: 'Straight horizons' },
    { quality: 'Flare resistance', benefit: 'Shoot into light' },
    { quality: 'Filter threads', benefit: 'ND, polarizers' },
    { quality: 'Weather sealing', benefit: 'Outdoor use' }
  ];

  const popular = [
    { focal: '16-35mm f/4', use: 'Wide zoom' },
    { focal: '14-24mm f/2.8', use: 'Ultra wide pro' },
    { focal: '24mm f/1.4', use: 'Astro landscape' },
    { focal: '70-200mm f/4', use: 'Compressed landscapes' },
    { focal: '20mm f/1.8', use: 'Versatile wide' }
  ];

  const tips = [
    'Wide for drama',
    'Tele for compression',
    'f/8-11 sweet spot',
    'Hyperfocal distance',
    'Filter system helps',
    'Weather sealed preferred',
    'Manual focus OK',
    'Tripod collar useful'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔭 Landscape Lenses</h1>
        <p className="text-gray-400 mb-8">Capture the world</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-sky-400">✨ Key Qualities</h2>
            {qualities.map((q, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-sky-400">{q.quality}</span>
                <span className="text-gray-500">{q.benefit}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📐 Popular Choices</h2>
            {popular.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{p.focal}</span>
                <span className="text-gray-500">{p.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-sky-900/50 to-blue-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Landscape Lens Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-sky-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}