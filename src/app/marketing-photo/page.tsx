'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MarketingPhotoPage() {
  const channels = [
    { channel: 'Instagram', strength: 'Visual portfolio' },
    { channel: 'Google My Business', strength: 'Local search' },
    { channel: 'Referrals', strength: 'Best conversion' },
    { channel: 'Vendor networks', strength: 'Industry connections' }
  ];

  const strategies = [
    { strategy: 'Styled shoots', goal: 'Portfolio building' },
    { strategy: 'Blog content', goal: 'SEO, authority' },
    { strategy: 'Email marketing', goal: 'Client retention' },
    { strategy: 'Paid ads', goal: 'Targeted reach' }
  ];

  const tips = [
    'Niche down',
    'Consistent branding',
    'Show personality',
    'Client testimonials',
    'Respond quickly',
    'Network with vendors',
    'Quality over quantity',
    'Track what works'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📣 Marketing</h1>
        <p className="text-gray-400 mb-8">Grow your photo business</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">📱 Channels</h2>
            {channels.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{c.channel}</span>
                <span className="text-gray-400">{c.strength}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">🎯 Strategies</h2>
            {strategies.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{s.strategy}</span>
                <span className="text-gray-400">{s.goal}</span>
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