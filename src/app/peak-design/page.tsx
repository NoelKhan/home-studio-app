'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PeakDesignPage() {
  const products = [
    { product: 'Slide', type: 'Sling strap', feature: 'Versatile' },
    { product: 'Leash', type: 'Light strap', feature: 'Compact' },
    { product: 'Cuff', type: 'Wrist strap', feature: 'Quick connect' },
    { product: 'Capture', type: 'Clip', feature: 'Belt/bag mount' },
    { product: 'Everyday Bag', type: 'Backpack', feature: 'Modular' }
  ];

  const anchors = [
    { anchor: 'Standard', strength: '90 kg', use: 'Most cameras' },
    { anchor: 'Micro', strength: '45 kg', use: 'Mirrorless' },
    { anchor: 'Universal', strength: '90 kg', use: 'Any camera' }
  ];

  const features = [
    'Quick connect system',
    'Anchor link technology',
    'Interchangeable straps',
    'Premium materials',
    'Lifetime warranty',
    'Thoughtful design'
  ];

  const tips = [
    'Anchors work across products',
    'Slide is most versatile',
    'Capture great for hiking',
    'Leash for light setups',
    'Cuff + Capture combo',
    'Check anchor wear',
    'Multiple anchor sets useful',
    'Quality worth investment'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏔️ Peak Design</h1>
        <p className="text-gray-400 mb-8">Premium camera carry solutions</p>

        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">📦 Products</h2>
            {products.map((p, i) => (
              <div key={i} className="text-sm mb-2">
                <span className="text-red-400">{p.product}</span>
                <p className="text-xs text-gray-400">{p.type}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🔗 Anchors</h2>
            {anchors.map((a, i) => (
              <div key={i} className="text-sm mb-2">
                <span className="text-blue-400">{a.anchor}</span>
                <p className="text-xs text-gray-400">{a.strength}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">✨ Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex gap-2 text-sm mb-2">
                <span className="text-green-400">•</span>{f}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Peak Design Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}