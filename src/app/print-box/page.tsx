'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PrintBoxPage() {
  const types = [
    { type: 'Linen Box', look: 'Elegant fabric', photos: '50-200' },
    { type: 'Wooden Box', look: 'Rustic charm', photos: '25-100' },
    { type: 'Leather Box', look: 'Premium', photos: '50-150' },
    { type: 'USB Combo Box', look: 'Prints + digital', photos: '25-50' },
    { type: 'Folio Box', look: 'Matted prints', photos: '10-25' }
  ];

  const sizes = [
    { size: '4x6', use: 'Proof prints' },
    { size: '5x7', use: 'Standard box' },
    { size: '8x10', use: 'Premium box' },
    { size: '10x10', use: 'Square format' }
  ];

  const tips = [
    'Match box to brand style',
    'Include archival prints',
    'Add USB for digital',
    'Quality box is heirloom',
    'Personalize with names',
    'Order samples first',
    'Factor into package pricing',
    'Photograph for marketing'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📦 Print Box</h1>
        <p className="text-gray-400 mb-8">Premium print presentation</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📦 Box Types</h2>
            {types.map((t, i) => (
              <div key={i} className="mb-2">
                <span className="text-amber-400">{t.type}</span>
                <p className="text-xs text-gray-400">{t.look} | {t.photos} prints</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📏 Print Sizes</h2>
            {sizes.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{s.size}</span>
                <span className="text-gray-400">{s.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Print Box Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}