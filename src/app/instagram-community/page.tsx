'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function InstagramCommunityPage() {
  const strategies = [
    { strategy: 'Consistent posting', frequency: '3-5x/week' },
    { strategy: 'Reels first', frequency: 'Daily if possible' },
    { strategy: 'Stories', frequency: 'Multiple daily' },
    { strategy: 'Engage in DMs', frequency: 'Always' }
  ];

  const hashtags = [
    { tag: '#photographersofinstagram', use: 'General' },
    { tag: '#portrait_perfection', use: 'Portraits' },
    { tag: '#ig_masterpiece', use: 'Quality work' },
    { tag: '#rawurbanshots', use: 'Street' }
  ];

  const tips = [
    'Reels drive growth',
    'Engage genuinely',
    'Respond to comments',
    'Collaborate with others',
    'Use 3-5 hashtags now',
    'Post at peak times',
    'Quality over quantity',
    'Tell stories in captions'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📱 Instagram Community</h1>
        <p className="text-gray-400 mb-8">Build your following</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">📈 Strategies</h2>
            {strategies.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{s.strategy}</span>
                <span className="text-gray-400">{s.frequency}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-fuchsia-400"># Hashtags</h2>
            {hashtags.map((h, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-fuchsia-400 text-xs">{h.tag}</span>
                <span className="text-gray-400">{h.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-900/50 to-fuchsia-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 IG Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-pink-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}