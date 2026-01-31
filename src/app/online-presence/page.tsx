'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function OnlinePresencePage() {
  const platforms = [
    { platform: 'Instagram', focus: 'Visual feed, stories' },
    { platform: 'Website', focus: 'Portfolio, professional' },
    { platform: 'YouTube', focus: 'Behind scenes, tutorials' },
    { platform: 'Flickr/500px', focus: 'Photo community' },
    { platform: 'TikTok', focus: 'Short-form, younger demo' }
  ];

  const strategy = [
    { element: 'Consistency', importance: 'Regular posting' },
    { element: 'Quality over quantity', importance: 'Best work only' },
    { element: 'Engagement', importance: 'Respond, connect' },
    { element: 'Hashtags', importance: 'Discoverability' },
    { element: 'Brand voice', importance: 'Recognizable style' }
  ];

  const tips = [
    'Focus on 2-3 platforms',
    'Post consistently',
    'Engage with community',
    'Show behind scenes',
    'Tell your story',
    'Use relevant hashtags',
    'Quality > quantity',
    'Track analytics'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌐 Online Presence</h1>
        <p className="text-gray-400 mb-8">Digital marketing</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📱 Platforms</h2>
            {platforms.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{p.platform}</span>
                <span className="text-gray-500">{p.focus}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">📋 Strategy</h2>
            {strategy.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{s.element}</span>
                <span className="text-gray-500">{s.importance}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Online Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}