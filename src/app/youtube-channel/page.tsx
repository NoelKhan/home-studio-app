'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function YouTubeChannelPage() {
  const content = [
    { type: 'Tutorials', length: '10-20 min', value: 'Education' },
    { type: 'Gear Reviews', length: '5-15 min', value: 'Recommendations' },
    { type: 'BTS', length: '5-10 min', value: 'Authenticity' },
    { type: 'Session Films', length: '3-5 min', value: 'Portfolio' },
    { type: 'Vlogs', length: '10-15 min', value: 'Connection' }
  ];

  const optimization = [
    { element: 'Thumbnail', why: 'Click through rate' },
    { element: 'Title', why: 'Search + curiosity' },
    { element: 'Description', why: 'SEO + links' },
    { element: 'Tags', why: 'Discoverability' },
    { element: 'End Screens', why: 'More views' }
  ];

  const tips = [
    'Consistency over quality initially',
    'Thumbnail is crucial',
    'First 30 sec hook viewers',
    'Ask for subscribe',
    'Respond to comments',
    'Create playlists',
    'Cross-promote content',
    'Analyze analytics'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📺 YouTube Channel</h1>
        <p className="text-gray-400 mb-8">Long-form video content</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">🎬 Content Types</h2>
            {content.map((c, i) => (
              <div key={i} className="mb-2">
                <span className="text-red-400">{c.type}</span>
                <p className="text-xs text-gray-400">{c.length} | {c.value}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-white">⚙️ Optimization</h2>
            {optimization.map((o, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-white">{o.element}</span>
                <span className="text-gray-400">{o.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 YouTube Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}