'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ThirtyFiveMMPage() {
  const stocks = [
    { name: 'Kodak Portra 400', type: 'Color neg', look: 'Warm, skin tones' },
    { name: 'Kodak Gold 200', type: 'Color neg', look: 'Warm, affordable' },
    { name: 'Fuji Superia', type: 'Color neg', look: 'Cool, greens' },
    { name: 'Ilford HP5+', type: 'B&W', look: 'Classic, pushable' },
    { name: 'Kodak Tri-X', type: 'B&W', look: 'Contrasty grain' },
    { name: 'Cinestill 800T', type: 'Color neg', look: 'Cinematic, halation' }
  ];

  const cameras = [
    { camera: 'Canon AE-1', type: 'SLR', price: '$100-200' },
    { camera: 'Pentax K1000', type: 'SLR', price: '$80-150' },
    { camera: 'Olympus OM-1', type: 'SLR', price: '$150-250' },
    { camera: 'Contax T2', type: 'Point shoot', price: '$800+' }
  ];

  const tips = [
    '36 exposures per roll',
    'ISO 400 most versatile',
    'Meter for shadows',
    'Sunny 16 rule works',
    'Rewind before opening',
    'Label your rolls',
    'Try push processing',
    'Shoot more than 1 roll'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎞️ 35mm Film</h1>
        <p className="text-gray-400 mb-8">The most popular format</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">🎨 Popular Stocks</h2>
            {stocks.map((s, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-amber-400">{s.name}</div>
                <div className="text-gray-500">{s.type} • {s.look}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">📷 Cameras</h2>
            {cameras.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{c.camera}</span>
                <span className="text-gray-500">{c.type} • {c.price}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 35mm Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}