'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function HashtagStrategiesPage() {
  const types = [
    { type: 'Branded', example: '#YourStudioName' },
    { type: 'Niche specific', example: '#WeddingPhotographer' },
    { type: 'Location', example: '#NYCPhotographer' },
    { type: 'Community', example: '#PhotographersOfInstagram' },
    { type: 'Trending', example: 'Current popular tags' }
  ];

  const strategy = [
    { platform: 'Instagram', tags: '3-5 relevant' },
    { platform: 'TikTok', tags: '3-5 targeted' },
    { platform: 'Pinterest', tags: 'Keywords in description' },
    { platform: 'LinkedIn', tags: '3-5 professional' },
    { platform: 'Twitter', tags: '1-2 relevant' }
  ];

  const tips = [
    'Research tag sizes',
    'Mix popular + niche',
    'Location tags help local',
    'Create branded hashtag',
    'Track which work',
    'Avoid banned tags',
    'Update regularly',
    'First comment strategy'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">#️⃣ Hashtag Strategies</h1>
        <p className="text-gray-400 mb-8">Maximizing discoverability</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">📋 Hashtag Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{t.type}</span>
                <span className="text-gray-500">{t.example}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">📱 Per Platform</h2>
            {strategy.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{s.platform}</span>
                <span className="text-gray-500">{s.tags}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Hashtag Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}