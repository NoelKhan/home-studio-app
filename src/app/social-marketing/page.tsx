'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SocialMarketingPage() {
  const platforms = [
    { platform: 'Instagram', strength: 'Visual discovery' },
    { platform: 'Pinterest', strength: 'Long-term traffic' },
    { platform: 'TikTok', strength: 'Viral potential' },
    { platform: 'YouTube', strength: 'Education/BTS' }
  ];

  const content = [
    { type: 'Portfolio posts', frequency: '3-4/week' },
    { type: 'Behind the scenes', frequency: '2/week' },
    { type: 'Tips/education', frequency: '1-2/week' },
    { type: 'Stories/reels', frequency: 'Daily' }
  ];

  const tips = [
    'Consistency is key',
    'Engage with community',
    'Show personality',
    'Use hashtags wisely',
    'Quality over quantity',
    'Cross-platform sharing',
    'Track analytics',
    'Don\'t just post, interact'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📱 Social Marketing</h1>
        <p className="text-gray-400 mb-8">Grow your audience</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">🌐 Platforms</h2>
            {platforms.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{p.platform}</span>
                <span className="text-gray-400">{p.strength}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📋 Content Mix</h2>
            {content.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{c.type}</span>
                <span className="text-gray-400">{c.frequency}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Marketing Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}