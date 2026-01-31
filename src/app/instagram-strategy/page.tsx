'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function InstagramStrategyPage() {
  const content = [
    { type: 'Feed posts', frequency: '3-5/week' },
    { type: 'Stories', frequency: 'Daily' },
    { type: 'Reels', frequency: '3-4/week' },
    { type: 'Carousels', frequency: '2-3/week' },
    { type: 'Lives', frequency: 'Weekly' }
  ];

  const optimize = [
    { element: 'Bio', tip: 'Clear value proposition' },
    { element: 'Profile pic', tip: 'Your face or logo' },
    { element: 'Highlights', tip: 'Portfolio categories' },
    { element: 'Link in bio', tip: 'Linktree or website' },
    { element: 'Call to action', tip: 'Book/contact info' }
  ];

  const tips = [
    'Post consistently',
    'Engage with community',
    'Use Stories daily',
    'Reels reach new people',
    'Carousels get saves',
    'Respond to comments',
    'Collaborate with others',
    'Track analytics'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📸 Instagram Strategy</h1>
        <p className="text-gray-400 mb-8">Growing your photography on IG</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">📋 Content Mix</h2>
            {content.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{c.type}</span>
                <span className="text-gray-500">{c.frequency}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">✨ Profile Optimization</h2>
            {optimize.map((o, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{o.element}</span>
                <span className="text-gray-500">{o.tip}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-900/50 to-rose-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Instagram Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-pink-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}