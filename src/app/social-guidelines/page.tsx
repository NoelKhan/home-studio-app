'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SocialGuidelinesPage() {
  const platforms = [
    { platform: 'Instagram', image: '1080x1350', carousel: '1080x1080' },
    { platform: 'Facebook', image: '1200x630', stories: '1080x1920' },
    { platform: 'Twitter/X', image: '1200x675', header: '1500x500' },
    { platform: 'LinkedIn', image: '1200x627', banner: '1128x191' },
    { platform: 'Pinterest', image: '1000x1500', optimal: '2:3' }
  ];

  const contentTypes = [
    { type: 'Portfolio Posts', freq: '2-3x/week' },
    { type: 'Behind the Scenes', freq: '1-2x/week' },
    { type: 'Tips/Education', freq: '1x/week' },
    { type: 'Stories', freq: 'Daily' },
    { type: 'Reels/Video', freq: '2-4x/week' }
  ];

  const tips = [
    'Post consistently',
    'Engage with your audience',
    'Use relevant hashtags',
    'Tag locations and clients',
    'Mix content types',
    'Analyze what works',
    'Cross-post strategically',
    'Be authentic'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📱 Social Guidelines</h1>
        <p className="text-gray-400 mb-8">Optimize your social media presence</p>

        <h2 className="text-2xl font-bold mb-4">📊 Platform Specs</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {platforms.map((p, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-pink-400">{p.platform}</h3>
              <p className="text-sm text-cyan-400">{p.image}</p>
              <p className="text-xs text-gray-400">{p.carousel || p.stories || p.header || p.banner || p.optimal}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-pink-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📅 Content Mix</h2>
            {contentTypes.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{c.type}</span>
                <span className="text-gray-400">{c.freq}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Social Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}