'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function TikTokContentPage() {
  const content = [
    { type: 'Before/After', style: 'Edit reveals' },
    { type: 'Day in Life', style: 'Behind scenes' },
    { type: 'Photo Tips', style: 'Educational' },
    { type: 'Session BTS', style: 'Real work' },
    { type: 'Trends', style: 'Trending sounds' }
  ];

  const strategy = [
    { element: 'Hook', timing: 'First 1-2 sec' },
    { element: 'Value', timing: 'Throughout' },
    { element: 'CTA', timing: 'End' },
    { element: 'Length', timing: '15-60 sec ideal' },
    { element: 'Posting', timing: '1-3x daily' }
  ];

  const tips = [
    'Jump on trends quickly',
    'Show personality',
    'Niche down content',
    'Use trending sounds',
    'Hashtag research',
    'Engage with comments',
    'Cross-post to Reels',
    'Consistency matters most'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎵 TikTok Content</h1>
        <p className="text-gray-400 mb-8">Short-form video strategy</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">🎬 Content Types</h2>
            {content.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{c.type}</span>
                <span className="text-gray-400">{c.style}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">📋 Strategy</h2>
            {strategy.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{s.element}</span>
                <span className="text-gray-400">{s.timing}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-900/50 to-cyan-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 TikTok Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-pink-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}