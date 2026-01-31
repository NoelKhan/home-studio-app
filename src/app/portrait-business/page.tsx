'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PortraitBusinessPage() {
  const niches = [
    { niche: 'Headshots', market: 'Professionals, actors', rate: '$200-500/session' },
    { niche: 'Family portraits', market: 'Families, holidays', rate: '$300-800/session' },
    { niche: 'Senior portraits', market: 'High school seniors', rate: '$200-600/session' },
    { niche: 'Personal branding', market: 'Entrepreneurs, coaches', rate: '$500-2000/session' },
    { niche: 'Boudoir', market: 'Women, couples', rate: '$400-1500/session' }
  ];

  const upsells = [
    { item: 'Print packages', margin: 'High', desc: 'Wall art, albums' },
    { item: 'Digital files', margin: 'Medium', desc: 'All images, high-res' },
    { item: 'Hair/makeup', margin: 'Low', desc: 'Coordinate artists' },
    { item: 'Retouching', margin: 'Medium', desc: 'Advanced skin work' },
    { item: 'Rush delivery', margin: 'High', desc: 'Premium turnaround' }
  ];

  const tips = [
    'In-person sales = higher average',
    'Create print catalog',
    'Display wall art',
    'Offer payment plans',
    'Model call for portfolio',
    'Mini-session specials',
    'Referral program',
    'Build repeat clients'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">👤 Portrait Business</h1>
        <p className="text-gray-400 mb-8">Portrait photography income</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">🎯 Niches & Rates</h2>
            {niches.map((n, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-cyan-400">{n.niche}: {n.rate}</div>
                <div className="text-gray-500">{n.market}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">💰 Upsell Products</h2>
            {upsells.map((u, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-teal-400">{u.item} <span className="text-gray-600">({u.margin} margin)</span></div>
                <div className="text-gray-500">{u.desc}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Portrait Biz Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}