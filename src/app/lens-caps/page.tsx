'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function LensCapsPage() {
  const types = [
    { type: 'Front Cap', purpose: 'Protect front element' },
    { type: 'Rear Cap', purpose: 'Protect rear element' },
    { type: 'Pinch Cap', purpose: 'Easy on/off' },
    { type: 'Snap-On Cap', purpose: 'Traditional style' },
    { type: 'Filter Stack', purpose: 'Protect filters too' }
  ];

  const sizes = [
    { mm: '52mm', common: 'Kit lenses' },
    { mm: '58mm', common: 'Canon kit' },
    { mm: '67mm', common: 'Mid-range' },
    { mm: '77mm', common: 'Pro lenses' },
    { mm: '82mm', common: 'Large aperture' }
  ];

  const tips = [
    'Always use both caps',
    'Keep caps in pocket when shooting',
    'Buy spares for each size',
    'Cap holder straps available',
    'Check caps aren\'t loose',
    'Clean caps occasionally',
    'OEM caps fit best',
    'Cap immediately after use'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔘 Lens Caps</h1>
        <p className="text-gray-400 mb-8">Protect your glass</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">📦 Cap Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{t.type}</span>
                <span className="text-gray-400">{t.purpose}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📏 Common Sizes</h2>
            {sizes.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{s.mm}</span>
                <span className="text-gray-400">{s.common}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Cap Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}