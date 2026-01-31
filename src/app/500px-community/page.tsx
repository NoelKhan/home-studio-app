'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FiveHundredPxCommunityPage() {
  const features = [
    { feature: 'Discover feed', benefit: 'Curated photos' },
    { feature: 'Quests', benefit: 'Photo challenges' },
    { feature: 'Licensing', benefit: 'Sell your work' },
    { feature: 'Stats', benefit: 'Track engagement' }
  ];

  const tips500 = [
    { tip: 'Quality over quantity', impact: 'Better exposure' },
    { tip: 'Engage with others', impact: 'Build following' },
    { tip: 'Use popular tags', impact: 'Discoverability' },
    { tip: 'Join quests', impact: 'Get featured' }
  ];

  const tips = [
    'Post your very best',
    'Curate your portfolio',
    'Engage with community',
    'Join weekly quests',
    'Use relevant tags',
    'Study popular photos',
    'Timing matters',
    'Consider licensing'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📸 500px Community</h1>
        <p className="text-gray-400 mb-8">Showcase quality work</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">✨ Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{f.feature}</span>
                <span className="text-gray-400">{f.benefit}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">📈 Success Tips</h2>
            {tips500.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{t.tip}</span>
                <span className="text-gray-400">{t.impact}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 500px Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}