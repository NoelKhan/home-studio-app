'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MarketingPhotographyPage() {
  const channels = [
    { channel: 'Website', reach: 'Foundation, SEO' },
    { channel: 'Social media', reach: 'Discovery, engagement' },
    { channel: 'Referrals', reach: 'Trust, conversion' },
    { channel: 'Networking', reach: 'Industry connections' },
    { channel: 'Paid ads', reach: 'Targeted reach' }
  ];

  const content = [
    { type: 'Portfolio work', purpose: 'Showcase skills' },
    { type: 'Behind-the-scenes', purpose: 'Build connection' },
    { type: 'Client testimonials', purpose: 'Social proof' },
    { type: 'Educational content', purpose: 'Authority building' },
    { type: 'Personal projects', purpose: 'Passion, creativity' }
  ];

  const tips = [
    'Consistency is key',
    'Show your personality',
    'Share client wins',
    'Engage authentically',
    'Quality over quantity',
    'Track what works',
    'Ask for testimonials',
    'Collaborate with others'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📣 Marketing Photography</h1>
        <p className="text-gray-400 mb-8">Promote your work</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">📢 Channels</h2>
            {channels.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{c.channel}</span>
                <span className="text-gray-500">{c.reach}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">📝 Content Types</h2>
            {content.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{c.type}</span>
                <span className="text-gray-500">{c.purpose}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-rose-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Marketing Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-rose-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}