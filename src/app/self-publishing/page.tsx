'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SelfPublishingPage() {
  const platforms = [
    { platform: 'Amazon KDP', feature: 'Wide reach' },
    { platform: 'Blurb', feature: 'Photo-focused' },
    { platform: 'Lulu', feature: 'Various formats' },
    { platform: 'IngramSpark', feature: 'Pro distribution' }
  ];

  const costs = [
    { item: 'Design/layout', range: '$0-2000' },
    { item: 'ISBN', range: '$125 each' },
    { item: 'Proof copies', range: '$20-100' },
    { item: 'Marketing', range: 'Variable' }
  ];

  const tips = [
    'Get your own ISBN',
    'Professional design matters',
    'Order proof copies',
    'Marketing is essential',
    'Build email list',
    'Pricing strategy key',
    'Consider distribution',
    'Plan launch carefully'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📕 Self-Publishing</h1>
        <p className="text-gray-400 mb-8">Publish your own books</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">🌐 Platforms</h2>
            {platforms.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{p.platform}</span>
                <span className="text-gray-400">{p.feature}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">💰 Typical Costs</h2>
            {costs.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{c.item}</span>
                <span className="text-gray-400">{c.range}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-rose-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Publishing Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}