'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function WeddingDetailPage() {
  const mustShoot = [
    { item: 'Rings', tip: 'Flat lay or on flowers' },
    { item: 'Invitation suite', tip: 'Natural light' },
    { item: 'Shoes', tip: 'Both pairs' },
    { item: 'Dress hanging', tip: 'Window light' }
  ];

  const flatLay = [
    { include: 'Rings', styling: 'Central focus' },
    { include: 'Florals', styling: 'Accent pieces' },
    { include: 'Perfume', styling: 'Brand visible' },
    { include: 'Vow books', styling: 'Personal touch' }
  ];

  const tips = [
    'Gather items early',
    'Carry detail backdrop',
    'Use macro lens',
    'Natural window light',
    'Style with florals',
    'Shoot ring on invitation',
    'Include something blue',
    'Ask for family heirlooms'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💍 Wedding Details</h1>
        <p className="text-gray-400 mb-8">Capture the precious details</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">📸 Must-Shoot</h2>
            {mustShoot.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{m.item}</span>
                <span className="text-gray-400">{m.tip}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">🎨 Flat Lay Items</h2>
            {flatLay.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{f.include}</span>
                <span className="text-gray-400">{f.styling}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-900/50 to-rose-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Detail Shot Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-pink-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}