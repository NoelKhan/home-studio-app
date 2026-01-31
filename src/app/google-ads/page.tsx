'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function GoogleAdsPage() {
  const campaigns = [
    { type: 'Search', target: 'Active searchers' },
    { type: 'Display', target: 'Brand awareness' },
    { type: 'Performance Max', target: 'All Google' },
    { type: 'Local', target: 'Nearby clients' }
  ];

  const keywords = [
    { keyword: '[City] photographer', intent: 'High' },
    { keyword: 'Family photos near me', intent: 'High' },
    { keyword: 'Wedding photographer [city]', intent: 'High' },
    { keyword: 'Professional headshots', intent: 'Medium' }
  ];

  const tips = [
    'Start with search campaigns',
    'Target local area only',
    'Use negative keywords',
    'Landing page must match',
    'Track conversions properly',
    'Start small budget',
    'Test ad copy variations',
    'Monitor quality score'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📢 Google Ads</h1>
        <p className="text-gray-400 mb-8">Paid search advertising</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📊 Campaign Types</h2>
            {campaigns.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{c.type}</span>
                <span className="text-gray-400">{c.target}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">🔑 Keywords</h2>
            {keywords.map((k, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{k.keyword}</span>
                <span className="text-gray-400">Intent: {k.intent}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-green-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Google Ads Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}