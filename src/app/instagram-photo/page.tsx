'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function InstagramPhotoPage() {
  const strategies = [
    { strategy: 'Consistent aesthetic', why: 'Brand recognition' },
    { strategy: 'Reels over posts', why: 'Algorithm favors video' },
    { strategy: 'Carousel posts', why: 'Higher engagement' },
    { strategy: 'Story highlights', why: 'Organize content' },
    { strategy: 'Bio link', why: 'Drive to website' },
    { strategy: 'DM engagement', why: 'Build relationships' }
  ];

  const hashtags = [
    { category: 'General', examples: '#photography #photooftheday' },
    { category: 'Niche', examples: '#weddingphotographer #portraitphotography' },
    { category: 'Location', examples: '#nycphotographer #londenphotos' },
    { category: 'Style', examples: '#moodyportraits #lightandariry' },
    { category: 'Community', examples: '#canon_photos #35mmfilm' }
  ];

  const tips = [
    'Post at peak times',
    'Engage before posting',
    'Use all 30 hashtags wisely',
    'Reply to all comments',
    'Collaborate with others',
    'Use stories daily',
    'Reels get more reach',
    'Track insights weekly'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📸 Instagram for Photographers</h1>
        <p className="text-gray-400 mb-8">Master the visual platform</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">🎯 Strategies</h2>
            {strategies.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{s.strategy}</span>
                <span className="text-gray-500">{s.why}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400"># Hashtag Strategy</h2>
            {hashtags.map((h, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-purple-400">{h.category}</div>
                <div className="text-gray-500">{h.examples}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Instagram Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-pink-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}