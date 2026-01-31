'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SocialMediaMarketingPage() {
  const platforms = [
    { platform: 'Instagram', strength: 'Visual discovery' },
    { platform: 'Pinterest', strength: 'Search, inspiration' },
    { platform: 'TikTok', strength: 'Video, behind-scenes' },
    { platform: 'LinkedIn', strength: 'Commercial, B2B' },
    { platform: 'YouTube', strength: 'Long-form, education' }
  ];

  const strategies = [
    { strategy: 'Consistency', benefit: 'Algorithm favor' },
    { strategy: 'Engagement', benefit: 'Community building' },
    { strategy: 'Hashtags', benefit: 'Discovery' },
    { strategy: 'Stories/Reels', benefit: 'Reach, algorithm' },
    { strategy: 'Collaborations', benefit: 'Cross-promotion' }
  ];

  const tips = [
    'Post consistently',
    'Engage genuinely',
    'Use relevant hashtags',
    'Show your process',
    'Reply to comments',
    'Go live occasionally',
    'Track analytics',
    'Quality > quantity'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📱 Social Media Marketing</h1>
        <p className="text-gray-400 mb-8">Build your audience</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">📲 Platforms</h2>
            {platforms.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{p.platform}</span>
                <span className="text-gray-500">{p.strength}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">🎯 Strategies</h2>
            {strategies.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{s.strategy}</span>
                <span className="text-gray-500">{s.benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-violet-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Social Media Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-violet-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}