'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function GettyImagesPage() {
  const tiers = [
    { tier: 'Exclusive', rate: 'Up to 35%' },
    { tier: 'Non-exclusive', rate: 'Up to 25%' },
    { tier: 'Rights Managed', rate: 'Higher per sale' },
    { tier: 'Royalty Free', rate: 'Volume based' }
  ];

  const reqs = [
    { req: 'Technical quality', detail: 'Sharp, clean' },
    { req: 'Model releases', detail: 'All people' },
    { req: 'Property releases', detail: 'Private property' },
    { req: 'Unique content', detail: 'Stand out' }
  ];

  const tips = [
    'Apply with best 15-20 images',
    'Editorial is easier entry',
    'Build relationship with editor',
    'Shoot what\'s needed',
    'Highest quality standards',
    'Exclusive pays more',
    'Keywords are critical',
    'Track what sells'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏛️ Getty Images</h1>
        <p className="text-gray-400 mb-8">Premium stock agency</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">💰 Commission Tiers</h2>
            {tiers.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{t.tier}</span>
                <span className="text-gray-400">{t.rate}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">📋 Requirements</h2>
            {reqs.map((r, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{r.req}</span>
                <span className="text-gray-400">{r.detail}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Getty Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}