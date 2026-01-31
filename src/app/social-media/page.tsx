'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SocialMediaPage() {
  const platforms = [
    { platform: 'Instagram', best: 'Visual portfolio' },
    { platform: 'TikTok', best: 'Behind scenes' },
    { platform: 'Pinterest', best: 'Long-term traffic' },
    { platform: 'LinkedIn', best: 'Commercial/B2B' }
  ];

  const content = [
    { type: 'Portfolio highlights', frequency: 'Weekly' },
    { type: 'Behind the scenes', frequency: '2-3x week' },
    { type: 'Tips & tutorials', frequency: 'Weekly' },
    { type: 'Stories/Reels', frequency: 'Daily' }
  ];

  const tips = [
    'Consistency is key',
    'Engage with followers',
    'Use relevant hashtags',
    'Post at peak times',
    'Cross-promote platforms',
    'Quality over quantity',
    'Show personality',
    'Use analytics'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📱 Social Media</h1>
        <p className="text-gray-400 mb-8">Build online presence</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">🌐 Platforms</h2>
            {platforms.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{p.platform}</span>
                <span className="text-gray-400">{p.best}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">📅 Content Plan</h2>
            {content.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{c.type}</span>
                <span className="text-gray-400">{c.frequency}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Social Media Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-pink-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}