'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PaidMarketingPage() {
  const platforms = [
    { platform: 'Google Ads', best: 'Search intent' },
    { platform: 'Facebook/IG', best: 'Visual targeting' },
    { platform: 'Pinterest', best: 'Discovery' },
    { platform: 'TikTok', best: 'Younger audience' },
    { platform: 'The Knot', best: 'Wedding clients' }
  ];

  const budgets = [
    { level: 'Starter', amount: '$100-300/mo', expect: 'Testing' },
    { level: 'Growing', amount: '$300-500/mo', expect: '2-5 leads' },
    { level: 'Established', amount: '$500-1000/mo', expect: '5-10 leads' },
    { level: 'Aggressive', amount: '$1000+/mo', expect: '10+ leads' }
  ];

  const tips = [
    'Start with one platform',
    'Test before scaling',
    'Track all conversions',
    'Retarget website visitors',
    'A/B test everything',
    'Know your cost per lead',
    'Seasonal budget adjustments',
    'Quality landing pages essential'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💰 Paid Marketing</h1>
        <p className="text-gray-400 mb-8">Advertising strategy overview</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">📍 Platforms</h2>
            {platforms.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{p.platform}</span>
                <span className="text-gray-400">{p.best}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">💵 Budgets</h2>
            {budgets.map((b, i) => (
              <div key={i} className="mb-2">
                <span className="text-amber-400">{b.level}: {b.amount}</span>
                <p className="text-xs text-gray-400">{b.expect}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Paid Marketing Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}