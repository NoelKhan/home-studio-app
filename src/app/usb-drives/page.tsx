'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function USBDrivesPage() {
  const types = [
    { type: 'Standard USB', look: 'Generic', cost: '$' },
    { type: 'Wooden USB', look: 'Rustic/elegant', cost: '$$' },
    { type: 'Crystal USB', look: 'Premium', cost: '$$$' },
    { type: 'Custom Shape', look: 'Branded', cost: '$$' },
    { type: 'Leather USB', look: 'Classic', cost: '$$' }
  ];

  const sizes = [
    { size: '8 GB', use: 'Small session' },
    { size: '16 GB', use: 'Standard session' },
    { size: '32 GB', use: 'Large gallery' },
    { size: '64 GB', use: 'Full resolution + video' },
    { size: '128 GB', use: 'Full event coverage' }
  ];

  const tips = [
    'USB 3.0 minimum',
    'Quality drives last longer',
    'Custom boxes elevate',
    'Include slideshow if possible',
    'Pre-load with images',
    'Test before delivery',
    'Include backup info',
    'Consider cloud delivery too'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💾 USB Drives</h1>
        <p className="text-gray-400 mb-8">Digital delivery options</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📀 USB Types</h2>
            {types.map((t, i) => (
              <div key={i} className="mb-2">
                <span className="text-blue-400">{t.type}</span>
                <span className="text-gray-400 text-sm ml-2">{t.look} | {t.cost}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">📏 Sizes</h2>
            {sizes.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{s.size}</span>
                <span className="text-gray-400">{s.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 USB Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}