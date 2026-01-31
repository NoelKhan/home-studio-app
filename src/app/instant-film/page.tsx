'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function InstantFilmPage() {
  const formats = [
    { format: 'Instax Mini', size: '62×46mm', cameras: 'Mini 11, 90, Evo' },
    { format: 'Instax Wide', size: '99×62mm', cameras: 'Wide 300, 400' },
    { format: 'Instax Square', size: '62×62mm', cameras: 'SQ1, SQ40' },
    { format: 'Polaroid i-Type', size: '79×79mm', cameras: 'Now, Now+' },
    { format: 'Polaroid 600', size: '79×79mm', cameras: 'Vintage cameras' },
    { format: 'Polaroid SX-70', size: '79×79mm', cameras: 'SX-70 cameras' }
  ];

  const brands = [
    { brand: 'Fujifilm Instax', pros: 'Affordable, consistent', cons: 'Smaller prints' },
    { brand: 'Polaroid', pros: 'Classic look, larger', cons: 'Expensive, variable' },
    { brand: 'Lomography', pros: 'Creative options', cons: 'Premium priced' }
  ];

  const tips = [
    'Shield from light after eject',
    'Store film in fridge',
    'Use flash indoors',
    'Temperature affects development',
    'Don\'t shake Polaroids',
    'Face down to develop',
    'Fresh film = better colors',
    'Great for gifts'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📷 Instant Film</h1>
        <p className="text-gray-400 mb-8">Polaroid & Instax</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📐 Formats</h2>
            {formats.map((f, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-blue-400">{f.format}</div>
                <div className="text-gray-500">{f.size} • {f.cameras}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">🏷️ Brands</h2>
            {brands.map((b, i) => (
              <div key={i} className="mb-3 text-sm">
                <div className="text-indigo-400 font-medium">{b.brand}</div>
                <div className="text-gray-500">✓ {b.pros}</div>
                <div className="text-gray-600">✗ {b.cons}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Instant Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}