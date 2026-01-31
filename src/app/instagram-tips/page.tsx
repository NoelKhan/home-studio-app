'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function InstagramTipsPage() {
  const content = [
    { type: 'Reels', engagement: 'Highest', frequency: '3-5/week' },
    { type: 'Carousels', engagement: 'High', frequency: '2-3/week' },
    { type: 'Stories', engagement: 'Medium', frequency: 'Daily' },
    { type: 'Static Posts', engagement: 'Lower', frequency: '1-2/week' },
    { type: 'Lives', engagement: 'Variable', frequency: 'Weekly' }
  ];

  const bestPractices = [
    { practice: 'Consistent aesthetic', why: 'Brand recognition' },
    { practice: 'Hashtag research', why: 'Discoverability' },
    { practice: 'Engage with others', why: 'Community growth' },
    { practice: 'Post timing', why: 'Reach optimization' },
    { practice: 'Call to action', why: 'Drive engagement' }
  ];

  const tips = [
    'Show your face sometimes',
    'Behind-the-scenes content',
    'Before/after edits',
    'Client testimonials',
    'Educational tips work',
    'Consistency over perfection',
    'Use trending audio',
    'Engage within 30 min of posting'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📸 Instagram Tips</h1>
        <p className="text-gray-400 mb-8">Grow your photography presence</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">📱 Content Types</h2>
            {content.map((c, i) => (
              <div key={i} className="mb-2">
                <span className="text-pink-400">{c.type}</span>
                <p className="text-xs text-gray-400">{c.engagement} engagement | {c.frequency}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">✅ Best Practices</h2>
            {bestPractices.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{b.practice}</span>
                <span className="text-gray-400">{b.why}</span>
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