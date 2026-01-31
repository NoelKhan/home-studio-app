'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SDCardsPage() {
  const classes = [
    { class: 'U1 (10MB/s)', use: '1080p video' },
    { class: 'U3 (30MB/s)', use: '4K video' },
    { class: 'V60 (60MB/s)', use: '4K 60fps' },
    { class: 'V90 (90MB/s)', use: '8K, high bitrate' }
  ];

  const brands = [
    { brand: 'SanDisk Extreme Pro', tier: 'Top tier' },
    { brand: 'Lexar Professional', tier: 'High quality' },
    { brand: 'Sony Tough', tier: 'Most durable' },
    { brand: 'ProGrade Digital', tier: 'Pro choice' }
  ];

  const tips = [
    'UHS-II for speed',
    'V90 for pro video',
    'Format regularly',
    'Don\'t delete in-camera',
    'Label cards clearly',
    'Rotate multiple cards',
    'Keep spares ready',
    'Avoid cheap knockoffs'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📸 SD Cards</h1>
        <p className="text-gray-400 mb-8">Speed classes explained</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">⚡ Speed Classes</h2>
            {classes.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{c.class}</span>
                <span className="text-gray-400">{c.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">🏷️ Top Brands</h2>
            {brands.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{b.brand}</span>
                <span className="text-gray-400">{b.tier}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 SD Card Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}