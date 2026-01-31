'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ZoomLensesPage() {
  const advantages = [
    { advantage: 'Versatility', benefit: 'Multiple focal lengths' },
    { advantage: 'Convenience', benefit: 'Less lens changes' },
    { advantage: 'Speed', benefit: 'Quick framing' },
    { advantage: 'Travel friendly', benefit: 'One lens covers more' },
    { advantage: 'Event shooting', benefit: 'Quick adaptation' }
  ];

  const popular = [
    { range: '24-70mm', use: 'Pro standard zoom' },
    { range: '70-200mm', use: 'Pro telephoto' },
    { range: '24-105mm', use: 'Walk-around' },
    { range: '70-300mm', use: 'Consumer tele' },
    { range: '100-400mm', use: 'Wildlife, sports' }
  ];

  const tips = [
    'f/2.8 pro standard',
    'Variable aperture cheaper',
    'Internal zoom preferred',
    'Parfocal for video',
    'Build quality varies',
    'Trinity: 16-35, 24-70, 70-200',
    'Superzooms compromise',
    'Match to needs'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔭 Zoom Lenses</h1>
        <p className="text-gray-400 mb-8">Versatile focal range</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">✅ Advantages</h2>
            {advantages.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{a.advantage}</span>
                <span className="text-gray-500">{a.benefit}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">📐 Popular Ranges</h2>
            {popular.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{p.range}</span>
                <span className="text-gray-500">{p.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-rose-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Zoom Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-rose-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}