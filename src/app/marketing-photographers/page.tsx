'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MarketingPhotographersPage() {
  const channels = [
    { channel: 'Social media', reach: 'High', cost: 'Low-Free' },
    { channel: 'Website SEO', reach: 'Medium', cost: 'Low' },
    { channel: 'Google Ads', reach: 'Medium', cost: 'Medium' },
    { channel: 'Referrals', reach: 'Low', cost: 'Free' },
    { channel: 'Networking', reach: 'Low', cost: 'Time' },
    { channel: 'Email marketing', reach: 'Medium', cost: 'Low' }
  ];

  const strategies = [
    { strategy: 'Content marketing', action: 'Blog, tutorials, BTS' },
    { strategy: 'Social proof', action: 'Reviews, testimonials' },
    { strategy: 'Local SEO', action: 'Google Business, directories' },
    { strategy: 'Partnerships', action: 'Vendors, venues' },
    { strategy: 'Free sessions', action: 'Build portfolio, exposure' },
    { strategy: 'Contests', action: 'Engagement, reach' }
  ];

  const tips = [
    'Consistency is key',
    'Show personality',
    'Engage with audience',
    'Track what works',
    'Quality over quantity',
    'Be where clients are',
    'Ask for referrals',
    'Build email list'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📣 Marketing for Photographers</h1>
        <p className="text-gray-400 mb-8">Grow your photography business</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">📢 Marketing Channels</h2>
            {channels.map((c, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-pink-400">{c.channel}</div>
                <div className="text-gray-500">Reach: {c.reach} • Cost: {c.cost}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">🎯 Strategies</h2>
            {strategies.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{s.strategy}</span>
                <span className="text-gray-500">{s.action}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-900/50 to-rose-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Marketing Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-pink-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}